
import React from 'react'
import './clientEntry.css'

import bookmark from '/icons/bookmark.svg'
//client input til komponent indeholder JSON liste af clients
const ClientEntry = ({ client, goToLabel, latestLabel }) => {
    return (
        <div className="clientEntry">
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
                    29-11-2026
                </div>

                <div style={{filter:"drop-shadow(2px 0 0 #000) drop-shadow(-2px 0 0 #000) drop-shadow(0 2px 0 #000) drop-shadow(0 -2px 0 #000)"}}>
                    <div
                        className={"bookmarkImg"}
                        style={{
                            backgroundColor:"red",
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