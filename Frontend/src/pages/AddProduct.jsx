import React, { useState, useContext } from "react"; // 1. Added useContext
import { useNavigate } from "react-router-dom"; // 2. Added for navigation
import { ProductContext } from "../context/ProductContext"; // 3. Import your context

const AddProduct = () => { // Removed { onAdd } from props
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  
  // 4. Initialize hooks
  const navigate = useNavigate();
  const { setProducts } = useContext(ProductContext); 

  const handleSubmit = () => {
    if (!name || !price) return;

    fetch("http://localhost:8000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price) }),
    })
      .then((res) => res.json())
      .then((data) => {
        // 5. Update the global context state directly instead of calling onAdd
        if (setProducts) {
          setProducts((prev) => [...prev, data]);
        }
        
        setName("");
        setPrice("");
        navigate("/"); // Now this will work!
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="flex flex-col gap-4 p-6 bg-white border border-gray-200 rounded-lg shadow-sm max-w-sm mx-auto mt-10">
      <h2 className="text-xl font-bold text-gray-800">Add New Product</h2>
      
      <div className="space-y-3">
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product Name"
        />
        
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          type="number"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-all active:scale-95"
      >
        Add Product
      </button>
    </div>
  );
};

export default AddProduct;
