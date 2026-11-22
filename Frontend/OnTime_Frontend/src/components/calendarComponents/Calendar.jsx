import { Fragment, useState } from 'react'
import './Calendar.css'

// Creates an hour on the x-axis. (i + 6) means it starts at 6 and length as 12 means there are 12 hours total.
const HOURS = Array.from({ length: 12 }, (_, i) => i + 6) // 06:00 to 19:00


// Returns midnight on the Monday of the week containing `date`
// date.getFullYear(), date.getMonth(), date.getDate() are built in features in JS btw.
function getMonday(date) {
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate()) //Sets date as todays date


    // getDay() sets 0 as Sunday as standard, so we shift it so that Monday = 0. Math!
    const daysSinceMonday = (monday.getDay() + 6) % 7
    monday.setDate(monday.getDate() - daysSinceMonday)
    return monday
}


// toDateString() turns a date into a string with only the date part, like "Sat Nov 21 2026"
// Say today is Saturday 21 Nov, and the calendar shows Mon 16 Nov to Sun 22 Nov.
// Mon 16, Tue 17, Wed 18, Thu 19, Fri 20, Sat 21, Sun 22
//
// When React draws the 7 column headers, it loops over them, and for each one it needs to decide: should this header get the today style?
// Mon 16 vs today → different days → no highlight
// ...
// Sat 21 vs today → same day → gets the today class
// Sun 22 vs today → different → no highlight
const isSameDay = (a, b) => a.toDateString() === b.toDateString()


// useState is built in too.
// weekStart: the Monday of the displayed week.
function Calendar() {
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))


// days is not a state.
// It can be calculated from weekStart, so storing it separately would risk the two getting out of sync.
    const days = Array.from(
        { length: 7 },
        (_, i) =>
            new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i)
    )
    const today = new Date() // Used for highlighting current day


    const changeWeek = (delta) => {
        setWeekStart(
            new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + delta * 7)
        )
    }
    const goToToday = () => setWeekStart(getMonday(new Date()))


// A small shortcut so we don't write 'en-GB' every time.
// toLocaleDateString is built into Date, and options controls which parts appear ({ weekday: 'short' } → "Mon").
    const fmt = (date, options) => date.toLocaleDateString('en-GB', options)

    return (
        <div className="calendar">
            <header>
                <h2 className="date-display">
                    {fmt(days[0], { day: 'numeric', month: 'short' })} –{' '}
                    {fmt(days[6], { day: 'numeric', month: 'short', year: 'numeric' })}
                </h2>
                <div className="week-controller">
                    <button onClick={() => changeWeek(-1)}>←</button>
                    <button onClick={goToToday}>Today</button>
                    <button onClick={() => changeWeek(1)}>→</button>
                </div>
            </header>

            <div className="week-grid">
                <div /> {/* empty corner above the time labels */}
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