import React, { useState, useEffect } from 'react';
import DashBoardBox from './DashboardComponents/dashBoardBox.jsx';
import LoggedHoursEntry from './DashboardComponents/loggedHoursEntry.jsx';
import ClientEntry from './DashboardComponents/clientEntry.jsx';
import './DashBoard.css';

const translationDashboard = {
  en: {
    loggedHours: 'Logged Hours',
    week: 'Week',
    monShort: 'Mon.',
    tueShort: 'Tue.',
    clients: 'Clients',
    workHourReport: 'Work Hour Report',
    hours: 'Hours',
    goToClient: 'Go To Client →',
    latestRegistration: 'Latest Registration',
    noRegistration: 'No registrations',
    months: ['December', 'November', 'October'],
    wedShort: 'Wed.',
    thuShort: 'Thu.',
    friShort: 'Fri.',
    satShort: 'Sat.',
    sunShort: 'Sun.',
  },
  da: {
    loggedHours: 'Registrerede timer',
    week: 'Uge',
    monShort: 'Man.',
    tueShort: 'Tirs.',
    clients: 'Klienter',
    workHourReport: 'Timerapport',
    hours: 'Timer',
    goToClient: 'Gå til klient →',
    latestRegistration: 'Seneste registrering',
    noRegistration: 'Ingen registreringer',
    months: ['December', 'November', 'Oktober'],
    wedShort: 'Ons.',
    thuShort: 'Tors.',
    friShort: 'Fre.',
    satShort: 'Lør.',
    sunShort: 'Søn.',
  },
};

const MOCK_REPORT_ROWS = [
  { id: 1, client: 'Client Name', hours: 8 },
  { id: 2, client: 'Client Name', hours: 5 },
  { id: 3, client: 'Client Name', hours: 6 },
  { id: 4, client: 'Client Name', hours: 4 },
  { id: 5, client: 'Client Name', hours: 7 },
  { id: 6, client: 'Client Name', hours: 3 },
];

// Finder mandagen i den aktuelle uge
function getMonday(date) {
  const monday = new Date(date);
  const day = monday.getDay();

  monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);

  return monday;
}

// Beregner ugenummer
function getWeekNumber(date) {
  const monday = getMonday(date);
  const thursday = new Date(monday);

  thursday.setDate(thursday.getDate() + 3);

  const firstThursday = new Date(thursday.getFullYear(), 0, 4);
  const firstMonday = getMonday(firstThursday);

  return 1 + Math.round((monday - firstMonday) / (7 * 24 * 60 * 60 * 1000));
}

