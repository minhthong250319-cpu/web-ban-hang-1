export default function Button({ children, className = "", ...rest }) {
  return (
    <button
      className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}