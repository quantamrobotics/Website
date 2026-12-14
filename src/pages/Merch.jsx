import "../styles/Merch.css";
import Footer from "../components/Contact_Footer";

const products = [
  {
    id: 1,
    name: "Black QuBotics Hoodie",
    image: "/Black Hoodie.png",
    price: 2600,
  },
  { id: 2, name: "Black QuBotics Cap", image: "/Black Cap.png", price: 800 },
  {
    id: 3,
    name: "Black QuBotics T-Shirt",
    image: "/Black T-Shirt.png",
    price: 1200,
  },
  { id: 4, name: "White QuBotics Cap", image: "/White Cap.png", price: 800 },
  {
    id: 5,
    name: "White QuBotics Hoodie",
    image: "/White Hoodie.png",
    price: 2600,
  },
  {
    id: 6,
    name: "White QuBotics T-Shirt",
    image: "/White T-Shirt.png",
    price: 1200,
  },
];

// Exchange rate: Ksh per 1 USD, 1 USD = 129 Ksh
const EXCHANGE_RATE = 129;

export default function Merch() {
  return (
    <>
      <section className="merch">
        <div className="merch-inner">
          <header className="merch-header">
            <span className="badge">MERCH</span>
            <h2>Official QuBotics Merchandise</h2>
            <p>Engineered for comfort and style.</p>
          </header>

          <div className="products">
            {products.map((p) => (
              <article key={p.id} className="product-card">
                <div className="product-media">
                  <div className="glow-orb" aria-hidden="true" />
                  <img src={p.image} alt={p.name} />
                </div>

                <div className="product-body">
                  <h3>{p.name}</h3>
                  <div className="price">{`USD $${(p.price / EXCHANGE_RATE).toFixed(2)}`}</div>
                  <div className="actions">
                    <button className="btn-primary">Buy Now</button>
                    <button className="btn-secondary">Details</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
