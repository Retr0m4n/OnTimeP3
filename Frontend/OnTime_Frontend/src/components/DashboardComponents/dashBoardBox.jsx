import React from 'react'
import './dashBoardBox.css'


const dashBoardBox = ({title,children}) => {
    return (
        <div className="dashBoardBox">
            <div className="mainContent" style={{display:"flex",flexDirection:"column",flex:1}}>
                <div className="dashBoardTitle">{title}</div>
                <hr style={{margin: "16px 0"}}></hr>
                <div style={{display:"flex",flexDirection: "column", flex:1, minHeight:"0"}}>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default dashBoardBox