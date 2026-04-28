import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { deleteProduct } = useProducts();

  return (
    <div className="border p-3">
      <img src={product.thumbnail} className="h-40 mx-auto" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>

      <button onClick={() => navigate(`/product/${product.id}`)}>View</button>
      <button onClick={() => navigate(`/edit/${product.id}`)}>Edit</button>
      <button onClick={() => deleteProduct(product.id)}>Delete</button>
    </div>
  );
}

export default ProductCard;