// Formaterer klokkeslæt
function formatTime(value) {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

function getDaysUntilReminder(reminder) {
  if (!reminder) return Number.POSITIVE_INFINITY;

  const reminderDate = new Date(`${reminder}T00:00:00`);
  if (Number.isNaN(reminderDate.getTime())) return Number.POSITIVE_INFINITY;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Math.ceil((reminderDate - today) / (1000 * 60 * 60 * 24));
}

const DashBoard = ({ language = 'en' }) => {
  const t = translationDashboard[language] || translationDashboard.en;


  //henter registreringer via fetch
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/time-registrations/myRegistrations", {
      credentials: 'include'
    })
        .then(response => {
          if (!response.ok) {
            throw new Error("Could not fetch registrations");
          }
          return response.json();
        })
        .then(data => {
          setRegistrations(data);
        })
        .catch(error => {
          console.error("Error fetching registrations:", error);
        });
  }, []);



  //variable clients til at hente klienter fra backend
  const [clients, setClients] = useState([]);
  const saveClientReminder = async (clientID, reminder) => {
    const response = await fetch(`http://localhost:8080/clients/${clientID}/reminder`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ reminder }),
    });

    if (!response.ok) {
      throw new Error(await response.text() || 'Could not save reminder.');
    }

    setClients(currentClients => currentClients.map(client =>
      Number(client.clientID) === Number(clientID) ? { ...client, reminder } : client
    ));
  };

  const sortedClients = [...clients].sort(
      (a, b) => getDaysUntilReminder(a.reminder) - getDaysUntilReminder(b.reminder)
  );

  //benytter useEffect for at hente info fra backend via fetch
  useEffect(() => {

    fetch("http://localhost:8080/clients/getAllInfo")
        .then(response => response.json())
        .then(data => {
          setClients(data);
        })
        .catch(error => {
          console.error("Error fetching clients:", error);
        });

  }, []);

  return (
    <div className="mainContainer">
      <div id="leftSection">
        <DashBoardBox title={t.loggedHours}>

          <div className="subtitle">
            {t.week} {getWeekNumber(new Date())}
          </div>

          <div className="scrollBox" style={{ height: '65vh' }}>

            {Array.from({ length: 7 }, (_, index) => {
              const monday = getMonday(new Date());

              const currentDay = new Date(monday);
              currentDay.setDate(monday.getDate() + index);

              const dayLabels = [
                t.monShort,
                t.tueShort,
                t.wedShort,
                t.thuShort,
                t.friShort,
                t.satShort,
                t.sunShort
              ];

              // Finder registreringerne for den aktuelle dag
              const dayRegistrations = registrations
                  .filter(registration => {
                    const registrationDate = new Date(registration.start);

                    return registrationDate.toDateString() === currentDay.toDateString();
                  })
                  .sort((a, b) => new Date(a.start) - new Date(b.start));

              return (
                  <div className="entrySubList" key={currentDay.toDateString()}>

                    <p className="dayCounter">
                      {dayLabels[index]}
                      <br />
                      {String(currentDay.getDate()).padStart(2, '0')}
                    </p>

                    <ul className="hoursList">
                      {dayRegistrations.map(registration => (
                          <LoggedHoursEntry
                              key={registration.caseId}
                              timeRange={`${formatTime(registration.start)}-${formatTime(registration.finish)}`}
                              clientName={registration.clientInfo?.name || 'Internal'}
                              projectLabel={`#${registration.projectNumber} - Case ${registration.case}`}
                          />
                      ))}
                    </ul>

                  </div>
              );
            })}

          </div>
        </DashBoardBox>
      </div>

      <div id="rightSection">
        <DashBoardBox title={t.clients}>

            <div className="scrollBox" style={{height: '24vh'}}>
              {sortedClients.map(client => {
                const latestRegistration = registrations
                    .filter(registration =>
                      Number(registration.clientInfo?.clientID) === Number(client.clientID)
                    )
                    .sort((a, b) => new Date(b.start) - new Date(a.start))[0]

                return (
                    <ClientEntry
                        key={client.clientID}
                        client={client}
                        goToLabel={t.goToClient}
                        latestLabel={t.latestRegistration}
                        latestRegistration={latestRegistration}
                        followUpReminder={client.reminder}
                        onSaveReminder={saveClientReminder}
                        noRegistrationLabel={t.noRegistration}
                        language={language}
                    />
                )
              })}
            </div>

        </DashBoardBox>

        <DashBoardBox title={t.workHourReport}>

          <div style={{padding: '10px 16px'}}>
            <div className="scrollBox" style={{height: '24vh'}}>
              {t.months.map((month) => (
                  <div key={month}>
                    <p style={{fontWeight: 'bold'}}>{month}</p>
                    <hr style={{margin: '16px 8px', color: 'lightgray'}}/>

                    {MOCK_REPORT_ROWS.map((row, index) => (
                        <div
                            key={`${month}-${row.id}`}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              margin: '0 8px',
                            }}
                        >
                          <p style={{width: '28px'}}>
                            {String(index + 1).padStart(2, '0')}.
                          </p>
                          <p style={{flex: '50%'}}>{row.client}</p>
                          <p>
                            ........{row.hours} {t.hours}
                          </p>
                        </div>
                    ))}
                  </div>
              ))}
            </div>
          </div>

        </DashBoardBox>
      </div>
    </div>
  );
};

export default DashBoard;
