import './Header.css';
import homeIcon from '../../assets/icons/home.svg';
import gridIcon from '../../assets/icons/grid.svg';
import schemeIcon from '../../assets/icons/scheme.svg';
import billIcon from '../../assets/icons/bill.svg';
import themeIcon from '../../assets/icons/light-up.svg';
import bellIcon from '../../assets/icons/bell-notification.svg';
import menuIcon from '../../assets/icons/menu-grid.svg';
import avatarImage from '../../assets/images/frame.png';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <ul className="header__nav-list">
        <li className="header__nav-item">
          <Link to="/">
            <img src={homeIcon} alt="Home" className="header__nav-icon" />
            <span className="header__nav-link">Home</span>
          </Link>
        </li>
        <li className="header__nav-item">
          <Link to="/tables">
            <img src={gridIcon} alt="Tables" className="header__nav-icon" />
            <span className="header__nav-link">Tables</span>
          </Link>
        </li>
        <li className="header__nav-item">
          <Link to="/process">
            <img src={schemeIcon} alt="Process" className="header__nav-icon" />
            <span className="header__nav-link">Process</span>
          </Link>
        </li>
        <li className="header__nav-item">
          <Link to="/documentation">
            <img src={billIcon} alt="Documentation" className="header__nav-icon" />
            <span className="header__nav-link">Documentation</span>
          </Link>
        </li>
      </ul>
      <div className="header__actions">
        <button className="header__action-btn header__action-btn--theme" type="button" title="Theme">
          <img src={themeIcon} alt="" className="header__action-icon" />
        </button>
        <button className="header__action-btn" type="button" title="Notifications">
          <img src={bellIcon} alt="" className="header__action-icon" />
        </button>
        <button className="header__action-btn" type="button" title="Apps">
          <img src={menuIcon} alt="" className="header__action-icon" />
        </button>
        <div className="header__profile">
          <img src={avatarImage} alt="Profile" className="header__avatar" />
        </div>
      </div>
    </header>
  );
}
