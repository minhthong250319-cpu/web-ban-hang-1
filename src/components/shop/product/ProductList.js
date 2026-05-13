import ProductCard from "./ProductCard";

export default function ProductList({ products = [] }) {
  return (
    <div className="flex gap-5 flex-wrap">
  {products.map((p) => (
    <ProductCard key={p.product_id} product={p} />
  ))}
</div>
  );
}