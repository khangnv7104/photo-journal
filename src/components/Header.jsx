import './Header.css';

const Header = ({ title, onBack, rightAction }) => {
  return (
    <header className="header">
      {onBack && (
        <button className="header-back-btn" onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
      <h1 className="header-title">{title}</h1>
      {rightAction && (
        <div className="header-right">
          {rightAction}
        </div>
      )}
    </header>
  );
};

export default Header;