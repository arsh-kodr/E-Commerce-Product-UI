import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../Context/CartContext";
import "../index.css";

const sizes = ["S", "M", "L", "XL"];
const colors = ["Red", "Blue", "Green"];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart({
      ...product,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    navigate("/cart");
  };

  if (!product) return <div className="text-center text-white animate-fadein">Loading...</div>;

  return (
  <div className="max-w-5xl mx-auto p-4 sm:p-8 bg-white text-gray-900 rounded-2xl shadow-lg flex flex-col md:flex-row gap-6 sm:gap-10 animate-fadein-card border border-gray-200 card-hover-animate overflow-x-hidden min-w-0">
      <div className="flex flex-col items-center md:w-1/2">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 sm:h-96 object-contain rounded-xl mb-4 sm:mb-6 shadow border border-gray-200 bg-white"
        />

        <div className="flex gap-2 sm:gap-4">
          {[product.image].map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`thumb-${i}`}
              className={`w-14 h-14 sm:w-20 sm:h-20 object-contain rounded-lg cursor-pointer border-2 transition-all duration-300 ${selectedImage === i ? "border-blue-600 shadow" : "border-transparent"}`}
              onClick={() => setSelectedImage(i)}
            />
          ))}
        </div>
      </div>

      <div className="md:w-1/2 flex flex-col">
        <h1 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-900 animate-fadein">
          {product.title}
        </h1>
        <p className="text-lg sm:text-2xl font-semibold text-blue-600 mb-3 sm:mb-4 animate-fadein">${product.price}</p>
        <p className="mb-6 sm:mb-8 text-gray-700 text-sm sm:text-base animate-fadein">{product.description}</p>

        <div className="mb-4 sm:mb-6 animate-fadein">
          <h3 className="mb-2 font-semibold text-gray-700">Select Size:</h3>
          <div className="flex gap-2 sm:gap-4">
            {sizes.map((size) => (
              <label key={size} className="cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={size}
                  checked={selectedSize === size}
                  onChange={() => setSelectedSize(size)}
                  className="mr-2 accent-blue-600"
                />
                <span className={`px-2 sm:px-3 py-1 rounded font-medium ${selectedSize === size ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} transition-all duration-300 input-animate`}>{size}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-4 sm:mb-6 animate-fadein">
          <h3 className="mb-2 font-semibold text-gray-700">Select Color:</h3>
          <div className="flex gap-2 sm:gap-4">
            {colors.map((color) => (
              <label key={color} className="cursor-pointer">
                <input
                  type="radio"
                  name="color"
                  value={color}
                  checked={selectedColor === color}
                  onChange={() => setSelectedColor(color)}
                  className="mr-2 accent-blue-600"
                />
                <span className={`px-2 sm:px-3 py-1 rounded font-medium ${selectedColor === color ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} transition-all duration-300 input-animate`}>{color}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6 sm:mb-8 flex items-center gap-4 sm:gap-6 animate-fadein">
          <h3 className="font-semibold text-gray-700">Quantity:</h3>
          <button
            onClick={decrementQuantity}
            className="px-3 sm:px-4 py-2 bg-blue-600 rounded font-bold text-white hover:bg-blue-700 active:scale-98 transition-all duration-200 shadow btn-animate"
          >
            -
          </button>
          <span className="text-lg sm:text-xl font-bold text-blue-600">{quantity}</span>
          <button
            onClick={incrementQuantity}
            className="px-3 sm:px-4 py-2 bg-blue-600 rounded font-bold text-white hover:bg-blue-700 active:scale-98 transition-all duration-200 shadow btn-animate"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          className="py-2 sm:py-3 bg-blue-600 rounded font-bold text-white text-base sm:text-lg shadow hover:bg-blue-700 transition-all duration-200 active:scale-98 animate-fadein btn-animate"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
