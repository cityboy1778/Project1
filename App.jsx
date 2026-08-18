import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const products = [
  {
    id: 1,
    name: "Nova X Pro Smartphone",
    category: "Phones",
    brand: "Nova",
    price: 185000,
    oldPrice: 220000,
    discount: 16,
    rating: 4.8,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
    description:
      "A bright, fast smartphone with a pro camera, all-day battery and generous storage.",
    stock: 12,
  },
  {
    id: 2,
    name: "Soundcore Air Buds",
    category: "Electronics",
    brand: "Soundcore",
    price: 45900,
    oldPrice: 60000,
    discount: 24,
    rating: 4.6,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80",
    description:
      "Crisp wireless audio with a pocket-sized charging case and noise reduction.",
    stock: 20,
  },
  {
    id: 3,
    name: "Lenovo IdeaPad Slim 3",
    category: "Computers",
    brand: "Lenovo",
    price: 610000,
    oldPrice: 690000,
    discount: 12,
    rating: 4.7,
    reviews: 57,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
    description:
      "A dependable everyday laptop for study, work and creative projects.",
    stock: 7,
  },
  {
    id: 4,
    name: "Urban Runner Sneakers",
    category: "Shoes",
    brand: "Puma",
    price: 78500,
    oldPrice: 99000,
    discount: 21,
    rating: 4.5,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    description:
      "Lightweight street sneakers with a supportive sole for everyday movement.",
    stock: 18,
  },
  {
    id: 5,
    name: "Apex Cotton Shirt",
    category: "Fashion",
    brand: "Apex",
    price: 18900,
    oldPrice: 26000,
    discount: 27,
    rating: 4.4,
    reviews: 73,
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
    description:
      "A clean, breathable cotton shirt that works from class to dinner.",
    stock: 25,
  },
  {
    id: 6,
    name: "Glow Essentials Skincare Set",
    category: "Beauty",
    brand: "Glow",
    price: 32500,
    oldPrice: 42000,
    discount: 23,
    rating: 4.8,
    reviews: 102,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
    description:
      "A gentle daily routine with cleanser, serum and hydrating moisturizer.",
    stock: 14,
  },
  {
    id: 7,
    name: "BrewMate Coffee Maker",
    category: "Home",
    brand: "BrewMate",
    price: 67500,
    oldPrice: 85000,
    discount: 21,
    rating: 4.3,
    reviews: 44,
    image:
      "https://images.unsplash.com/photo-1517080351676-5a12c0f0b4f6?auto=format&fit=crop&w=700&q=80",
    description:
      "Make smooth, rich coffee at home with an easy one-touch brewer.",
    stock: 9,
  },
  {
    id: 8,
    name: "PlayStation 5 Wireless Pad",
    category: "Gaming",
    brand: "Sony",
    price: 118000,
    oldPrice: 135000,
    discount: 13,
    rating: 4.9,
    reviews: 201,
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
    description:
      "Responsive controls and immersive haptics for your next big gaming session.",
    stock: 10,
  },
  {
    id: 9,
    name: "The Creative Mind Journal",
    category: "Books",
    brand: "Penguin",
    price: 12900,
    oldPrice: 16000,
    discount: 19,
    rating: 4.7,
    reviews: 36,
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=80",
    description:
      "A thoughtful guide to building better habits and more original ideas.",
    stock: 30,
  },
  {
    id: 10,
    name: "Focus Stationery Pack",
    category: "School Supplies",
    brand: "Papertrail",
    price: 9500,
    oldPrice: 12500,
    discount: 24,
    rating: 4.6,
    reviews: 68,
    image:
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=700&q=80",
    description:
      "Everything you need for an organised semester: pens, notes and highlighters.",
    stock: 40,
  },
  {
    id: 11,
    name: "PixelCam Mirrorless Camera",
    category: "Electronics",
    brand: "PixelCam",
    price: 425000,
    oldPrice: 490000,
    discount: 13,
    rating: 4.6,
    reviews: 31,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    description:
      "Sharp, compact and ready for travel photography or your first content studio.",
    stock: 5,
  },
  {
    id: 12,
    name: "SwiftCharge Power Bank",
    category: "Phones",
    brand: "Anker",
    price: 38500,
    oldPrice: 45000,
    discount: 14,
    rating: 4.8,
    reviews: 119,
    image:
      "https://images.unsplash.com/photo-1609592424964-7f5c8c5c57d4?auto=format&fit=crop&w=700&q=80",
    description:
      "High-capacity fast charging for busy days away from a wall socket.",
    stock: 22,
  },
  {
    id: 13,
    name: "CloudRest Duvet Set",
    category: "Home",
    brand: "CloudRest",
    price: 41500,
    oldPrice: 55000,
    discount: 25,
    rating: 4.5,
    reviews: 62,
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80",
    description:
      "Soft, breathable bedding to make your space feel instantly more restful.",
    stock: 11,
  },
  {
    id: 14,
    name: "Adidas Court Trainers",
    category: "Shoes",
    brand: "Adidas",
    price: 92500,
    oldPrice: 115000,
    discount: 20,
    rating: 4.8,
    reviews: 91,
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80",
    description:
      "Classic court style with a clean finish and everyday comfort.",
    stock: 15,
  },
  {
    id: 15,
    name: "StudyPro Backpack",
    category: "School Supplies",
    brand: "StudyPro",
    price: 24500,
    oldPrice: 32000,
    discount: 23,
    rating: 4.7,
    reviews: 84,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    description: "A roomy, durable backpack with a padded laptop compartment.",
    stock: 16,
  },
];

