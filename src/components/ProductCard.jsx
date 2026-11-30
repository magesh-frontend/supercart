function ProductCard({ product, onAddToCart, isInCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
        <span className="product-tag">{product.tag}</span>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          <button
            className={`add-button ${isInCart ? 'added' : ''}`}
            onClick={() => onAddToCart(product)}
          >
            {isInCart ? 'Added ✓' : '+ Add'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
