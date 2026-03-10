export default function Header({ dark, setDark }) {
  return (
    <div className="header">
      <h1>💱 Currency Converter</h1>

      <button
        className="themeButton"
        onClick={() => setDark(!dark)}
      >
        {dark ? "☀ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}