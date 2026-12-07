import React from 'react';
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
    months: ['December', 'November', 'October'],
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
    months: ['December', 'November', 'Oktober'],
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

const DashBoard = ({ language = 'en' }) => {
  const t = translationDashboard[language] || translationDashboard.en;

  return (
    <div className="mainContainer">
      <div id="leftSection">
        <DashBoardBox title={t.loggedHours}>

          <div className="subtitle">{t.week} 44</div>
          {
            <div className="scrollBox" style={{height: '65vh'}}>

              <div className="entrySubList">
                <p className="dayCounter">
                  {t.monShort}
                  <br/>
                  00
                </p>
                <ul className="hoursList">
                  <LoggedHoursEntry/>
                  <LoggedHoursEntry/>
                  <LoggedHoursEntry/>
                  <LoggedHoursEntry/>
                  <LoggedHoursEntry/>
                </ul>
              </div>
              {
                <div className="entrySubList">
                  <p className="dayCounter">
                    {t.tueShort}
                    <br/>
                    01
                  </p>
                  <ul className="hoursList">
                    <LoggedHoursEntry/>
                    <LoggedHoursEntry/>
                    <LoggedHoursEntry/>
                    <LoggedHoursEntry/>
                    <LoggedHoursEntry/>
                  </ul>
                </div>
              }
            </div>}
        </DashBoardBox>
      </div>

      <div id="rightSection">
        <DashBoardBox title={t.clients}>

            <div className="scrollBox" style={{height: '24vh'}}>
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
              <ClientEntry
                  goToLabel={t.goToClient}
                  latestLabel={t.latestRegistration}
              />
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