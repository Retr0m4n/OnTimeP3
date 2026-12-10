import { Fragment } from 'react'
import { isSameDay, fmt, getWeekNumber } from './dateUtils'
import './Calendar.css'


// Creates an hour on the x-axis. (i + 6) means it starts at 6 and length as 12 means there are 12 hours total.
const HOURS = Array.from({ length: 12 }, (_, i) => i + 6) // 06:00 to 19:00


// weekStart: the Monday of the displayed week.
const SLOT_HEIGHT_REM = 4
const FIRST_HOUR = HOURS[0]
const LAST_HOUR = HOURS[HOURS.length - 1] + 1

function getEventPosition(registration, date) {
    const start = new Date(registration.start)
    const finish = new Date(registration.finish)

    if (Number.isNaN(start.getTime()) || Number.isNaN(finish.getTime()) || finish <= start) {
        return null
    }

    const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate(), FIRST_HOUR)
    const dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), LAST_HOUR)

    if (start >= dayEnd || finish <= dayStart) {
        return null
    }

    const visibleStart = start < dayStart ? dayStart : start
    const visibleFinish = finish > dayEnd ? dayEnd : finish
    const minutesFromDayStart = (visibleStart - dayStart) / 60000
    const durationMinutes = (visibleFinish - visibleStart) / 60000

    return {
        row: Math.floor(minutesFromDayStart / 60),
        topRem: (minutesFromDayStart % 60) / 60 * SLOT_HEIGHT_REM,
        heightRem: durationMinutes / 60 * SLOT_HEIGHT_REM,
    }
}

function formatTime(value) {
    return new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(value))
}

function Calendar({ weekStart, registrations = [] }) {

// 'days' is not a state.
// It can be calculated from weekStart, so storing it separately would risk the two getting out of sync.
    const days = Array.from(
        { length: 7 },
        (_, i) =>
            new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i)
    )
    const today = new Date() // Used for highlighting current day


    return (
        <div className="calendar">
            <div className="week-grid">
                <div className="week-number">Week {getWeekNumber(weekStart)}</div> {/* corner above the time labels */}
                {days.map((date) => (
                    <div
                        key={date.toDateString()}
                        className={['day-header', isSameDay(date, today) ? 'today' : ''].join(' ')}
                    >
                        <span>{fmt(date, { weekday: 'short' })}</span>
                        <strong>{date.getDate()}</strong>
                    </div>

                ))}


                {HOURS.map((hour) => (
                    <Fragment key={hour}>
                        <div className="time-label">{String(hour).padStart(2, '0')}:00</div>
                        {days.map((date) => {
                            const dayEvents = registrations
                                .map((registration) => ({
                                    registration,
                                    position: getEventPosition(registration, date),
                                }))
                                .filter(({ position }) => position && position.row === hour - FIRST_HOUR)

                            return (
                                <div key={date.toDateString()} className="slot">
                                    {dayEvents.map(({ registration, position }, index) => (
                                        <div
                                            key={registration.caseId ?? `${registration.start}-${index}`}
                                            className="calendar-event"
                                            style={{
                                                top: `${position.topRem}rem`,
                                                height: `${position.heightRem}rem`,
                                            }}
                                            title={`${registration.activity || 'Task'} (${formatTime(registration.start)}–${formatTime(registration.finish)})`}
                                        >
                                            <strong>{registration.activity || 'Task'}</strong>
                                            <span>
                                                {formatTime(registration.start)}–{formatTime(registration.finish)}
                                            </span>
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