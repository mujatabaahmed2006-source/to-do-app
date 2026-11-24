
import React from "react";

function FilterButtons({ filter, setFilter }) {

  const filters = ["All", "Pending", "Completed"];

  // Handle filter selection
  const handleFilter = (selectedFilter) => {
    setFilter(selectedFilter);
  };

  return (
    <div className="filter-buttons">

      {filters.map((item) => (
        <button
          key={item}
          className={filter === item ? "active" : ""}
          onClick={() => handleFilter(item)}
        >
          {item}
        </button>
      ))}

    </div>
  );
}

export default FilterButtons;
