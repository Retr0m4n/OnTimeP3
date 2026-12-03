import React from 'react'
import './dashBoardBox.css'


const dashBoardBox = ({title,children}) => {
    return (
        <div className="dashBoardBox">
            <div className="mainContent">
                <div className="dashBoardTitle">{title}</div>
                <hr></hr>
                <div>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default dashBoardBox