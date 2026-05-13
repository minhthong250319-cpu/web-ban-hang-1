export default function ProductDetail({ product }) {
  if (!product) return <p>Sản phẩm không tồn tại</p>;
  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", maxWidth: "400px" }}>
      {/* <img src={`/${product.image}`} alt={product.name} width={200} /> */}
      <h2>{product.name}</h2>
      <p>Giá: {product.price.toLocaleString()}₫</p>
      <p>Category: {product.category}</p>
    </div>
  );
}