import { useState } from 'react'
import { getMonday } from './dateUtils'
import WeekController from './WeekController'
import Calendar from './Calendar'
import Button from '../Button/Button.jsx'

// useState is built in too.
// weekStart: the Monday of the displayed week.
// It lives here because both WeekController and Calendar need it.
function CalendarPage() {
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))


    const changeWeek = (delta) => {
        setWeekStart(
            new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + delta * 7)
        )
    }
    const goToToday = () => setWeekStart(getMonday(new Date()))

    return (
        <div className="calendarContainer">
            <div className="week-header-wrap">
                <WeekController weekStart={weekStart} onChangeWeek={changeWeek} onToday={goToToday} />
                <Button />
            </div>
            <Calendar weekStart={weekStart} />
        </div>
    )
}
export default CalendarPage