import React from "react";
import { useDispatch, useSelector } from "react-redux";


function Card({ removeFromCart, addToCart, data, cart, search, setSearch }) {

  // Get counter value from Redux store


  // Used to dispatch Redux actions


  return (
    <div className="px-80 pt-10">

      {/* App heading */}
      <h1 className="text-4xl font-bold mb-6">
        Food Delivery App
      </h1>

      {/* Search food */}
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded-lg mb-8 w-full"
      />

      {/* Food List */}
      <div className="grid grid-cols-3 gap-6">

        {data.map((food) => (
          <div
            key={food.id}
            className="border rounded-xl p-4 shadow"
          >
            {/* Food image */}
            <img
              src={food.image}
              alt={food.name}
              className="w-full h-48 object-cover rounded-lg"
            />

            {/* Food name */}
            <h2 className="text-xl font-bold mt-3">
              {food.name}
            </h2>

            {/* Food cuisine */}
            <p className="text-gray-600">
              {food.cuisine}
            </p>

            {/* Add food to cart */}
            <button
              onClick={() => addToCart(food)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg mt-4"
            >
              Add to Cart
            </button>
          </div>
        ))}

      </div>

      {/* Cart */}
      <div className="mt-10">

        <h2 className="text-3xl font-bold mb-4">
          Cart ({cart.length})
        </h2>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b p-3"
          >
            {/* Cart item name */}
            <span>{item.name}</span>

            {/* Remove item from cart */}
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Card;