const categories = [
  "All Products",
  "Electronics",
  "Phones",
  "Computers",
  "Fashion",
  "Shoes",
  "Beauty",
  "Home",
  "Gaming",
  "Books",
  "School Supplies",
];
const categoryIcons = {
  "All Products": "◈",
  Electronics: "◉",
  Phones: "▣",
  Computers: "▤",
  Fashion: "◇",
  Shoes: "⌁",
  Beauty: "✦",
  Home: "⌂",
  Gaming: "◌",
  Books: "▥",
  "School Supplies": "✎",
};
const naira = (amount) => `₦${amount.toLocaleString("en-NG")}`;

function App() {
  const [activeView, setActiveView] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("shopora-cart") || "[]"),
  );
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("shopora-user") || "null"),
  );
  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("shopora-orders") || "[]"),
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(
    () => localStorage.setItem("shopora-cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("shopora-orders", JSON.stringify(orders)),
    [orders],
  );
  useEffect(() => {
    if (user) localStorage.setItem("shopora-user", JSON.stringify(user));
    else localStorage.removeItem("shopora-user");
  }, [user]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = "success") => setToast({ message, type });
  const navigate = (view) => {
    setActiveView(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goToSection = (id) => {
    setActiveView("home");
    setMobileOpen(false);
    setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      0,
    );
  };
  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found)
        return current.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, product.stock),
              }
            : item,
        );
      return [...current, { ...product, quantity }];
    });
    setSelectedProduct(null);
    showToast("Product added to cart.");
  };
  const updateQuantity = (id, amount) =>
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(item.stock, item.quantity + amount),
              ),
            }
          : item,
      ),
    );
  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
    showToast("Product removed.", "info");
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const visibleProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (selectedCategory === "All Products" ||
            product.category === selectedCategory) &&
          [product.name, product.category, product.brand, product.description]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, selectedCategory],
  );

  return (
    <div className="app-shell">
      <Announcement />
      <Navbar
        cartCount={cartCount}
        user={user}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        navigate={navigate}
        goToSection={goToSection}
        query={query}
        setQuery={setQuery}
      />
      {activeView === "home" && (
        <Home
          visibleProducts={visibleProducts}
          query={query}
          setQuery={setQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setSelectedProduct={setSelectedProduct}
          addToCart={addToCart}
          goToSection={goToSection}
          navigate={navigate}
        />
      )}
      {activeView === "cart" && (
        <Cart
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          navigate={navigate}
        />
      )}
      {activeView === "checkout" && (
        <Checkout
          cart={cart}
          setCart={setCart}
          orders={orders}
          setOrders={setOrders}
          showToast={showToast}
          navigate={navigate}
        />
      )}
      {activeView === "login" && (
        <Auth
          mode="login"
          setUser={setUser}
          navigate={navigate}
          showToast={showToast}
        />
      )}
      {activeView === "signup" && (
        <Auth
          mode="signup"
          setUser={setUser}
          navigate={navigate}
          showToast={showToast}
        />
      )}
      {activeView === "track" && (
        <TrackOrder orders={orders} showToast={showToast} />
      )}
      {activeView === "home" && (
        <>
          <About />
          <Services />
          <Contact showToast={showToast} />
        </>
      )}
      <Footer
        navigate={navigate}
        goToSection={goToSection}
        showToast={showToast}
      />
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          addToCart={addToCart}
          close={() => setSelectedProduct(null)}
        />
      )}
      {toast && (
        <div className={`toast ${toast.type}`} role="status">
          <span>{toast.type === "success" ? "✓" : "i"}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}

function Announcement() {
  return (
    <div className="announcement">
      <span>SHOPORA PLUS</span> Free delivery on orders over ₦100,000{" "}
      <a href="#services">See how it works →</a>
    </div>
  );
}

function Navbar({
  cartCount,
  user,
  mobileOpen,
  setMobileOpen,
  navigate,
  goToSection,
  query,
  setQuery,
}) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <button
          className="brand"
          onClick={() => goToSection("top")}
          aria-label="Shopora home"
        >
          <span className="brand-mark">S</span>
          <span>
            shopora<span className="brand-dot">.</span>
          </span>
        </button>
        <button
          className="menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "×" : "☰"}
        </button>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          <button onClick={() => goToSection("top")}>Home</button>
          <button onClick={() => goToSection("about")}>About</button>
          <button onClick={() => goToSection("services")}>Services</button>
          <button onClick={() => goToSection("contact")}>Contact</button>
          <button onClick={() => navigate("track")}>Track Order</button>
        </nav>
        <div className="nav-actions">
          <div className="search-box">
            <span>⌕</span>
            <input
              aria-label="Search products"
              placeholder="Search products, brands or categories"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
          {user ? (
            <button className="account-link" onClick={() => navigate("home")}>
              Hi, {user.name.split(" ")[0]}
            </button>
          ) : (
            <>
              <button
                className="account-link"
                onClick={() => navigate("login")}
              >
                Login
              </button>
              <button
                className="signup-link"
                onClick={() => navigate("signup")}
              >
                Sign up
              </button>
            </>
          )}
          <button
            className="cart-button"
            onClick={() => navigate("cart")}
            aria-label="Open cart"
          >
            ♧ <span>Cart</span>
            {cartCount > 0 && <b>{cartCount}</b>}
          </button>
        </div>
      </div>
    </header>
  );
}

