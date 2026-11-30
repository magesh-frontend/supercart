import { useState } from 'react';
import ProductCard from './components/ProductCard.jsx';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 1499,
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Classic Wrist Watch',
    category: 'Accessories',
    price: 2199,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Everyday Backpack',
    category: 'Fashion',
    price: 999,
    tag: 'Value pick',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Running Sneakers',
    category: 'Footwear',
    price: 1799,
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'Smart Water Bottle',
    category: 'Lifestyle',
    price: 599,
    tag: 'Daily essential',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Sunglasses',
    category: 'Accessories',
    price: 799,
    tag: 'Trending',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  function addToCart(product) {
    const alreadyAdded = cart.some((item) => item.id === product.id);
    if (alreadyAdded) return;
    setCart([...cart, product]);
  }

  function removeFromCart(productId) {
    setCart(cart.filter((item) => item.id !== productId));
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="SuperCart home">
          <span className="brand-mark">S</span>
          <span>super<span className="brand-light">cart</span></span>
        </a>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
        </nav>
        <button className="cart-toggle" onClick={() => setShowCart(!showCart)}>
          <span>🛒</span> Cart <span className="cart-count">{cart.length}</span>
        </button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">SIMPLE SHOPPING, HAPPY LIVING</p>
            <h1>Find your next<br /><span>everyday favourite.</span></h1>
            <p className="hero-description">Useful picks, great prices, and an easy way to add your favourites to the cart.</p>
            <a className="hero-button" href="#products">Explore products <span>→</span></a>
          </div>
          <div className="hero-art">
            <div className="hero-circle"></div>
            <div className="hero-card hero-card-one">🎧<span>Tech picks</span></div>
            <div className="hero-card hero-card-two">⌚<span>Daily style</span></div>
            <div className="hero-card hero-card-three">🎒<span>On the go</span></div>
            <div className="hero-spark">✦</div>
          </div>
        </section>

        <section className="shop-section" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Popular products</h2>
              <p className="section-subtitle">A few good things picked for your everyday life.</p>
            </div>
            <span className="item-count">{products.length} products</span>
          </div>

          <div className="content-layout">
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  isInCart={cart.some((item) => item.id === product.id)}
                />
              ))}
            </div>

            {showCart && (
              <aside className="cart-panel">
                <div className="cart-heading">
                  <div><p className="eyebrow">YOUR PICKS</p><h3>Your cart</h3></div>
                  <button className="close-cart" onClick={() => setShowCart(false)} aria-label="Close cart">×</button>
                </div>
                {cart.length === 0 ? (
                  <div className="empty-cart"><span>🛍️</span><strong>Your cart is empty</strong><p>Add a product to see it here.</p></div>
                ) : (
                  <>
                    <div className="cart-items">
                      {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                          <img src={item.image} alt={item.name} />
                          <div className="cart-item-info"><strong>{item.name}</strong><span>₹{item.price.toLocaleString('en-IN')}</span></div>
                          <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
                      ))}
                    </div>
                    <div className="cart-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>
                  </>
                )}
              </aside>
            )}
          </div>
        </section>
      </main>

      <footer className="footer"><span className="footer-brand">supercart</span><span>Made for simple, happy shopping.</span><span>© 2026 SuperCart</span></footer>
    </div>
  );
}

export default App;
