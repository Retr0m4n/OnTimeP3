import React from 'react';
import './loggedHoursEntry.css';

const LoggedHoursEntry = ({
  timeRange = '10:00-12:00',
  clientName = 'Klient',
  projectLabel = '#Projekt Number - Projekt Navn',
  accentColor,
  onSelect,
}) => {
  return (
    <div
      className="hourEntry"
      onClick={onSelect}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={(e) => {
        if (onSelect && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <div
        className="hourEntryBox"
        style={accentColor ? { borderLeft: `4px solid ${accentColor}` } : undefined}
      >
        <div className="ClientTime">{timeRange}</div>
        <div className="seperationVerticalLine" />
        <div className="ClientInfo">
          <div className="hourEntryTitle">{clientName}</div>
          <div className="hourEntryDetails">{projectLabel}</div>
        </div>
      </div>
    </div>
  );
};

export default LoggedHoursEntry;