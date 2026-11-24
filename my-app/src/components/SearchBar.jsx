
import React from "react";

function SearchBar({ search, setSearch }) {

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search your tasks..."
        value={search}
        onChange={handleSearch}
      />
    </div>
  );
}

export default SearchBar;

