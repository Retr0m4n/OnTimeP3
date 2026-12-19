
import React, { useState } from 'react'
import './clientEntry.css'

//client input til komponent indeholder JSON liste af clients
const ClientEntry = ({
    client,
    goToLabel,
    latestLabel,
    latestRegistration,
    noRegistrationLabel,
    followUpReminder,
    onSaveReminder,
    language = 'en',
}) => {
    const [editingReminder, setEditingReminder] = useState(false)
    const [reminderValue, setReminderValue] = useState(followUpReminder || '')
    const [savingReminder, setSavingReminder] = useState(false)
    const [reminderError, setReminderError] = useState('')
    const registrationDate = latestRegistration?.start
        ? new Date(latestRegistration.start)
        : null

    const latestRegistrationDate = registrationDate && !Number.isNaN(registrationDate.getTime())
        ? new Intl.DateTimeFormat(language === 'da' ? 'da-DK' : 'en-GB').format(registrationDate)
        : noRegistrationLabel
    const reminderDate = followUpReminder
        ? new Date(`${followUpReminder}T00:00:00`)
        : null
    const dateFormatter = new Intl.DateTimeFormat(language === 'da' ? 'da-DK' : 'en-GB')

    const reminderDateText = reminderDate && !Number.isNaN(reminderDate.getTime())
        ? dateFormatter.format(reminderDate)
        : '-'
    const reminderLabel = language === 'da' ? 'Næste påmindelse' : 'Next reminder'

    const latestTitle = `${latestLabel}: ${latestRegistrationDate}`

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const daysUntilReminder = reminderDate
        ? Math.ceil((reminderDate - today) / (1000 * 60 * 60 * 24))
        : null

    let bookmarkColor = '#808080'
    if (daysUntilReminder !== null && !Number.isNaN(daysUntilReminder)) {
        if (daysUntilReminder <= 0) bookmarkColor = '#ff0000'
        else if (daysUntilReminder < 3) bookmarkColor = '#ff8c00'
        else if (daysUntilReminder < 10) bookmarkColor = '#ffb366'
        else if (daysUntilReminder <= 30) bookmarkColor = '#d8c3a5'
    }

    return (
        <div
            className="clientEntry"
            onClick={() => {
                if (!editingReminder) {
                    setReminderValue(followUpReminder || '')
                    setReminderError('')
                    setEditingReminder(true)
                }
            }}
            role="button"
            tabIndex={0}
            onKeyDown={event => {
                if ((event.key === 'Enter' || event.key === ' ') && !editingReminder) {
                    event.preventDefault()
                    setReminderValue(followUpReminder || '')
                    setReminderError('')
                    setEditingReminder(true)
                }
            }}
        >
            {editingReminder ? (
                <div className="clientReminderEditor" onClick={event => event.stopPropagation()}>
                    <label>
                        {language === 'da' ? 'Påmindelsesdato' : 'Reminder date'}
                        <input
                            type="date"
                            value={reminderValue}
                            onChange={event => setReminderValue(event.target.value)}
                        />
                    </label>
                    <button
                        type="button"
                        disabled={!reminderValue || savingReminder}
                        onClick={async () => {
                            setSavingReminder(true)
                            setReminderError('')
                            try {
                                await onSaveReminder(client.clientID, reminderValue)
                                setEditingReminder(false)
                            } catch (error) {
                                setReminderError(error.message || 'Could not save reminder.')
                            } finally {
                                setSavingReminder(false)
                            }
                        }}
                    >
                        {savingReminder ? '…' : language === 'da' ? 'Gem' : 'Save'}
                    </button>
                    <button
                        type="button"
                        disabled={!followUpReminder || savingReminder}
                        onClick={async () => {
                            setSavingReminder(true)
                            setReminderError('')
                            try {
                                await onSaveReminder(client.clientID, null)
                                setEditingReminder(false)
                            } catch (error) {
                                setReminderError(error.message || 'Could not clear reminder.')
                            } finally {
                                setSavingReminder(false)
                            }
                        }}
                    >
                        {language === 'da' ? 'Slet dato' : 'Clear date'}
                    </button>
                    <button type="button" onClick={() => setEditingReminder(false)}>
                        {language === 'da' ? 'Annuller' : 'Cancel'}
                    </button>
                    {reminderError && <span className="clientReminderError">{reminderError}</span>}
                </div>
            ) : <>
            <div id={"container"} style={{flex:"30%", margin:"0", justifyContent:"left", fontWeight:"bold", overflowWrap:"anywhere"}}>
                {client.name}
            </div>

            <div id={"container"} style={{flex:"25%", margin:"0", justifyContent:"center", textAlign:"center"}}>
                {goToLabel}
            </div>

            <div id={"container"} style={{flex:"45%", margin:"0", justifyContent:"right", fontSize:"14px"}}>
                <div style={{marginRight:"10px", textAlign:"right"}}>
                    {reminderLabel}
                    <br/>
                    {reminderDateText}
                </div>

                <div
                    title={latestTitle}
                    style={{filter:"drop-shadow(2px 0 0 #000) drop-shadow(-2px 0 0 #000) drop-shadow(0 2px 0 #000) drop-shadow(0 -2px 0 #000)"}}>
                    <div
                        className={"bookmarkImg"}
                        style={{
                            backgroundColor: bookmarkColor,
                            WebkitMaskImage:`url(/icons/bookmark.svg)`,
                            maskImage:`url(/icons/bookmark.svg)`,
                            maskSize:"contain",
                            maskRepeat:"no-repeat",
                            maskPosition:"center"
                        }}
                    ></div>
                </div>
            </div>
            </>}
        </div>
    )
}

export default ClientEntry
