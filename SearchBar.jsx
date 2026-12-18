export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search" className="visually-hidden">
        Search students by name
      </label>
      <input
        id="search"
        type="search"
        placeholder="Search by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
