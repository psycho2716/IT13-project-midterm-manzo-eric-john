import { FaPesoSign, FaPlus } from "react-icons/fa6";
import ProductImage from "./product-image";

interface Product {
    image_url: string;
    product_name: string;
    product_description: string;
    product_price: number;
    brand_name: string;
}

const ProductCard = ({ product }: { product: Product }) => {
    return (
        <div className="w-full max-w-sm bg-white rounded-lg shadow-md border border-slate-200 p-4 space-y-4">
            {/* Product Image */}
            <ProductImage image_url={product.image_url} product_name={product.product_name} />
            {/* Card Title */}
            <div className="w-full flex items-start justify-between p-2 border-b border-slate-100">
                <div className="w-full">
                    <h3 className="text-lg font-bold">{product.product_name}</h3>
                    <p className="text-sm text-slate-500">{product.product_description}</p>
                    <p className="text-sm font-bold text-slate-700">{product.brand_name}</p>
                </div>
                <button className="bg-slate-900 text-white rounded-full p-2">
                    <FaPlus />
                </button>
            </div>
            {/* Card Body */}
            <div className="w-full p-2">
                <p className="text-lg text-slate-800 font-bold flex items-center">
                    <FaPesoSign />
                    {product.product_price}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;
