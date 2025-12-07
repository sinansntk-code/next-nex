import Productlist from "../components/productlist";

async function getProducts() {
  const res = await fetch("https://dummyjson.com/products");
  return res.json();  // returns { products: [...] }
}

export const metadata = {
  title: "STYLE HUB PRODUCTS",
  description: "This is the description of the page",
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Products</h2>

      {/* ✅ Show all products correctly */}
      <Productlist products={products.products} />
    </div>
  );
}
