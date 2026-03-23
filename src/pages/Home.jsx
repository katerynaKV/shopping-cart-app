import { useEffect, useState } from "react";
import { Circles } from "react-loader-spinner";
import ProductTile from "../components/product-tile/ProductTile";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchListOfProducts() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) throw new Error("Failed to fetch product data");

      const data = await response.json();

      setProducts(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchListOfProducts();
  }, []);

  return (
    <div>
      {loading ? (
        <div className="min-h-screen w-full flex justify-center items-center">
          <Circles
            height={"120"}
            width={"120"}
            color="rgb(127,29,29)"
            visible={true}
          />
        </div>
      ) : error ? (
        <div className="text-center w-full">Error: {error.message}</div>
      ) : (
        <div className="min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto p-3">
          {products.map((productItem) => (
            <ProductTile key={productItem.id} product={productItem} />
          ))}
        </div>
      )}
    </div>
  );
}
