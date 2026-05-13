export default function Empty({ message = "Không có dữ liệu" }) {
  return (
    <div className="text-center py-10 text-gray-400">
      <p>{message}</p>
    </div>
  );
}