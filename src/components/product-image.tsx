const ProductImage = ({ image_url, product_name }: { image_url: string; product_name: string }) => {
    return (
        <div className="w-full h-72 overflow-hidden rounded-lg">
            <img src={image_url} alt={product_name} className="relative bottom-6" />
        </div>
    );
};

export default ProductImage;
