import React from "react";
import './TopTitle.css'

const TitleBar = ({PageTitle}) => {
    return (
        <div className="TopTitle">
            <div id="Title">{PageTitle}</div>
        </div>
        )
}
export default TitleBar;