function Home({
  visibleProducts,
  query,
  setQuery,
  selectedCategory,
  setSelectedCategory,
  setSelectedProduct,
  addToCart,
  goToSection,
  navigate,
}) {
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE SMARTER WAY TO SHOP</p>
          <h1>
            Everything You Need,
            <br />
            <em>All in One Place.</em>
          </h1>
          <p className="hero-text">
            Shop smarter. Discover great products, amazing prices and convenient
            delivery, made for the way Nigeria lives today.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-red"
              onClick={() => goToSection("products")}
            >
              Shop now <span>→</span>
            </button>
            <button
              className="btn btn-light"
              onClick={() => goToSection("categories")}
            >
              Explore categories
            </button>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack">
              <span>AM</span>
              <span>KO</span>
              <span>FD</span>
            </div>
            <div>
              <strong>10,000+ happy shoppers</strong>
              <small>Loved across Nigeria</small>
            </div>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-tag">
            TRENDING NOW <span>↗</span>
          </div>
          <div className="hero-product">
            <img src={products[0].image} alt="Nova X Pro Smartphone" />
          </div>
          <div className="floating-note note-one">
            <span className="note-icon">✓</span>
            <span>
              <b>Great choice!</b>
              <small>Top-rated this week</small>
            </span>
          </div>
          <div className="floating-note note-two">
            <span className="note-icon orange">₦</span>
            <span>
              <b>Prices that smile</b>
              <small>Save up to 40% today</small>
            </span>
          </div>
        </div>
      </section>
      <CategoryStrip
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        goToSection={goToSection}
      />
      <section id="products" className="products-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>{query ? `Results for “${query}”` : "Popular picks"}</h2>
          </div>
          <button
            className="text-button"
            onClick={() => {
              setSelectedCategory("All Products");
              setQuery("");
            }}
          >
            View all products <span>→</span>
          </button>
        </div>
        {visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                setSelectedProduct={setSelectedProduct}
                addToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <EmptySearch
            clear={() => {
              setQuery("");
              setSelectedCategory("All Products");
            }}
          />
        )}
      </section>
      <section className="promo-band">
        <div>
          <p className="eyebrow">THIS WEEK ONLY</p>
          <h2>
            Make room for
            <br />
            <span>something new.</span>
          </h2>
          <p>Fresh finds, honest prices, right to your doorstep.</p>
          <button
            className="btn btn-white"
            onClick={() => goToSection("products")}
          >
            Browse deals →
          </button>
        </div>
        <div className="promo-image">
          <img src={products[13].image} alt="Red Adidas trainers" />
        </div>
      </section>
    </main>
  );
}

