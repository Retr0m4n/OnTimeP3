import React from 'react'
import './clientEntry.css'

const ClientSubEntry = () => {
    const [subEntryOpen, setSubEntryOpen] = React.useState(false)
    return (
        <div className={'entryLine'} style={{padding:'4px 10px',backgroundColor:'white',borderRadius:'10px',margin:'8px',flexDirection:'column'}}>
            <ul style={{padding: '0',display:'flex',alignItems: 'center',justifyContent:'space-between',width:'100%'}}>
                <div style={{display: 'flex', flexDirection: 'row',alignItems: 'center'}}>
                    <img onClick={() => setSubEntryOpen(!subEntryOpen)} className={subEntryOpen ? 'entryArrow show' : 'entryArrow'} src = '/icons/arrow_right.svg' style={{
                        width: '24px',
                        height: '24px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        border: '3px solid black',
                        marginRight: '5px',

                    }}></img>
                    <div style={{fontWeight:'bolder',fontSize:'20px'}}>Client Name</div>
                </div>
                <div style={{width:"320px"}}>Contact : FictionalPerson@outlook.dk</div>
                <div style={{width:"150px"}}>Cases : 2</div>
                <div style={{width:"200px"}}></div>
            </ul>
            <div className={subEntryOpen ? 'subEntryContentShow' : 'subEntryContent'} style={{display: 'flex', flex: 1,flexDirection:'column',width:'100%'}}>
                <div>
                    <hr></hr>
                </div>
                {Array.from({length : 10},(_,index)=>(
                    <ul className={'entryLine'} style={{backgroundColor:'#cccccc',padding:'4px 8px',margin:'4px',borderRadius:'10px'}}>
                        <div style={{display: 'flex', flexDirection: 'row',alignItems: 'center'}}>
                            <img className={'entryArrow'} src = '/icons/arrow_right.svg' onClick={() => setEntryOpen(!entryOpen)} style={{
                                color : 'black',
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                border: '3px solid black',
                                marginRight: '5px',

                            }}></img>
                            <div style={{fontWeight:'bolder',fontSize:'20px'}}>Client Name</div>
                        </div>
                        <div style={{width:"320px"}}>Contact : FictionalPerson@outlook.dk</div>
                        <div style={{width:"200px"}}>Registrations : 2</div>
                        <div style={{width:"150px"}}>Case ID: #{String(Math.round(Math.random()*10000)).padStart(4,'0')}</div>

                    </ul>
                ))}
            </div>

        </div>
    )
}

const ClientEntry = () => {
    const [entryOpen, setEntryOpen] = React.useState(false)
    return (
        <div id={'entry'}>
            <ul className={'entryLine'} style={{padding:'0'}}>
                <div style={{display: 'flex', flexDirection: 'row',alignItems: 'center'}}>
                    <img className={entryOpen ? 'entryArrow show' : 'entryArrow'} src = '/icons/arrow_right.svg' onClick={() => setEntryOpen(!entryOpen)} style={{
                        color : 'black',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: '3px solid black',
                        marginRight: '5px',

                    }}></img>
                    <div style={{fontWeight:'bolder',fontSize:'20px'}}>Client Name</div>
                </div>
                <div style={{width:"320px"}}>Contact : FictionalPerson@outlook.dk</div>
                <div style={{width:"150px"}}>Projects : 2</div>
                <div style={{width:"200px", display: 'flex', flexDirection: 'row',alignItems: 'center'}}>
                    <div style={{
                        textAlign:'right',
                    }}>
                        <div>Latest Registration:</div>
                        <div>02-12-2026</div>
                    </div>
                    <div style={{filter:"drop-shadow(2px 0 0 #000) drop-shadow(-2px 0 0 #000) drop-shadow(0 2px 0 #000) drop-shadow(0 -2px 0 #000)"}}>
                        <div className={"bookmarkImg"} style={{backgroundColor:"red",WebkitMaskImage:`url(/icons/bookmark.svg)`,maskImage:`url(/icons/bookmark.svg)`,maskSize:"contain",maskRepeat:"no-repeat",maskPosition:"center"}}></div>
                    </div>
                </div>

            </ul>
            <div className={entryOpen ? 'entryContentShow' : 'entryContent'}>
                <hr/>
                {Array.from({length : 10},(_,index)=>(
                    <ClientSubEntry/>
                ))}
            </div>
        </div>
    )
}

export default ClientEntry;