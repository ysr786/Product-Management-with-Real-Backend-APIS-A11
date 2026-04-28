import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext.jsx";

const ProductDetails = () => {
  const { products } = useContext(ProductContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <button 
          onClick={() => navigate("/")}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate("/")}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <span className="mr-2">←</span> Back to Catalog
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
          
          {/* Image Section */}
          <div className="md:w-1/2 bg-gray-200">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full min-h-[300px] object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Content Section */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
                  {product.title}
                </h1>
                <span className="bg-gray-100 text-gray-500 text-xs font-mono px-2 py-1 rounded">
                  #{product.id}
                </span>
              </div>

              <p className="text-gray-500 mt-6 text-lg leading-relaxed">
                {product.description || "No description available for this premium item."}
              </p>
            </div>

            <div className="mt-10">
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-black text-green-600">
                  ${product.price}
                </span>
                <span className="text-gray-400 line-through text-sm">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
              </div>

              <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 active:scale-[0.97] transition-all shadow-lg">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
