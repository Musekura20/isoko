
import { useState } from "react";
import {
  Apple,
  ArrowRight,
  ArrowUpRight,
  Banana,
  Bean,
  Carrot,
  Headset,
  Leaf,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  UsersRound,
  Wheat,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    category: "Fresh vegetables",
    price: 1300,
    unit: "per basket",
    Icon: Carrot,
    color: "tomato",
    badge: "Popular",
  },
  {
    id: 2,
    name: "Sweet Bananas",
    category: "Fresh fruits",
    price: 1500,
    unit: "per bunch",
    Icon: Banana,
    color: "banana",
    badge: "Fresh pick",
  },
  {
    id: 3,
    name: "Green Spinach",
    category: "Leafy greens",
    price: 800,
    unit: "per bundle",
    Icon: Leaf,
    color: "spinach",
    badge: "",
  },
  {
    id: 4,
    name: "Red Beans",
    category: "Grains & beans",
    price: 2000,
    unit: "per kilogram",
    Icon: Bean,
    color: "beans",
    badge: "Best value",
  },
];

const features = [
  {
    Icon: Truck,
    title: "Fast delivery",
    description: "Your order, at your door",
  },
  {
    Icon: ShieldCheck,
    title: "Secure payments",
    description: "Shop with confidence",
  },
  {
    Icon: Leaf,
    title: "Fresh products",
    description: "Quality you can trust",
  },
  {
    Icon: Headset,
    title: "Friendly support",
    description: "We're here to help",
  },
];

function formatPrice(price) {
  return `RWF ${price.toLocaleString("en-US")}`;
}

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Fruits", "Vegetables", "Grains & beans"];

  const filteredProducts = products.filter((product) => {
    if (activeCategory === "All") return true;

    if (activeCategory === "Fruits") {
      return product.category === "Fresh fruits";
    }

    if (activeCategory === "Vegetables") {
      return (
        product.category === "Fresh vegetables" ||
        product.category === "Leafy greens"
      );
    }

    return product.category === "Grains & beans";
  });

  return (
    <div className="site-wrapper">
      <div className="announcement-bar">
        <p>
          Fresh choices, fair prices. Welcome to your local market!
        </p>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Isoko home">
            <Leaf className="brand-icon" size={27} strokeWidth={2.2} />
            <span>
              Isoko<span className="brand-dot">.</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            <a className="nav-active" href="#home">Home</a>
            <a href="#products">Shop</a>
            <a href="#why-isoko">Why Isoko</a>
            <a href="#footer">Contact</a>
          </nav>

          <button className="cart-button" type="button">
            <ShoppingBag size={17} strokeWidth={1.9} />
            <span>My Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="welcome-label">
              <Sparkles size={14} />
              YOUR NEIGHBOURHOOD MARKET
            </div>

            <h1>
              Good food.
              <br />
              <span>Good mood.</span>
              <br />
              Delivered.
            </h1>

            <p className="hero-description">
              Discover fresh local produce and everyday essentials.
              Everything you love, all in one convenient market.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#products">
                Explore products
                <ArrowRight size={17} />
              </a>

              <a className="text-button" href="#why-isoko">
                Discover Isoko
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <UsersRound size={23} />
              </div>
              <div>
                <strong>Made for your everyday</strong>
                <p>Your local market, made easier.</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85"
                alt="Fresh fruits and vegetables displayed at a market"
              />
            </div>

            <div className="hero-image-caption">
              <span className="caption-icon">
                <Leaf size={21} />
              </span>
              <div>
                <strong>Freshness you can see</strong>
                <p>Picked with care, delivered with love.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits-section" id="why-isoko">
          {features.map((feature) => {
            const Icon = feature.Icon;

            return (
              <div className="benefit-item" key={feature.title}>
                <span className="benefit-icon">
                  <Icon size={21} strokeWidth={1.8} />
                </span>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            );
          })}
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">
                A LITTLE SOMETHING FOR YOU
              </span>
              <h2>
                Fresh from the market<span>.</span>
              </h2>
              <p>
                Everyday favourites, carefully selected for you.
              </p>
            </div>

            <a className="view-all-link" href="#products">
              View all products
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-button category-active"
                    : "category-button"
                }
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => {
              const Icon = product.Icon;

              return (
                <article className="product-card" key={product.id}>
                  <div className={`product-image ${product.color}`}>
                    {product.badge && (
                      <span className="product-badge">
                        {product.badge}
                      </span>
                    )}

                    <Icon
                      className="product-icon"
                      size={76}
                      strokeWidth={1.3}
                    />
                  </div>

                  <div className="product-details">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="product-bottom">
                      <div>
                        <strong>{formatPrice(product.price)}</strong>
                        <small>{product.unit}</small>
                      </div>

                      <button
                        className="add-button"
                        type="button"
                        aria-label={`Add ${product.name} to cart`}
                        onClick={() =>
                          setCartCount((count) => count + 1)
                        }
                      >
                        <Plus size={19} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="market-banner">
          <div>
            <span className="section-eyebrow">
              YOUR MARKET, YOUR WAY
            </span>
            <h2>Good things are closer than you think.</h2>
            <p>
              Explore everyday essentials and discover the joy of
              shopping local.
            </p>
          </div>

          <a href="#products" className="banner-button">
            Start shopping
            <ArrowRight size={17} />
          </a>

          <Leaf className="banner-decoration" />
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand footer-logo" href="#home">
              <Leaf className="brand-icon" size={27} />
              <span>
                Isoko<span className="brand-dot">.</span>
              </span>
            </a>

            <p>
              Your favourite local products, all in one market.
            </p>
          </div>

          <div className="footer-message">
            <strong>Rooted in community. Made for you.</strong>
            <p>Bringing your everyday market closer.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Isoko. All rights reserved.</span>
          <span>Made with care in Rwanda.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
