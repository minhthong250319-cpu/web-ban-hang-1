export default function AdminHeader() {
  return (
    <header className="bg-gray-800 text-white flex justify-between items-center px-6 py-4 shadow-md">
      <h2 className="text-xl font-bold">Admin Panel</h2>
      <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition">
        Đăng xuất
      </button>
    </header>
  );
}