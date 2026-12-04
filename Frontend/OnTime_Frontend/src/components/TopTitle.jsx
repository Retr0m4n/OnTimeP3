import React from "react";
import './TopTitle.css'

const pageTitles = {
    en: {
        Dashboard: "Dashboard",
        Calendar: "Calendar",
        Clients: "Clients",
        Settings: "Settings",
    },
    da: {
        Dashboard: "Oversigt",
        Calendar: "Kalender",
        Clients: "Kunder",
        Settings: "Indstillinger",
    },
};

const TitleBar = ({ PageTitle, language = "en" }) => {
  const dict = pageTitles[language] || pageTitles.en;
  const displayTitle = dict[PageTitle] || PageTitle;

  return (
    <div className="TopTitle">
      <div id="Title" className="top-title-text">
        {displayTitle}
      </div>
    </div>
  );
};

export default TitleBar;