import "./App.css";
import { products } from "../constants/products";
import ProductCard from "./components/product-card";

function App() {
    return (
        <div className="w-full min-h-screen flex justify-center items-center gap-4">
            {products.map((product) => (
                <ProductCard key={product.product_name} product={product} />
            ))}
        </div>
    );
}

export default App;
