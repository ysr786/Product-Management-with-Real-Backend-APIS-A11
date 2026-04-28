import { Routes, Route } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext"; // Import your Provider
import Home from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetails from "./pages/ProductDetails";
import Navbar from "./components/Navbar";

function App() {
  // We remove the local 'products' state and 'useEffect' 
  // because the ProductProvider now manages the data fetching.

  return (
    <ProductProvider> 
      <Navbar />
      <div className="container mx-auto"> {/* Added a simple wrapper for spacing */}
        <Routes>
          {/* Note: In Home, you no longer need to pass 'products' as a prop */}
          {/* because Home should now use: const { products } = useProducts(); */}
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddProduct />} />
          <Route path="/edit/:id" element={<EditProduct />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </div>
    </ProductProvider>
  );
}

export default App;
