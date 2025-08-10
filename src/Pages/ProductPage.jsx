import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import "../index.css";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const { cartItems, addToCart } = useContext(CartContext);
  const [notification, setNotification] = useState("");

  const getProduct = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProducts(res.data);
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
  <div className="min-h-screen bg-white text-gray-900 px-2 py-6 sm:px-4 sm:py-10 overflow-x-hidden min-w-0 w-full">
      {/* Animated background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute bg-purple-700 opacity-20 rounded-full blur-3xl animate-pulse-slow" style={{width:'400px',height:'400px',top:'-100px',left:'-100px'}}></div>
        <div className="absolute bg-pink-500 opacity-20 rounded-full blur-3xl animate-pulse-slow" style={{width:'300px',height:'300px',bottom:'-80px',right:'-80px'}}></div>
      </div>
      <section className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-10 text-center text-gray-900 animate-fadein">
          Our Premium Products
        </h1>

        {notification && (
          <div className="fixed left-1/2 transform -translate-x-1/2 top-20 bg-gradient-to-r from-green-400 via-green-500 to-green-600 text-white px-8 py-4 rounded-2xl shadow-2xl z-[60] text-lg font-bold animate-fadein transition-all duration-500 border-2 border-white/30 backdrop-blur-lg">
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-white animate-bounce">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
              </svg>
              {notification}
            </span>
          </div>
        )}

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-10">
          {products.map((product, idx) => {
            const inCart = cartItems.some((item) => item.id === product.id);
            return (
              <div
                key={product.id}
                className={`group relative bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 hover:border-blue-500 shadow-md transition-all duration-300 hover:shadow-lg flex flex-col overflow-hidden animate-fadein-card card-hover-animate`}
                style={{animationDelay: `${idx * 80}ms`}}
              >
                <Link
                  to={`/product/${product.id}`}
                  className="overflow-hidden rounded-2xl mb-5 block"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-48 sm:h-56 object-contain transform transition-transform duration-300 group-hover:scale-105 drop-shadow-sm bg-white"
                  />
                </Link>

                <div className="flex flex-col flex-1">
                  <Link
                    to={`/product/${product.id}`}
                    className="font-semibold text-base sm:text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300 block hover:underline"
                  >
                    {product.title}
                  </Link>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-base sm:text-xl font-bold text-blue-600">${product.price}</span>
                    {product.rating?.rate && (
                      <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded font-semibold ml-2 animate-fadein">★ {product.rating.rate}</span>
                    )}
                  </div>

                  <p className="text-gray-700 text-xs sm:text-sm line-clamp-3 mb-4 flex-grow">
                    {product.description}
                  </p>

                  <button
                    className={`w-full py-2 px-3 sm:px-4 mt-auto rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-all duration-200 active:scale-98 btn-animate ${inCart ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={inCart}
                    onClick={() => {
                      addToCart(product);
                      setNotification(`${product.title} added to cart!`);
                      setTimeout(() => setNotification(""), 1500);
                    }}
                  >
                    {inCart ? "Already in Cart" : "Add to Cart"}
                  </button>
                </div>

                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500 transition-all duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default ProductPage;
