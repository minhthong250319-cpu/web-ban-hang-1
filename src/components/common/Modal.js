export default function Modal({ title, children }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-96 p-6 shadow-lg">
        <header className="mb-4 border-b pb-2">
          <h3 className="text-lg font-semibold">{title}</h3>
        </header>
        <div>{children}</div>
      </div>
    </div>
  );
}