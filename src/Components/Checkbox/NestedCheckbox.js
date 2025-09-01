import React, { useState, useEffect } from "react";
import "./NestedCheckbox.css";

const NestedCheckbox = () => {
  const [checkedItems, setCheckedItems] = useState({
    fruits: { apple: false, banana: false, orange: false },
    vegetables: { carrot: false, broccoli: false, potato: false },
  });
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setCheckedItems({
      fruits: { apple: checked, banana: checked, orange: checked },
      vegetables: { carrot: checked, broccoli: checked, potato: checked },
    });
  };

  const handleCategoryChange = (category, checked) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: Object.fromEntries(
        Object.keys(prev[category]).map((item) => [item, checked])
      ),
    }));
  };

  const handleItemChange = (category, item, checked) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: { ...prev[category], [item]: checked },
    }));
  };

  useEffect(() => {
    const allSelected =
      Object.values(checkedItems.fruits).every(Boolean) &&
      Object.values(checkedItems.vegetables).every(Boolean);
    setSelectAll(allSelected);
  }, [checkedItems]);

  return (
    <div className="container">
      <h2 className="heading">Nested Checkbox</h2>

      {/* Select All */}
      <label className="checkbox-label">
        <input type="checkbox" checked={selectAll} onChange={handleSelectAll} />
        Select All
      </label>

      {/* Fruits */}
      <div className="category">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Object.values(checkedItems.fruits).every(Boolean)}
            onChange={(e) => handleCategoryChange("fruits", e.target.checked)}
          />
          Fruits
        </label>
        <div className="items">
          {Object.entries(checkedItems.fruits).map(([fruit, checked]) => (
            <label key={fruit} className="checkbox-label">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) =>
                  handleItemChange("fruits", fruit, e.target.checked)
                }
              />
              {fruit.charAt(0).toUpperCase() + fruit.slice(1)}
            </label>
          ))}
        </div>
      </div>

      {/* Vegetables */}
      <div className="category">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Object.values(checkedItems.vegetables).every(Boolean)}
            onChange={(e) =>
              handleCategoryChange("vegetables", e.target.checked)
            }
          />
          Vegetables
        </label>
        <div className="items">
          {Object.entries(checkedItems.vegetables).map(([veg, checked]) => (
            <label key={veg} className="checkbox-label">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) =>
                  handleItemChange("vegetables", veg, e.target.checked)
                }
              />
              {veg.charAt(0).toUpperCase() + veg.slice(1)}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NestedCheckbox;
