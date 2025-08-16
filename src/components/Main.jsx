import React, { useEffect, useState } from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-3 w-[220px]">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-40 object-contain rounded-lg"
      />

      {/* Promo tags */}
      <div className="flex gap-2 mt-2">
        <span className="bg-pink-200 text-pink-700 text-xs px-2 py-0.5 rounded-full">
          Arzon narx
        </span>
        <span className="bg-green-200 text-green-700 text-xs px-2 py-0.5 rounded-full">
          Super narx
        </span>
      </div>

      {/* Price */}
      <div className="mt-2">
        <p className="text-purple-700 font-bold text-lg">{product.price} so'm</p>
        <p className="text-gray-400 text-sm line-through">
          {Math.floor(product.price * 1.2)} so'm
        </p>
        <p className="bg-yellow-200 text-gray-900 text-xs inline-block px-2 py-0.5 rounded mt-1">
          {(product.price / 12).toFixed(0)} so'm/oyiga
        </p>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mt-2 line-clamp-2">{product.title}</p>

      {/* Rating */}
      <div className="flex items-center text-sm mt-1 text-yellow-500">
        ⭐ {product.rating?.rate}{" "}
        <span className="text-gray-500 ml-1">
          ({product.rating?.count} sharh)
        </span>
      </div>

      {/* Button */}
      <button className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
        Savatga
      </button>
    </div>
  );
};

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Test uchun Fake Store API, keyin Uzum API ga almashtirasiz
    fetch("https://fakestoreapi.com/products?limit=20")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
