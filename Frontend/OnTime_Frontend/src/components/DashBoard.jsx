import React from 'react';
import DashBoardBox from './DashboardComponents/dashBoardBox.jsx';
import LoggedHoursEntry from './DashboardComponents/loggedHoursEntry.jsx';
import ClientEntry from './DashboardComponents/clientEntry.jsx';
import './DashBoard.css';

const MONTHS = ['December', 'November', 'October'];

const MOCK_REPORT_ROWS = [
  { id: 1, client: 'Client Name', hours: 8 },
  { id: 2, client: 'Client Name', hours: 5 },
  { id: 3, client: 'Client Name', hours: 6 },
  { id: 4, client: 'Client Name', hours: 4 },
  { id: 5, client: 'Client Name', hours: 7 },
  { id: 6, client: 'Client Name', hours: 3 },
];

const DashBoard = () => {
  return (
    <div className="mainContainer">
      <div id="leftSection">
        <DashBoardBox title="Logged Hours">
          <div className="subtitle">Week 44</div>

          <div className="scrollBox">
            <div className="entrySubList">
              <p className="dayCounter">
                Man.
                <br />
                00
              </p>
              <ul className="hoursList">
                <LoggedHoursEntry />
                <LoggedHoursEntry />
                <LoggedHoursEntry />
                <LoggedHoursEntry />
                <LoggedHoursEntry />
              </ul>
            </div>

            <div className="entrySubList">
              <p className="dayCounter">
                Tirs.
                <br />
                01
              </p>
              <ul className="hoursList">
                <LoggedHoursEntry />
                <LoggedHoursEntry />
                <LoggedHoursEntry />
                <LoggedHoursEntry />
                <LoggedHoursEntry />
              </ul>
            </div>
          </div>
        </DashBoardBox>
      </div>

      <div id="rightSection">
        <DashBoardBox title="Clients">
          <div className="scrollBox" style={{ height: '230px' }}>
            <ClientEntry />
            <ClientEntry />
            <ClientEntry />
            <ClientEntry />
            <ClientEntry />
            <ClientEntry />
          </div>
        </DashBoardBox>

        <DashBoardBox title="Work Hour Report">
          <div style={{ padding: '10px 16px' }}>
            <div className="scrollBox" style={{ height: '230px' }}>
              {MONTHS.map((month) => (
                <div key={month}>
                  <p style={{ fontWeight: 'bold' }}>{month}</p>
                  <hr style={{ margin: '16px 8px', color: 'lightgray' }} />

                  {MOCK_REPORT_ROWS.map((row, index) => (
                    <div
                      key={`${month}-${row.id}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        margin: '0 8px',
                      }}
                    >
                      <p style={{ width: '28px' }}>
                        {String(index + 1).padStart(2, '0')}.
                      </p>
                      <p style={{ flex: '50%' }}>{row.client}</p>
                      <p>........{row.hours} Hours</p>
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