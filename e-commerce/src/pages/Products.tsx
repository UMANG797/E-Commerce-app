import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../API/products";
import { ProductCard } from "../components/ProductCard";
import { Loader } from "../components/Loader";
import type { Product } from "../types";
export const Products = () => {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const limit = 8;
  const skip = page * limit;

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["products", page, search, sort],
    queryFn: () => fetchProducts(limit, skip, search, sort),
    keepPreviousData: true
  });

  

//   const totalPages = data ? Math.ceil(data.total / limit) : 0;

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="border p-2 rounded flex-1"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
            refetch();
          }}
        />
        <select
          className="border p-2 rounded"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            refetch();
          }}
        >
          <option value="">Sort By</option>
          <option value="price-asc">Price Low to High</option>
          <option value="price-desc">Price High to Low</option>
          <option value="rating-desc">Rating High to Low</option>
        </select>
      </div>

      {isLoading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {data?.products?.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="flex justify-center gap-2 mt-4">
        <button
          className="px-4 py-2 border rounded disabled:opacity-50"
          disabled={page === 0}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Previous
        </button>
        {/* <span className="px-4 py-2">{page + 1} / {totalPages}</span>
        <button
          className="px-4 py-2 border rounded disabled:opacity-50"
          disabled={page + 1 >= totalPages}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button> */}
      </div>
    </div>
  );
};
