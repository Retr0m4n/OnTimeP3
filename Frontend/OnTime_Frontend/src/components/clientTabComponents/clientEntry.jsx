import React from 'react'
import './clientEntry.css'



const ClientEntry = () => {
    const [entryOpen, setEntryOpen] = React.useState(false)
    return (
        <div id={'entry'}>
            <ul className={'entryLine'}>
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
                <div style={{width:"100px"}}>Projects : 2</div>
                <div style={{display: 'flex', flexDirection: 'row',alignItems: 'center'}}>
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
            <div className={entryOpen ? 'entryContent show' : 'entryContent'}>
                <hr/>
                {Array.from({length : 10},(_,index)=>(
                    <ul className={'entryLine'} style={{padding:'4px 10px',backgroundColor:'white',borderRadius:'10px',margin:'8px'}}>
                        <div style={{display: 'flex', flexDirection: 'row',alignItems: 'center'}}>
                            <div style={{
                                width: '24px',
                                height: '24px',
                                background: 'white',
                                borderRadius: '50%',
                                border: '3px solid black',
                                marginRight: '5px',

                            }}></div>
                            <div style={{fontWeight:'bolder',fontSize:'20px'}}>Client Name</div>
                        </div>
                        <div style={{width:"320px"}}>Contact : FictionalPerson@outlook.dk</div>
                        <div style={{width:"100px"}}>Cases : 2</div>
                        <div style={{width:"170px"}}></div>
                    </ul>
                ))}
            </div>
        </div>
    )
}

export default ClientEntry;