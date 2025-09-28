import type { Product } from "../types/index";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => (
  <div className="border p-4 rounded shadow hover:shadow-lg transition">
    <img src={product.thumbnail} alt={product.title} className="w-full h-48 object-cover rounded" />
    <h2 className="mt-2 font-bold text-lg">{product.title}</h2>
    <p className="text-gray-600">${product.price}</p>
    <Link
      to={`/products/${product.id}`}
      className="mt-2 inline-block text-white bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
    >
      View Details
    </Link>
  </div>
);
