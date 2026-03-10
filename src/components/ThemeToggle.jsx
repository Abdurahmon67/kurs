export default function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-3 py-1 rounded-lg bg-zinc-700 hover:bg-zinc-600 transition"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}