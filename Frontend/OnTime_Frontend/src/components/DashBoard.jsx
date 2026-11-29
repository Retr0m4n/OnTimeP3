import React from 'react'
import DashBoardBox from './DashboardComponents/dashBoardBox.jsx'
import LoggedHoursEntry from './DashboardComponents/loggedHoursEntry.jsx'
import ClientEntry from './DashboardComponents/clientEntry.jsx'
import './DashBoard.css'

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
                    <p>Text</p>
                    <p>Text</p>
                    <p>Text</p>
                </DashBoardBox>
            </div>
        </div>
    )
}

export default dashBoard