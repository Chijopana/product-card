import React from "react";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { image, name, price, variants, inStock } = product;

  return (
    <article className="product-card" role="group" aria-label={name}>
      <div className="product-image">
        <img src={image} alt={name} loading="lazy" />
      </div>

      <div className="product-info">
        <h2 className="product-name">{name}</h2>
        <p className="product-price">${price.toFixed(2)}</p>

        {variants?.length > 0 && (
          <select aria-label="Select size" className="product-variants">
            {variants.map((v, index) => (
              <option key={index} value={v}>
                {v}
              </option>
            ))}
          </select>
        )}

        <button
          className="add-to-cart"
          disabled={!inStock}
          aria-disabled={!inStock}
        >
          {inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
}
