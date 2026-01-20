import Navbar from "./components/Navbar";
import Product from "./components/Product";
import Banner from "./components/Banner";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      title: "Wireless Mouse",
      price: 90.99,
      image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._SL1500_.jpg",
    },
    {
      id: 2,
      title: "Bluetooth Headphones",
      price: 149.99,
      image: "https://m.media-amazon.com/images/I/71zfpkr4bYL._SL1500_.jpg",
    },
    {
      id: 3,
      title: "Laptop Stand",
      price: 799.99,
      image: "https://m.media-amazon.com/images/I/51B4emQb6yL._AC_UY327_FMwebp_QL65_.jpg",
    },
    {
      id: 4,
      title: "USB-C Hub",
      price: 129.99,
      image: "https://m.media-amazon.com/images/I/71MhtZF5NWL._AC_UY327_FMwebp_QL65_.jpg",
    },
  ];

  return (
  <div>
    <Navbar />
    <Banner />

    <div className="page-container">
      <div className="products-grid">
        {products.map((product) => (
          <Product
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>

    <BackToTop />
    <Footer />
  </div>
);

}

export default App;
