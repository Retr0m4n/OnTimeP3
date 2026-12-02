import React from 'react'
import './clientTab.css'
import ClientEntry from './clientEntry.jsx'

const clientTab = () => {
    return (
        <div id={'mainContent'}>
            <div id={'topBar'}>
                <div id={'searchBar'}>
                    <div>Search</div>
                    <img src = "/icons/search.svg" style={{filter: 'brightness(50%)'}}></img>
                </div>
                <div id={'dropdownFilter'}>
                    <div>Dropdown</div>
                    <div>{'⌄'}</div>
                </div>
            </div>
            <div id={'tabContainer'}>
                <div style={{fontWeight:"bold"}}>Clients</div>
                <div>
                    <ul style={{padding:'0'}}>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                        <ClientEntry/>
                    </ul>
                </div>
            </div>

        </div>
    )
}

export default clientTab;