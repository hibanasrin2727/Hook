import React, { useEffect, useState } from "react";
import Card from "./components/Card.jsx";

function FoodDelivery() {
  // Store food items from API
  const [foods, setFoods] = useState([]);

  // Store search input
  const [search, setSearch] = useState("");

  // Store selected food items in cart
  const [cart, setCart] = useState([]);

  // Track API loading state
  const [loading, setLoading] = useState(true);

  // Fetch food items when component loads
  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data.recipes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Add food item to cart
  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  // Remove food item from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Filter foods based on search text
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  // Display loading message while fetching data
  if (loading) {
    return <h1>Loading foods...</h1>;
  }

  // Send data and functions to Card component
  return (
    <Card
      removeFromCart={removeFromCart}
      addToCart={addToCart}
      data={filteredFoods}
      cart={cart}
      search={search}
      setSearch={setSearch}
    />
  );
}

export default FoodDelivery;