import { useEffect, useState } from 'react'
import { getMonday } from './dateUtils'
import WeekController from './WeekController'
import Calendar from './Calendar'
import Button from '../Button/Button.jsx'

// useState is built in too.
// weekStart: the Monday of the displayed week.
// It lives here because both WeekController and Calendar need it.
function CalendarPage() {
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))
    const [registrations, setRegistrations] = useState([])
    const [registrationsLoading, setRegistrationsLoading] = useState(true)
    const [registrationsError, setRegistrationsError] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)

    useEffect(() => {
        const controller = new AbortController()
        let isActive = true

        async function loadRegistrations() {
            setRegistrationsLoading(true)
            setRegistrationsError('')

            try {
                const response = await fetch('/time-registrations/myRegistrations', {
                    credentials: 'include',
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error(`Could not load calendar tasks (HTTP ${response.status}).`)
                }

                const data = await response.json()
                if (!Array.isArray(data)) {
                    throw new Error('The server returned registrations in an unexpected format.')
                }

                if (isActive) {
                    setRegistrations(data)
                }
            } catch (error) {
                if (isActive && !(error instanceof DOMException && error.name === 'AbortError')) {
                    setRegistrationsError(
                        error instanceof Error ? error.message : 'Could not load calendar tasks.'
                    )
                }
            } finally {
                if (isActive) {
                    setRegistrationsLoading(false)
                }
            }
        }

        loadRegistrations()

        return () => {
            isActive = false
            controller.abort()
        }
    }, [refreshKey])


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
                <Button onTaskCreated={() => setRefreshKey((key) => key + 1)} />
            </div>
            {registrationsLoading && <p>Loading calendar tasks...</p>}
            {registrationsError && <p role="alert">{registrationsError}</p>}
            <Calendar weekStart={weekStart} registrations={registrations} />
        </div>
    )
}
export default CalendarPage