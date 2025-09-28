import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {fetchProductById} from "../API/products";
import { Loader } from "../components/Loader";


export const ProductDetails = () => {
  const { id } = useParams();
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(Number(id)),
  });

  if (isLoading) return <Loader />;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <img src={product.thumbnail} alt={product.title} className="w-full h-96 object-cover rounded" />
      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="text-gray-600 mt-2">${product.price}</p>
      <p className="mt-2">{product.description}</p>
      <p className="mt-2">Rating: {product.rating}</p>
      <p className="mt-2">Stock: {product.stock}</p>
      <p className="mt-2">Brand: {product.brand}</p>
      <p className="mt-2">Category: {product.category}</p>
    </div>
  );
};
