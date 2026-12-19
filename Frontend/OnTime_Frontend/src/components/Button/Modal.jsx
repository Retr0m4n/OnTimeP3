
import { useEffect, useState } from "react"
import "./Modal.css"

// Formaterer datoen til YYYY-MM-DD
function getCurrentDate() {
    const date = new Date()
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

// Formaterer tidspunktet til HH:MM
function getCurrentTime() {
    const date = new Date()

    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

const casesByProject = {
    '1000': ['Support'],
    '2000': ['Microsoft 365', 'Linux', 'Microsoft Azure'],
    '3000': ['HP', 'Webshop', 'Ergonomi'],
    '4000': ['Microsoft Teams', 'Telefoniløsninger', 'Virtuel Desktop'],
    '5000': ['Intranet', 'Kvalitetsstyring', 'HRM-Løsning'],
    '6000': ['NIS2', 'Automation', 'Sikkerhedstjek'],
    '7000': ['Intern'],

}

// Formular til både oprettelse og redigering af tidsregistreringer
export const Modal = ({ registration, onSubmit, onCancel, onClose }) => {

    const isEditing = registration !== null && registration !== undefined

    const closeModal = onCancel || onClose

    const [date, setDate] = useState(
        registration?.start?.slice(0, 10) || getCurrentDate()
    )

    const [startTime, setStartTime] = useState(
        registration?.start?.slice(11, 16) || getCurrentTime()
    )

    const [endTime, setEndTime] = useState(
        registration?.finish?.slice(11, 16) || ''
    )

    const [clientID, setClientID] = useState(
        String(registration?.clientInfo?.clientID ?? '')
    )

    const [projectNumber, setProjectNumber] = useState(
        String(registration?.projectNumber ?? '')
    )

    const [caseName, setCaseName] = useState(
        String(registration?.case ?? '')
    )

    const [costType, setCostType] = useState(
        registration?.costType || "FAK"
    )

    const [reminder, setReminder] = useState(
        registration?.clientInfo?.reminder || ''
    )

    const [salarySupplement, setSalarySupplement] = useState(
        registration?.salarySupplement || "NOTHING"
    )

    const [contactPerson, setContactPerson] = useState(
        registration?.contactPerson || ''
    )

    const [externText, setExternText] = useState(
        registration?.externText || ''
    )

    const [internText, setInternText] = useState(
        registration?.internText || ''
    )

    // Kørselsoplysninger
    const [address1, setAddress1] = useState(
        registration?.driving?.address1 || ''
    )

    const [address2, setAddress2] = useState(
        registration?.driving?.address2 || ''
    )

    const [distanceKm, setDistanceKm] = useState(
        registration?.driving?.distanceKm ?? ''
    )

    // Klienter og statusbeskeder
    const [clients, setClients] = useState([])
    const [clientsLoading, setClientsLoading] = useState(false)
    const [clientsError, setClientsError] = useState('')
    const [submissionError, setSubmissionError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Henter listen over tilgængelige clients
    useEffect(() => {
        async function loadClients() {
            try {
                setClientsLoading(true)
                setClientsError('')

                const response = await fetch(
                    'http://localhost:8080/clients/getAllInfo',
                    {
                        credentials: 'include',
                    }
                )

                if (!response.ok) {
                    throw new Error('Could not load clients.')
                }

                const data = await response.json()
                const clientList = Array.isArray(data) ? data : [data]

                setClients(clientList)

            } catch (error) {
                setClientsError(error.message)
            } finally {
                setClientsLoading(false)
            }
        }

        loadClients()
    }, [])

    // Sender formularens data til backend
    async function handleSubmit(event) {
        event.preventDefault()
        setSubmissionError('')

        const hasDrivingDetails =
            address1.trim() || address2.trim() || distanceKm !== ''

        // Kontrollerer at alle kørselsoplysninger er udfyldt
        if (
            hasDrivingDetails &&
            (!address1.trim() || !address2.trim() || distanceKm === '')
        ) {
            setSubmissionError(
                'Fill in Address 1, Address 2 and Km to add mileage allowance.'
            )
            return
        }

        const payload = {
            start: `${date}T${startTime}:00`,
            finish: `${date}T${endTime}:00`,
            costType,
            salarySupplement,
            internText,
            externText,
            projectNumber: Number(projectNumber),
            case: caseName,
            contactPerson,

            clientInfo: clientID
                ? {
                    clientID: Number(clientID),
                    reminder: reminder || null,
                }
                : null,

            driving: hasDrivingDetails
                ? {
                    address1: address1.trim(),
                    address2: address2.trim(),
                    distanceKm: Number(distanceKm),
                }
                : null,
        }

        // Vælger POST til nye registreringer og PUT til eksisterende
        const url = isEditing
            ? `http://localhost:8080/time-registrations/update/${registration.caseId}`
            : 'http://localhost:8080/time-registrations/addTimeregistration'

        try {
            setIsSubmitting(true)

            const response = await fetch(url, {
                method: isEditing ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(payload),
            })

            if (!response.ok) {
                const errorMessage = await response.text()
                throw new Error(
                    errorMessage || 'Could not save registration.'
                )
            }

            onSubmit(isEditing ? 'Task updated' : 'Task created')

        } catch (error) {
            setSubmissionError(error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    // Sletter en eksisterende tidsregistrering
    async function handleDelete() {

        const confirmed = window.confirm(
            "Are you sure you want to delete this registration?"
        )

        if (!confirmed) return

        setSubmissionError('')

        try {
            setIsSubmitting(true)

            const response = await fetch(
                `http://localhost:8080/time-registrations/delete/${registration.caseId}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            )

            if (!response.ok) {
                const errorMessage = await response.text()
                throw new Error(
                    errorMessage || "Could not delete registration."
                )
            }

            // Luk modal og genindlæs kalenderen
            onSubmit("Task deleted")

        } catch (error) {
            setSubmissionError(error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div
            className="modal-container"
            onClick={event => {
                if (event.target === event.currentTarget) {
                    closeModal()
                }
            }}
        >
            <form className="modal" onSubmit={handleSubmit}>

                    <div className="modal-header">
                        <h3>{isEditing ? 'Edit registration' : 'New registration'}</h3>

                        <button
                            type="button"
                            className="modal-close"
                            onClick={closeModal}
                            aria-label="Close" /* NEW */
                        >
                            &times;
                        </button>
                    </div>


                <div className="modal-content">

                    <div className="dropdown-row">

                        <div className="form-group">
                            <label htmlFor="client-select">Client</label>

                            <select
                                id="client-select"
                                name="clientID"
                                value={clientID}
                                onChange={event => setClientID(event.target.value)}
                                disabled={clientsLoading}
                                required
                            >
                                <option value="">
                                    {clientsLoading
                                        ? 'Loading clients...'
                                        : 'No client'}
                                </option>

                                {clients.map(client => (
                                    <option
                                        key={client.clientID}
                                        value={client.clientID}
                                    >
                                        {client.name}
                                    </option>
                                ))}
                            </select>

                            {clientsError && (
                                <span role="alert">{clientsError}</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Project</label>
                            <select
                                name="projectNumber"
                                value={projectNumber}
                                onChange={event => {
                                    setProjectNumber(event.target.value)
                                    setCaseName('')
                                }}
                                required
                            >
                                <option value="">Project-nr.</option>
                                <option value="1000">1000 - Support</option>
                                <option value="2000">2000 - Outsourcing</option>
                                <option value="3000">3000 - Hardware</option>
                                <option value="4000">4000 - Kommunikation</option>
                                <option value="5000">5000 - Sharepoint</option>
                                <option value="6000">6000 - IT Advisory</option>
                                <option value="7000">7000 - Intern</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Case</label>
                            <select
                                name="case"
                                value={caseName}
                                onChange={event => setCaseName(event.target.value)}
                                required
                            >
                                <option value="">Select case</option>
                                {(casesByProject[projectNumber] || []).map(caseName => (
                                    <option key={caseName} value={caseName}>
                                        {caseName}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    <div className="dropdown-row">

                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                name="date"
                                value={date}
                                onChange={event => setDate(event.target.value)}
                                required
                            />

                            <label htmlFor="cost-type">Cost type</label>
                            <select
                                id="cost-type"
                                name="costType"
                                value={costType}
                                onChange={event => setCostType(event.target.value)}
                                required
                            >
                                <option value="FAK">FAK</option>
                                <option value="INT">INT</option>
                                <option value="DRV">DRV</option>
                                <option value="UB">UB</option>
                                <option value="VAGT">VAGT</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Start</label>
                            <input
                                type="time"
                                name="startTime"
                                value={startTime}
                                onChange={event => setStartTime(event.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>End</label>
                            <input
                                type="time"
                                name="endTime"
                                value={endTime}
                                onChange={event => setEndTime(event.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Reminder</label>
                            <input
                                type="date"
                                name="reminder"
                                value={reminder}
                                onChange={event => setReminder(event.target.value)}
                            />
                        </div>

                    </div>
                </div>

                <div className="surcharge">
                    <h3>Surcharge</h3>

                    <div className="radio-options">
                        {[
                            ['NOTHING', 'None'],
                            ['AOK_1_1_5', 'AOK 1-1/2'],
                            ['AOL_1_1', 'AOL 1-1'],
                            ['AOL_1_1_5', 'AOL 1-1/2'],
                            ['NORMAL_PRICE', 'Standard'],
                        ].map(([value, label]) => (
                            <label key={value}>
                                <input
                                    type="radio"
                                    name="salarySupplement"
                                    value={value}
                                    checked={salarySupplement === value}
                                    onChange={event => setSalarySupplement(event.target.value)}
                                    required
                                />
                                {label}
                            </label>
                        ))}
                    </div>
                </div>

                <details className="mileage-allowance">
                    <summary>Mileage allowance</summary>

                    <div className="dropdown-row">

                        <div className="form-group">
                            <label htmlFor="mileage-address-1">Address 1</label>
                            <input
                                id="mileage-address-1"
                                name="address1"
                                type="text"
                                value={address1}
                                onChange={event => setAddress1(event.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="mileage-address-2">Address 2</label>
                            <input
                                id="mileage-address-2"
                                name="address2"
                                type="text"
                                value={address2}
                                onChange={event => setAddress2(event.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="mileage-km">Km</label>
                            <input
                                id="mileage-km"
                                name="distanceKm"
                                type="number"
                                min="0"
                                step="0.1"
                                value={distanceKm}
                                onChange={event => setDistanceKm(event.target.value)}
                            />
                        </div>

                    </div>
                </details>

                <div className="contact-person">
                    <label htmlFor="contact-person">Contact person:</label>
                    <textarea
                        id="contact-person"
                        name="contactPerson"
                        value={contactPerson}
                        onChange={event => setContactPerson(event.target.value)}
                        required
                    />
                </div>

                <div className="external-description">
                    <label>External description:</label>
                    <textarea
                        name="externText"
                        value={externText}
                        onChange={event => setExternText(event.target.value)}
                    />
                </div>

                <div className="internal-description">
                    <label>Internal description:</label>
                    <textarea
                        name="internText"
                        value={internText}
                        onChange={event => setInternText(event.target.value)}
                    />
                </div>

                <div className="modal-footer">

                    {submissionError && (
                        <p role="alert">{submissionError}</p>
                    )}


                    <button
                        className="btn btn-submit"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? 'Saving...'
                            : isEditing
                                ? 'Save changes'
                                : 'Submit'}
                    </button>

                    <button
                        className="btn btn-cancel"
                        type="button"
                        onClick={closeModal}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>

                    {isEditing && (
                        <button
                            className="btn"
                            type="button"
                            onClick={handleDelete}
                            disabled={isSubmitting}
                        >
                            Delete
                        </button>
                    )}
                </div>

            </form>
        </div>
    )
}
