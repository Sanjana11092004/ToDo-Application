function Header({ darkMode, setDarkMode }) {
  return (
    <header className="app-header">
      <h1>TaskMaster Pro</h1>
      <p>Organize your day with style!</p>
      <div className="toggle-switch" onClick={() => setDarkMode(dm => !dm)}>
        <span className="toggle-label">{darkMode ? "Dark" : "Light"}</span>
        <span className={`switch-bg${darkMode ? ' dark' : ''}`}>
          <span className="switch-knob" />
        </span>
      </div>
    </header>
  );
}
export default Header;
