import Productlist from "./components/productlist";
import Carousel from "./components/Carousel";

export default async function Home() {
  try {
    const res = await fetch("https://dummyjson.com/products", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();
    const products = data.products;

    return (
      <div>
        <Carousel />

        {/* ✅ Only 4 products */}
        <Productlist products={products} limit={4} />
      </div>
    );

  } catch (error) {
    // Optional: Error UI
    return <p>Error: {error.message}</p>;
  }
}
