import MyMap from "@/components/Mymap.js";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-8">
        
        {/* CỘT 1 */}
        <div>
          <h2 className="text-xl font-bold mb-3">🛍 MyShop</h2>
          <p className="text-gray-400 text-sm">
            Nơi mua sắm uy tín, chất lượng, giá tốt.
          </p>
        </div>

        {/* CỘT 2 */}
        <div>
          <h3 className="font-semibold mb-3">Liên kết</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li><a href="/shop">Trang chủ</a></li>
            <li><a href="/shop/products">Sản phẩm</a></li>
            <li><a href="/shop/contact">Liên hệ</a></li>
          </ul>
        </div>

        {/* CỘT 3 */}
        <div>
          <h3 className="font-semibold mb-3">Liên hệ</h3>
          <p className="text-gray-400 text-sm">
            Email: quachminhthong159@gmail.com
          </p>
          <p className="text-gray-400 text-sm">
            Hotline: 0785778899
          </p>
          <p className="text-gray-400 text-sm">
            Facebook: https://www.facebook.com/nhalinklink
          </p>
        </div>
      </div>

      <div className="text-center border-t border-gray-700 py-4 text-gray-400 text-sm">
        © 2026 TordenShop. All rights reserved.
      </div>
    </footer>
  );
}