import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import "../index.css";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="p-6 text-center animate-fadein">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500">Add some products to see them here!</p>
      </div>
    );
  }

  return (
  <div className="p-2 sm:p-6 max-w-4xl mx-auto w-full overflow-x-hidden min-h-screen flex flex-col min-w-0">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 animate-fadein">
        Shopping Cart
      </h2>

  <div className="space-y-4 sm:space-y-7 w-full flex-1 min-w-0">
        {cartItems.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between bg-white rounded-xl shadow border border-gray-200 p-3 sm:p-5 animate-fadein-card card-hover-animate w-full min-w-0"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            {/* Product image + info */}
            <div className="flex items-center space-x-3 sm:space-x-5 w-full sm:w-auto min-w-0">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-lg shadow border border-gray-200 bg-white flex-shrink-0"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-700 font-semibold">₹{item.price}</p>
                {item.size && (
                  <p className="text-xs text-gray-500">
                    Size: <span className="font-bold text-gray-700">{item.size}</span>
                  </p>
                )}
                {item.color && (
                  <p className="text-xs text-gray-500">
                    Color: <span className="font-bold text-gray-700">{item.color}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Quantity + Remove */}
            <div className="flex flex-col sm:flex-row items-center justify-between w-full sm:w-auto mt-4 sm:mt-0 min-w-0">
              <div className="flex items-center space-x-4">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={e => updateQuantity(item.id, Number(e.target.value))}
                  className="w-16 p-2 border border-gray-300 rounded bg-white text-gray-900 text-center font-bold input-animate"
                />
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:underline font-semibold px-2 py-1 rounded transition hover:bg-red-500/10"
                >
                  Remove
                </button>
              </div>
              <div className="font-bold text-lg text-gray-900 mt-2 sm:mt-0">
                ₹{(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-8 flex justify-between items-center border-t border-gray-200 pt-6 animate-fadein">
        <h3 className="text-xl font-bold text-gray-700">Total:</h3>
        <span className="text-xl font-bold text-gray-900">₹{totalPrice.toFixed(2)}</span>
      </div>

      {/* Checkout Button */}
      <div className="mt-8 flex justify-between items-center animate-fadein">
        <button
          className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition-all duration-200 btn-animate"
          onClick={() => window.location.href = '/'}
        >
          Continue Shopping
        </button>
        <button className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition-all duration-200 btn-animate">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
export default Cart;