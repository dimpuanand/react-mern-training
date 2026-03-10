const Product = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5 space-y-2">
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>

        <p className="text-lg font-bold text-indigo-600">
          ${product.price}
        </p>
      </div>
    </div>
  );
};

export default Product;