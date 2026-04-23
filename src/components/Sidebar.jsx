function Sidebar({
  categories,
  selectedCategory,
  setSelectedCategory
}) {
  return (
    <div className="sidebar">

      <div className="brand">
        <h1>SHOP</h1>
        <span>EXPLORER</span>
      </div>

      <p className="side-label">CATEGORIES</p>

      <div className="category-list">

        <button
          className={
            selectedCategory === "all"
              ? "category-btn active"
              : "category-btn"
          }
          onClick={() => setSelectedCategory("all")}
        >
          <span>All</span>
        </button>

        {categories.map((cat, index) => (
          <button
            key={index}
            className={
              selectedCategory === cat.slug
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() =>
              setSelectedCategory(cat.slug)
            }
          >
            <span>{cat.name}</span>
          </button>
        ))}

      </div>

    </div>
  );
}

export default Sidebar;