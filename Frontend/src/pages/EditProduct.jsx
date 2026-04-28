import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

const EditProduct = () => {
  const { id } = useParams();
  const { updateProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: "", price: "" });

  useEffect(() => {
    axios.get(`http://localhost:8000/products/${id}`)
      .then(res => setForm(res.data))
      .catch(err => console.error("Error fetching product:", err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProduct(id, form);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md border border-gray-100 w-full max-w-md"
      >
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-extrabold text-gray-900">Edit Product</h2>
          <p className="text-sm text-gray-500 mt-1">Update the details for ID: {id}</p>
        </div>

        <div className="space-y-5">
          {/* Title Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Wireless Headphones"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Price Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
            <input
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="0.00"
              type="number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2.5 rounded-lg font-semibold hover:bg-green-700 active:scale-[0.98] transition-all shadow-sm"
            >
              Save Changes
            </button>
            
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full bg-white text-gray-600 py-2.5 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
