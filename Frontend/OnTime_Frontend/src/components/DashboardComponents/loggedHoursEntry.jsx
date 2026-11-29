import React from 'react'
import './loggedHoursEntry.css'

const loggedHoursEntry = () => {
    return (
        <div className="hourEntry">
            <div id="Box">
                <div className={"ClientTime"}>10:00-12:00</div>
                <div className={"seperationVerticalLine"}></div>
                <div className={"ClientInfo"}>
                    <div id={"Title"}>Klient</div>
                    <div id={"Details"}>{"#Projekt Number - Projekt Navn"}</div>
                </div>
            </div>
        </div>
    )
}

export default loggedHoursEntry