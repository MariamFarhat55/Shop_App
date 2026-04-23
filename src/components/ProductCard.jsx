import { useState } from "react";

function ProductCard({ product }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="product-card">

      <div className="price-tag">
        ${product.price}
      </div>

      <div className="product-image-box">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />
      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3 className="product-title">
          {product.title}
        </h3>

        <p className="product-desc">
          {showMore
            ? product.description
            : product.description.slice(0, 75) + "..."}
        </p>

        <span
          className="show-toggle"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Show More"}
        </span>

      </div>
    </div>
  );
}

export default ProductCard;