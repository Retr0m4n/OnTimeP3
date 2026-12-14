
import { useEffect, useState } from 'react'
import { getMonday } from './dateUtils'
import WeekController from './WeekController'
import Calendar from './Calendar'
import Button from '../Button/Button.jsx'
import { Modal } from '../Button/Modal'

// Styrer kalenderen, data fra backend og den åbne formular
function CalendarPage() {
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))
    const [registrations, setRegistrations] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)

    const [modalOpen, setModalOpen] = useState(false)
    const [selectedRegistration, setSelectedRegistration] = useState(null)

    // Henter medarbejderens tidsregistreringer fra backend
    useEffect(() => {
        async function loadRegistrations() {
            try {
                setLoading(true)
                setError('')

                const response = await fetch('/time-registrations/myRegistrations', {
                    credentials: 'include',
                })

                if (!response.ok) {
                    throw new Error('Could not load registrations.')
                }

                const data = await response.json()

                if (!Array.isArray(data)) {
                    throw new Error('Unexpected data from server.')
                }

                setRegistrations(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadRegistrations()
    }, [refreshKey])

    // Åbner formularen med eller uden en eksisterende registrering
    function openModal(registration = null) {
        setSelectedRegistration(registration)
        setModalOpen(true)
    }

    // Lukker formularen
    function closeModal() {
        setModalOpen(false)
        setSelectedRegistration(null)
    }

    // Opdaterer kalenderen efter en vellykket oprettelse eller redigering
    function handleModalSubmit() {
        closeModal()
        setRefreshKey(key => key + 1)
    }

    // Skifter mellem kalenderens uger
    function changeWeek(delta) {
        setWeekStart(currentWeek =>
            new Date(
                currentWeek.getFullYear(),
                currentWeek.getMonth(),
                currentWeek.getDate() + delta * 7
            )
        )
    }

    // Går tilbage til den aktuelle uge
    function goToToday() {
        setWeekStart(getMonday(new Date()))
    }

    return (
        <div className="calendarContainer">
            <div className="week-header-wrap">
                <WeekController
                    weekStart={weekStart}
                    onChangeWeek={changeWeek}
                    onToday={goToToday}
                />

                <Button onClick={() => openModal()} />
            </div>

            {loading && <p>Loading calendar tasks...</p>}
            {error && <p role="alert">{error}</p>}

            <Calendar
                weekStart={weekStart}
                registrations={registrations}
                onRegistrationClick={openModal}
            />

            {modalOpen && (
                <Modal
                    registration={selectedRegistration}
                    onSubmit={handleModalSubmit}
                    onCancel={closeModal}
                    onClose={closeModal}
                />
            )}
        </div>
    )
}

export default CalendarPage
