
import React from 'react'
import './clientEntry.css'

import bookmark from '/icons/bookmark.svg'
//client input til komponent indeholder JSON liste af clients
const ClientEntry = ({
    client,
    goToLabel,
    latestLabel,
    latestRegistration,
    noRegistrationLabel,
    followUpReminder,
    language = 'en',
}) => {
    const registrationDate = latestRegistration?.start
        ? new Date(latestRegistration.start)
        : null

    const latestRegistrationDate = registrationDate && !Number.isNaN(registrationDate.getTime())
        ? new Intl.DateTimeFormat(language === 'da' ? 'da-DK' : 'en-GB').format(registrationDate)
        : noRegistrationLabel
    const reminderDate = followUpReminder
        ? new Date(`${followUpReminder}T00:00:00`)
        : null
    const followUpTitle = reminderDate && !Number.isNaN(reminderDate.getTime())
        ? `Your next customer follow-up is scheduled for: ${new Intl.DateTimeFormat(language === 'da' ? 'da-DK' : 'en-GB').format(reminderDate)}`
        : undefined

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
        <div className="clientEntry" title={followUpTitle}>
            <div id={"container"} style={{flex:"40%", margin:"0", justifyContent:"left", fontWeight:"bold"}}>
                {client.name}
            </div>

            <div id={"container"} style={{flex:"30%", margin:"0", justifyContent:"center"}}>
                {goToLabel}
            </div>

            <div id={"container"} style={{flex:"40%", margin:"0", justifyContent:"right", fontSize:"14px"}}>
                <div style={{marginRight:"10px", textAlign:"right"}}>
                    {latestLabel}
                    <br/>
                    {latestRegistrationDate}
                </div>

                <div style={{filter:"drop-shadow(2px 0 0 #000) drop-shadow(-2px 0 0 #000) drop-shadow(0 2px 0 #000) drop-shadow(0 -2px 0 #000)"}}>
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
        </div>
    )
}

export default ClientEntry
