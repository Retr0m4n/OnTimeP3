import React from 'react'
import './clientTab.css'
import ClientEntry from './clientEntry.jsx'
import CasePage from './caseDetailPage.jsx'
import ClientDetailPage from "./caseDetailPage.jsx";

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
                <div style={{fontWeight:"bold",display:'flex', justifyContent:"space-between"}}>
                    {/*<img src={'/icons/arrow_right.svg'}
                          style={{position: 'relative', height: '40px', flex: '0%'}}></img>*/}
                    <div style={{flex:'100%'}}>Clients</div>
                    <div style={{flex:'0%'}}>Registrations:19</div>
                </div>
                <div>
                    {/*<ClientDetailPage></ClientDetailPage>*/}
                    {
                        <ul style={{padding: '0'}}>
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
                    }
                </div>
            </div>

        </div>
    )
}

export default clientTab;