function CategoryStrip({ selectedCategory, setSelectedCategory, goToSection }) {
  return (
    <section id="categories" className="category-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SHOP BY CATEGORY</p>
          <h2>Find your next favourite</h2>
        </div>
        <span className="category-count">
          {categories.length - 1} categories
        </span>
      </div>
      <div className="category-grid">
        {categories.map((category, index) => (
          <button
            key={category}
            className={`category-card ${selectedCategory === category ? "active" : ""}`}
            onClick={() => {
              setSelectedCategory(category);
              goToSection("products");
            }}
          >
            <span className="category-icon">{categoryIcons[category]}</span>
            <strong>{category}</strong>
            <small>
              {category === "All Products"
                ? `${products.length} items`
                : `${products.filter((p) => p.category === category).length} items`}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, setSelectedProduct, addToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} />
        <span className="discount">-{product.discount}%</span>
        <button
          className="quick-view"
          onClick={() => setSelectedProduct(product)}
        >
          Quick view
        </button>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="stock">
            {product.stock < 8 ? `Only ${product.stock} left` : "In stock"}
          </span>
        </div>
        <h3>{product.name}</h3>
        <p className="rating">
          <span>★</span> {product.rating}{" "}
          <small>({product.reviews} reviews)</small>
        </p>
        <div className="price-row">
          <strong>{naira(product.price)}</strong>
          <del>{naira(product.oldPrice)}</del>
        </div>
        <div className="card-actions">
          <button className="btn btn-cart" onClick={() => addToCart(product)}>
            Add to cart <span>+</span>
          </button>
          <button
            className="detail-button"
            onClick={() => setSelectedProduct(product)}
            aria-label={`View details for ${product.name}`}
          >
            ↗
          </button>
        </div>
      </div>
    </article>
  );
}
function EmptySearch({ clear }) {
  return (
    <div className="empty-state">
      <span>⌕</span>
      <h3>No products match your search.</h3>
      <p>Try a different name, brand or category.</p>
      <button className="btn btn-red" onClick={clear}>
        Clear search
      </button>
    </div>
  );
}

function ProductDetails({ product, addToCart, close }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={close}
          aria-label="Close details"
        >
          ×
        </button>
        <div className="modal-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="modal-copy">
          <p className="eyebrow">
            {product.category} / {product.brand}
          </p>
          <h2>{product.name}</h2>
          <p className="rating">
            <span>★</span> {product.rating}{" "}
            <small>{product.reviews} verified reviews</small>
          </p>
          <div className="modal-price">
            <strong>{naira(product.price)}</strong>
            <del>{naira(product.oldPrice)}</del>
            <span>-{product.discount}%</span>
          </div>
          <p>{product.description}</p>
          <p className="availability">
            <span /> {product.stock} units available
          </p>
          <div className="quantity">
            <label>Quantity</label>
            <div>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                −
              </button>
              <b>{quantity}</b>
              <button
                onClick={() =>
                  setQuantity(Math.min(product.stock, quantity + 1))
                }
              >
                +
              </button>
            </div>
          </div>
          <button
            className="btn btn-red modal-add"
            onClick={() => addToCart(product, quantity)}
          >
            Add {quantity} to cart <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Cart({ cart, updateQuantity, removeFromCart, navigate }) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const delivery = cart.length ? (subtotal >= 100000 ? 0 : 2500) : 0;
  return (
    <main className="page-view">
      <div className="page-intro">
        <p className="eyebrow">YOUR BAG</p>
        <h1>Shopping cart</h1>
        <p>Review your items before they make their way to you.</p>
      </div>
      {!cart.length ? (
        <div className="empty-state cart-empty">
          <span>♧</span>
          <h2>Your cart is waiting for something good.</h2>
          <p>Explore our picks and find something that fits your day.</p>
          <button className="btn btn-red" onClick={() => navigate("home")}>
            Continue shopping →
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-copy">
                  <span>{item.brand}</span>
                  <h3>{item.name}</h3>
                  <strong>{naira(item.price)}</strong>
                  <button
                    className="remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
                <div className="cart-quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                  <b>{item.quantity}</b>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
                <strong className="line-total">
                  {naira(item.price * item.quantity)}
                </strong>
              </div>
            ))}
          </div>
          <OrderSummary
            subtotal={subtotal}
            delivery={delivery}
            navigate={navigate}
          />
        </div>
      )}
    </main>
  );
}
function OrderSummary({ subtotal, delivery, navigate, checkout = false }) {
  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <div>
        <span>Subtotal</span>
        <strong>{naira(subtotal)}</strong>
      </div>
      <div>
        <span>Delivery</span>
        <strong>{delivery ? naira(delivery) : "Free"}</strong>
      </div>
      <hr />
      <div className="summary-total">
        <span>Total</span>
        <strong>{naira(subtotal + delivery)}</strong>
      </div>
      {!checkout && (
        <button
          className="btn btn-red full"
          onClick={() => navigate("checkout")}
        >
          Proceed to checkout →
        </button>
      )}
      <p className="secure-note">✓ Secure checkout · Easy returns</p>
    </aside>
  );
}

