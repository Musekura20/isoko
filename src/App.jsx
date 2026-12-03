import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight,
  ArrowUpRight,
  Headset,
  Leaf,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  UsersRound,
} from "lucide-react";

import { useProducts } from "./features/products/useProducts";
import { addToCart } from "./features/cart/cartSlice";
import { selectCartItemCount } from "./features/cart/cartSelectors";

import { openCart } from "./features/cart/uiSlice";
import CartDrawer from "./features/cart/CartDrawer";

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

const categories = ["All", "Fruits", "Vegetables", "Pantry"];

const fruitKeywords = [
  "apple",
  "banana",
  "orange",
  "mango",
  "grape",
  "watermelon",
  "lemon",
  "strawberry",
  "avocado",
  "pineapple",
  "pear",
  "peach",
  "kiwi",
];

const vegetableKeywords = [
  "tomato",
  "spinach",
  "carrot",
  "potato",
  "onion",
  "cabbage",
  "broccoli",
  "cucumber",
  "pepper",
  "lettuce",
  "garlic",
  "eggplant",
  "zucchini",
];

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

function getProductGroup(product) {
  const searchableText = [product.title, ...(product.tags || [])]
    .join(" ")
    .toLowerCase();

  if (fruitKeywords.some((keyword) => searchableText.includes(keyword))) {
    return "Fruits";
  }

  if (vegetableKeywords.some((keyword) => searchableText.includes(keyword))) {
    return "Vegetables";
  }

  return "Pantry";
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartItemCount);

  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts();

  const filteredProducts = products.filter((product) => {
    if (activeCategory === "All") {
      return true;
    }

    return getProductGroup(product) === activeCategory;
  });

  function handleAddToCart(product) {
    dispatch(addToCart(product));
    dispatch(openCart());
  }

  return (
    <div className="site-wrapper">
      <div className="announcement-bar">
        <p>Fresh choices, fair prices. Welcome to your local market!</p>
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
            <a className="nav-active" href="#home">
              Home
            </a>
            <a href="#products">Shop</a>
            <a href="#why-isoko">Why Isoko</a>
            <a href="#footer">Contact</a>
          </nav>

          <button
            className="cart-button"
            type="button"
            onClick={() => dispatch(openCart())}
          >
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
              Discover fresh local produce and everyday essentials. Everything
              you love, all in one convenient market.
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
              <p>Everyday favourites, carefully selected for you.</p>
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

          {isLoading && (
            <div className="product-state" role="status">
              <p>Loading fresh products...</p>
            </div>
          )}

          {isError && (
            <div className="product-state product-error" role="alert">
              <h3>We couldn't load the products.</h3>
              <p>
                {error?.message || "Something went wrong. Please try again."}
              </p>
              <button
                className="retry-button"
                type="button"
                onClick={() => refetch()}
              >
                Try again
              </button>
            </div>
          )}

          {!isLoading && !isError && filteredProducts.length === 0 && (
            <div className="product-state">
              <p>No products found in this category.</p>
            </div>
          )}

          {!isLoading && !isError && filteredProducts.length > 0 && (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const image = product.thumbnail || product.images?.[0];

                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      {product.discountPercentage > 0 && (
                        <span className="product-badge">
                          {Math.round(product.discountPercentage)}% OFF
                        </span>
                      )}

                      <img src={image} alt={product.title} loading="lazy" />
                    </div>

                    <div className="product-details">
                      <span className="product-category">
                        {getProductGroup(product)}
                      </span>

                      <h3>{product.title}</h3>

                      <div className="product-bottom">
                        <div>
                          <strong>{formatPrice(product.price)}</strong>
                          <small>Per item</small>
                        </div>

                        <button
                          className="add-button"
                          type="button"
                          aria-label={`Add ${product.title} to cart`}
                          onClick={() => handleAddToCart(product)}
                        >
                          <Plus size={19} strokeWidth={2.2} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="market-banner">
          <div>
            <span className="section-eyebrow">YOUR MARKET, YOUR WAY</span>
            <h2>Good things are closer than you think.</h2>
            <p>
              Explore everyday essentials and discover the joy of shopping
              local.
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

            <p>Your favourite local products, all in one market.</p>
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
      <CartDrawer />
    </div>
  );
}

export default App;
