function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <div className="search__wrapper">
        <span className="search__icon">🔍</span>
        <input
          className="search__input"
          type="text"
          placeholder="Search contacts by name, email, phone, or company..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchBar;