function Checkout({ cart, setCart, orders, setOrders, showToast, navigate }) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const delivery = subtotal >= 100000 ? 0 : 2500;
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    state: "",
    city: "",
    payment: "Cash on Delivery",
  });
  const [complete, setComplete] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    if (Object.values(form).some((value) => !value.trim()))
      return showToast("Please complete all required fields.", "error");
    const orderId = `ORD-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${String(orders.length + 1).padStart(3, "0")}`;
    const trackingId = `TRK-${Math.floor(100000 + Math.random() * 899999)}`;
    const order = {
      orderId,
      trackingId,
      status: 3,
      items: cart,
      total: subtotal + delivery,
      customer: form.name,
    };
    setOrders([...orders, order]);
    setCart([]);
    setComplete(order);
    showToast("Order placed successfully.");
  };
  if (complete)
    return (
      <main className="page-view success-page">
        <div className="success-icon">✓</div>
        <p className="eyebrow">ORDER CONFIRMED</p>
        <h1>Thank you, {complete.customer.split(" ")[0]}.</h1>
        <p>Your order is on its way to becoming a happy delivery.</p>
        <div className="order-codes">
          <div>
            <span>Order ID</span>
            <strong>{complete.orderId}</strong>
          </div>
          <div>
            <span>Tracking ID</span>
            <strong>{complete.trackingId}</strong>
          </div>
        </div>
        <button className="btn btn-red" onClick={() => navigate("track")}>
          Track your order →
        </button>
      </main>
    );
  return (
    <main className="page-view">
      <div className="page-intro">
        <p className="eyebrow">ALMOST THERE</p>
        <h1>Checkout</h1>
        <p>Tell us where to deliver your new finds.</p>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <h2>Delivery details</h2>
          <div className="form-grid">
            <Field
              label="Full name"
              value={form.name}
              setValue={(v) => setForm({ ...form, name: v })}
              placeholder="Your full name"
            />
            <Field
              label="Email address"
              type="email"
              value={form.email}
              setValue={(v) => setForm({ ...form, email: v })}
              placeholder="you@example.com"
            />
            <Field
              label="Phone number"
              value={form.phone}
              setValue={(v) => setForm({ ...form, phone: v })}
              placeholder="0800 000 0000"
            />
            <Field
              label="State"
              value={form.state}
              setValue={(v) => setForm({ ...form, state: v })}
              placeholder="Lagos"
            />
            <Field
              label="City"
              value={form.city}
              setValue={(v) => setForm({ ...form, city: v })}
              placeholder="Ikeja"
            />
            <Field
              label="Delivery address"
              value={form.address}
              setValue={(v) => setForm({ ...form, address: v })}
              placeholder="House number, street and landmark"
              wide
            />
          </div>
          <h2>Payment method</h2>
          <div className="payment-options">
            {["Cash on Delivery", "Card Payment", "Bank Transfer"].map(
              (payment) => (
                <label
                  key={payment}
                  className={form.payment === payment ? "selected" : ""}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={payment}
                    checked={form.payment === payment}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                  />
                  <span>{payment}</span>
                  <small>
                    {payment === "Cash on Delivery"
                      ? "Pay when your order arrives"
                      : "Simulation only"}
                  </small>
                </label>
              ),
            )}
          </div>
          <button className="btn btn-red full" type="submit">
            Place order securely →
          </button>
        </form>
        <OrderSummary subtotal={subtotal} delivery={delivery} checkout />
      </div>
    </main>
  );
}
function Field({ label, value, setValue, placeholder, type = "text", wide }) {
  return (
    <label className={wide ? "field wide" : "field"}>
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

function Auth({ mode, setUser, navigate, showToast }) {
  const signup = mode === "signup";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    remember: false,
  });
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError("Please enter a valid email.");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (signup && form.password !== form.confirm)
      return setError("Passwords do not match.");
    setUser({
      name: signup ? form.name : "Shopora shopper",
      email: form.email,
    });
    showToast(signup ? "Account created successfully." : "Welcome back.");
    navigate("home");
  };
  return (
    <main className="auth-page">
      <div className="auth-art">
        <span className="brand-mark">S</span>
        <h1>
          Good shopping
          <br />
          <em>starts here.</em>
        </h1>
        <p>Join a community of smart shoppers finding more of what matters.</p>
      </div>
      <form className="auth-form" noValidate onSubmit={submit}>
        <p className="eyebrow">{signup ? "JOIN SHOPORA" : "WELCOME BACK"}</p>
        <h2>{signup ? "Create your account" : "Sign in to Shopora"}</h2>
        <p className="muted">
          {signup
            ? "Your best finds are just a few clicks away."
            : "Pick up where you left off."}
        </p>
        {signup && (
          <Field
            label="Full name"
            value={form.name}
            setValue={(v) => setForm({ ...form, name: v })}
            placeholder="Your full name"
          />
        )}
        {signup && (
          <Field
            label="Phone number"
            value={form.phone}
            setValue={(v) => setForm({ ...form, phone: v })}
            placeholder="0800 000 0000"
          />
        )}
        <Field
          label="Email address"
          type="email"
          value={form.email}
          setValue={(v) => setForm({ ...form, email: v })}
          placeholder="you@example.com"
        />
        <Field
          label="Password"
          type="password"
          value={form.password}
          setValue={(v) => setForm({ ...form, password: v })}
          placeholder="At least 6 characters"
        />
        {signup && (
          <Field
            label="Confirm password"
            type="password"
            value={form.confirm}
            setValue={(v) => setForm({ ...form, confirm: v })}
            placeholder="Repeat your password"
          />
        )}
        {!signup && (
          <div className="auth-options">
            <label>
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) =>
                  setForm({ ...form, remember: e.target.checked })
                }
              />{" "}
              Remember me
            </label>
            <button
              type="button"
              onClick={() =>
                showToast(
                  "Password reset instructions are not available in this demo.",
                  "info",
                )
              }
            >
              Forgot password?
            </button>
          </div>
        )}
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-red full" type="submit">
          {signup ? "Create account" : "Login"} <span>→</span>
        </button>
        <p className="switch-auth">
          {signup ? "Already have an account?" : "New to Shopora?"}{" "}
          <button
            type="button"
            onClick={() => navigate(signup ? "login" : "signup")}
          >
            {signup ? "Sign in" : "Create an account"}
          </button>
        </p>
      </form>
    </main>
  );
}

