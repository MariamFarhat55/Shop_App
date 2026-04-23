import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ProductList from "../components/ProductList";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));

    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div className="main-layout">

      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="content">

        <h1 className="page-title">
          {selectedCategory === "all"
            ? "All Products"
            : selectedCategory}
        </h1>

        <p className="items-found">
          {filteredProducts.length} items found
        </p>

        <ProductList products={filteredProducts} />

      </div>

    </div>
  );
}

export default Home;