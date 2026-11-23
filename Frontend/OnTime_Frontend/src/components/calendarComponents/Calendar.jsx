import { Fragment } from 'react'
import { isSameDay, fmt, getWeekNumber } from './dateUtils'
import './Calendar.css'


// Creates an hour on the x-axis. (i + 6) means it starts at 6 and length as 12 means there are 12 hours total.
const HOURS = Array.from({ length: 12 }, (_, i) => i + 6) // 06:00 to 19:00


// weekStart: the Monday of the displayed week.
function Calendar({ weekStart} ) {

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
                        {days.map((date) => (
                            <div key={date.toDateString()} className="slot" />
                        ))}
                    </Fragment>
                ))}
            </div>
        </div>
    )
}
export default Calendar