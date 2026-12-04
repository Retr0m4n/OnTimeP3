import './NavBar.css';
import { NavBarData, NavBottomData } from './NavBarData';

const Navbar = ({ activePage, onSelectPage, onLogout, language = 'en' }) => {
  const getPageId = (item) => item.id || item.title;
  const getLabel = (item) => item.label?.[language] || item.label?.en || item.title;

  const handleItemClick = (item) => {
    const pageId = getPageId(item);
    if (pageId === 'Log Out' && onLogout) {
      onLogout();
      return;
    }
    onSelectPage?.(pageId);
  };

  return (
    <div className="NavBar">
      <ul className="NavLogo">
        <li className="row">
          <img id="icon" src="/logo.png" alt="OnTime logo" />
          <div id="title">OnTime</div>
        </li>
      </ul>

      <ul className="NavBarList">
        {NavBarData.map((val) => {
          const pageId = getPageId(val);
          const isActive = activePage === pageId;

          return (
            <li
              key={pageId}
              className={`row ${isActive ? 'active' : ''}`}
              onClick={() => handleItemClick(val)}
            >
              <img id="icon" src={val.icon} alt="" />
              <div id="title">{getLabel(val)}</div>
            </li>
          );
        })}
      </ul>

      <ul className="NavBarBottomList">
        {NavBottomData.map((val) => {
          const pageId = getPageId(val);
          const isActive = activePage === pageId;

          return (
            <li
              key={pageId}
              className={`row ${isActive ? 'active' : ''}`}
              onClick={() => handleItemClick(val)}
            >
              <img id="icon" src={val.icon} alt="" />
              <div id="title">{getLabel(val)}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Navbar;