function TrackOrder({ orders, showToast }) {
  const [trackingId, setTrackingId] = useState("");
  const [result, setResult] = useState(null);
  const track = (e) => {
    e.preventDefault();
    const found = orders.find(
      (order) =>
        order.trackingId.toLowerCase() === trackingId.trim().toLowerCase(),
    );
    if (!found) {
      setResult("invalid");
      showToast("Tracking ID not found.", "error");
    } else setResult(found);
  };
  const stages = [
    "Order Confirmed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];
  return (
    <main className="page-view tracking-page">
      <div className="page-intro">
        <p className="eyebrow">DELIVERY VISIBILITY</p>
        <h1>Track your order</h1>
        <p>
          Know exactly where your Shopora parcel is, from our door to yours.
        </p>
      </div>
      <form className="tracking-form" onSubmit={track}>
        <label htmlFor="tracking">Enter tracking ID</label>
        <div>
          <input
            id="tracking"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="e.g. TRK-839201"
            required
          />
          <button className="btn btn-red" type="submit">
            Track order
          </button>
        </div>
      </form>
      {result === "invalid" && (
        <div className="tracking-error">
          <strong>We couldn't find that order.</strong>
          <span>Tracking ID not found. Please check the ID and try again.</span>
          <button
            onClick={() => {
              setResult(null);
              setTrackingId("");
            }}
          >
            Try again
          </button>
        </div>
      )}
      {result && result !== "invalid" && (
        <div className="tracking-result">
          <div className="tracking-result-head">
            <div>
              <span>Tracking ID</span>
              <h2>{result.trackingId}</h2>
            </div>
            <span className="status-pill">In transit</span>
          </div>
          <div className="timeline">
            {stages.map((stage, index) => (
              <div
                className={`timeline-step ${index <= result.status ? "done" : ""} ${index === result.status ? "current" : ""}`}
                key={stage}
              >
                <span>{index <= result.status ? "✓" : ""}</span>
                <strong>{stage}</strong>
                {index < stages.length - 1 && <i />}
              </div>
            ))}
          </div>
        </div>
      )}
      {!orders.length && !result && (
        <div className="empty-state">
          <span>⌁</span>
          <h3>Your tracking updates will appear here.</h3>
          <p>Place an order and we'll keep you posted.</p>
        </div>
      )}
    </main>
  );
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-copy">
        <p className="eyebrow">A LITTLE ABOUT US</p>
        <h1>
          Shopping should feel
          <br />
          <em>like a win.</em>
        </h1>
        <p>
          Shopora is a proudly Nigerian marketplace built around the things that
          make everyday life better. We bring reliable products, fair prices and
          a more human delivery experience together in one joyful place.
        </p>
        <p>
          From your next essential to the little treat you didn't know you
          needed, we make it easy to discover and simple to trust.
        </p>
        <button
          className="text-button"
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Our story <span>→</span>
        </button>
      </div>
      <div className="stats-grid">
        <div>
          <strong>
            10K<span>+</span>
          </strong>
          <small>Happy customers</small>
        </div>
        <div>
          <strong>
            500<span>+</span>
          </strong>
          <small>Products curated</small>
        </div>
        <div>
          <strong>
            24<span>/7</span>
          </strong>
          <small>Customer support</small>
        </div>
        <div>
          <strong>
            99<span>%</span>
          </strong>
          <small>Customer satisfaction</small>
        </div>
      </div>
    </section>
  );
}
function Services() {
  const items = [
    ["↯", "Fast delivery", "Quick and reliable delivery, wherever you are."],
    [
      "▣",
      "Secure payments",
      "Safe and convenient ways to pay with confidence.",
    ],
    ["⌁", "Order tracking", "Stay in the loop from purchase to delivery."],
    ["↩", "Easy returns", "A simple return process when plans change."],
    ["◌", "Customer support", "Friendly help from real people, every day."],
    [
      "▦",
      "Wide selection",
      "Thousands of useful things across every category.",
    ],
  ];
  return (
    <section id="services" className="services-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WHY SHOPORA</p>
          <h1>Made for real life.</h1>
        </div>
        <p>
          Everything you need for a smoother shopping day, thoughtfully put
          together.
        </p>
      </div>
      <div className="services-grid">
        {items.map(([icon, title, text]) => (
          <article key={title}>
            <span>{icon}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function Contact({ showToast }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));
  const submit = (e) => {
    e.preventDefault();
    if (Object.values(form).some((value) => !value.trim()))
      return showToast("Please complete all required fields.", "error");
    setSent(true);
    showToast("Message sent successfully.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };
  return (
    <section id="contact" className="contact-section">
      <div className="contact-copy">
        <p className="eyebrow">SAY HELLO</p>
        <h1>
          We'd love to
          <br />
          <em>hear from you.</em>
        </h1>
        <p>
          Questions, feedback or just want to say hi? Our team is ready to help.
        </p>
        <div className="contact-details">
          <span>✉</span>
          <div>
            <small>Email us</small>
            <strong>hello@shopora.ng</strong>
          </div>
          <span>◉</span>
          <div>
            <small>Call us</small>
            <strong>+234 800 123 4567</strong>
          </div>
          <span>⌂</span>
          <div>
            <small>Find us</small>
            <strong>14 Adeola Odeku, Lagos</strong>
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-grid">
          <Field
            label="Your name"
            value={form.name}
            setValue={(v) => update("name", v)}
            placeholder="Jane Doe"
          />
          <Field
            label="Email address"
            type="email"
            value={form.email}
            setValue={(v) => update("email", v)}
            placeholder="you@example.com"
          />
          <Field
            label="Phone number"
            value={form.phone}
            setValue={(v) => update("phone", v)}
            placeholder="0800 000 0000"
          />
          <Field
            label="Subject"
            value={form.subject}
            setValue={(v) => update("subject", v)}
            placeholder="How can we help?"
          />
        </div>
        <label className="field">
          <span>Message</span>
          <textarea
            required
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Tell us what's on your mind..."
          ></textarea>
        </label>
        <button className="btn btn-red" type="submit">
          Send message <span>→</span>
        </button>
        {sent && (
          <p className="form-success">
            Thank you! Your message has been received.
          </p>
        )}
      </form>
    </section>
  );
}
function Footer({ navigate, goToSection, showToast }) {
  const comingSoon = (label) =>
    showToast(`${label} information is coming soon.`, "info");
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <button className="brand" onClick={() => goToSection("top")}>
            <span className="brand-mark">S</span>
            <span>
              shopora<span className="brand-dot">.</span>
            </span>
          </button>
          <p>
            Better finds. Better prices.
            <br />
            Better shopping days.
          </p>
        </div>
        <div>
          <h4>Company</h4>
          <button onClick={() => goToSection("about")}>About</button>
          <button onClick={() => goToSection("services")}>Services</button>
          <button onClick={() => comingSoon("Careers")}>Careers</button>
          <button onClick={() => goToSection("contact")}>Contact</button>
        </div>
        <div>
          <h4>Customer service</h4>
          <button onClick={() => comingSoon("Help center")}>Help center</button>
          <button onClick={() => comingSoon("Returns")}>Returns</button>
          <button onClick={() => comingSoon("Delivery information")}>
            Delivery information
          </button>
          <button onClick={() => navigate("track")}>Track order</button>
        </div>
        <div>
          <h4>Legal</h4>
          <button onClick={() => comingSoon("Privacy policy")}>
            Privacy policy
          </button>
          <button onClick={() => comingSoon("Terms and conditions")}>
            Terms & conditions
          </button>
          <div className="socials">
            <a href="#instagram" aria-label="Instagram">
              ig
            </a>
            <a href="#facebook" aria-label="Facebook">
              f
            </a>
            <a href="#x" aria-label="X">
              x
            </a>
            <a href="#tiktok" aria-label="TikTok">
              tk
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Shopora Nigeria. Built for better shopping.</span>
        <span>Made with care in Lagos.</span>
      </div>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
