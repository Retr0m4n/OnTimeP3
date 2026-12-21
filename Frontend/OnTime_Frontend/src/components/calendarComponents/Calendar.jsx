
import { Fragment } from 'react'
import { isSameDay, fmt, getWeekNumber } from './dateUtils'
import './Calendar.css'

const HOURS = Array.from({ length: 12 }, (_, i) => i + 6)
const SLOT_HEIGHT = 4
const FIRST_HOUR = HOURS[0]
const LAST_HOUR = HOURS[HOURS.length - 1] + 1

// Beregner hvor en tidsregistrering skal placeres i kalenderen
function getEventPosition(registration, date) {
    const start = new Date(registration.start)
    const finish = new Date(registration.finish)

    if (
        Number.isNaN(start.getTime()) ||
        Number.isNaN(finish.getTime()) ||
        finish <= start
    ) {
        return null
    }

    const dayStart = new Date(
        date.getFullYear(), date.getMonth(), date.getDate(), FIRST_HOUR
    )

    const dayEnd = new Date(
        date.getFullYear(), date.getMonth(), date.getDate(), LAST_HOUR
    )

    if (start >= dayEnd || finish <= dayStart) {
        return null
    }

    const visibleStart = start < dayStart ? dayStart : start
    const visibleFinish = finish > dayEnd ? dayEnd : finish

    const minutesFromStart = (visibleStart - dayStart) / 60000
    const duration = (visibleFinish - visibleStart) / 60000

    return {
        row: Math.floor(minutesFromStart / 60),
        top: (minutesFromStart % 60) / 60 * SLOT_HEIGHT,
        height: duration / 60 * SLOT_HEIGHT,
    }
}

// Formaterer start- og sluttidspunkt til klokkeslæt
function formatTime(value) {
    return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(value))
}

// Viser ugens dage og medarbejderens tidsregistreringer
function Calendar({ weekStart, registrations = [], onRegistrationClick }) {
    const days = Array.from({ length: 7 }, (_, i) =>
        new Date(
            weekStart.getFullYear(),
            weekStart.getMonth(),
            weekStart.getDate() + i
        )
    )

    const today = new Date()

    return (
        <div className="calendar">
            <div className="week-grid">
                <div className="week-number">
                    Week {getWeekNumber(weekStart)}
                </div>

                {days.map(date => (
                    <div
                        key={date.toDateString()}
                        className={`day-header ${isSameDay(date, today) ? 'today' : ''}`}
                    >
                        <span>{fmt(date, { weekday: 'short' })}</span>
                        <strong>{date.getDate()}</strong>
                    </div>
                ))}

                {HOURS.map(hour => (
                    <Fragment key={hour}>
                        <div className="time-label">
                            {String(hour).padStart(2, '0')}:00
                        </div>

                        {days.map(date => {
                            const dayEvents = registrations
                                .map(registration => ({
                                    registration,
                                    position: getEventPosition(registration, date),
                                }))
                                .filter(event =>
                                    event.position &&
                                    event.position.row === hour - FIRST_HOUR
                                )

                            return (
                                <div key={date.toDateString()} className="slot">
                                    {dayEvents.map(({ registration, position }, index) => (
                                        <div
                                            key={registration.caseID ?? `${registration.start}-${index}`}
                                            className="calendar-event"
                                            data-project={registration.projectNumber}
                                            style={{
                                                top: `${position.top}rem`,
                                                height: `${position.height}rem`,
                                            }}
                                            onClick={() => onRegistrationClick(registration)}
                                            title="Click to edit registration"
                                        >
                                            <strong>
                                                {registration.clientInfo?.name || 'Internal'}
                                            </strong>

                                            <span>Project: {registration.projectNumber}</span>

                                            <span>Case: {registration.case}</span>

                                            <span>{formatTime(registration.start)}–{formatTime(registration.finish)}</span>
                                        </div>
                                    ))}
                                </div>
                            )
                        })}
                    </Fragment>
                ))}
            </div>
        </div>
    )
}

export default Calendar
