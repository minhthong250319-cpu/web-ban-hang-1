export default function AdminButton({ children, color = "blue", ...rest }) {
  const colorMap = {
    blue: "bg-blue-600 hover:bg-blue-700",
    red: "bg-red-600 hover:bg-red-700",
    green: "bg-green-600 hover:bg-green-700",
  };
  return (
    <button
      className={`text-white px-3 py-1 rounded ${colorMap[color]} transition`}
      {...rest}
    >
      {children}
    </button>
  );
}