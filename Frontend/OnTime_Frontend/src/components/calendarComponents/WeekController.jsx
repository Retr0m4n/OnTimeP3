import { fmt } from './dateUtils';
import './Calendar.css';

function WeekController({ weekStart, onChangeWeek, onToday }) {
  // Last day of the displayed week (Sunday)
  const weekEnd = new Date(
    weekStart.getFullYear(),
    weekStart.getMonth(),
    weekStart.getDate() + 6,
  );

  return (
    <header className="week-header">
      <div className="week-controller">
        <button
          className="week-controller-buttons"
          onClick={() => onChangeWeek(-1)}
        >
          {'<'}
        </button>
        <button
          className="week-controller-buttons today-button"
          onClick={onToday}
        >
          Today
        </button>
        <button
          className="week-controller-buttons"
          onClick={() => onChangeWeek(1)}
        >
          {'>'}
        </button>
      </div>
        <h2 className="date-display">
            {fmt(weekStart, { day: 'numeric', month: 'short' })} –{' '}
            {fmt(weekEnd, { day: 'numeric', month: 'short', year: 'numeric' })}
        </h2>
    </header>
  );
}
export default WeekController;
