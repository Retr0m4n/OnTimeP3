import React from 'react'
import DashBoardBox from './DashboardComponents/dashBoardBox.jsx'
import LoggedHoursEntry from './DashboardComponents/loggedHoursEntry.jsx'
import ClientEntry from './DashboardComponents/clientEntry.jsx'
import './DashBoard.css'

const Months = ["December","November","October"]
const dashBoard = () => {

    return (
        <div className="mainContainer">
            <div id="leftSection">
                <DashBoardBox title = {"Logged Hours"}>
                    <div className= "subtitle">Week 44</div>

                    <div className = "scrollBox">
                        <div className="entrySubList">
                            <p id={"dayCounter"}>
                                Man.
                                <br/>
                                00
                            </p>
                            <ul id={"list"}>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                            </ul>
                        </div>

                        <div className="entrySubList">
                            <p id={"dayCounter"}>
                                Tirs.
                                <br/>
                                01
                            </p>
                            <ul id={"list"}>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                                <LoggedHoursEntry/>
                            </ul>
                        </div>
                    </div>

                </DashBoardBox>
            </div>
            <div id="rightSection">
                <DashBoardBox title = {"Clients"}>
                    <div className= "scrollBox" style={{height: "230px"}}>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                    </div>
                </DashBoardBox>
                <DashBoardBox title = {"Work Hour Report"}>
                    <div style={{
                        padding: "10px 16px"
                    }}>
                        <div className={"scrollBox"} style={{height: "230px"}}>
                            {Months.map(month => (
                                <div key={month}>
                                    <p style={{fontWeight:"bold"}}>{month}</p>
                                    <hr style={{margin:"16px 8px",color:"lightgray"}}></hr>

                                    {Array.from({length:6}).map((_, index) => (
                                        <div style={{display: "flex", justifyContent: "space-between",margin:"0 8px"}}>
                                            <p style={{width:"28px"}}>{String(index+1).padStart(2,'0')}.</p>
                                            <p style={{flex:"50%"}}>Client Name</p>
                                            <p>........{String(Math.round(Math.random()*10%10))} Hours</p>
                                        </div>
                                    ))}

                                </div>
                            ))}
                        </div>
                    </div>
                </DashBoardBox>
            </div>
        </div>
    )
}

export default dashBoard