import "./globals.css";
import AuthProvider from "@/context/AuthProvider";
import CartProvider from "@/context/CartProvider";

export default function RootLayout({ children }) {
return (
<html lang="vi">
<body> 
    <AuthProvider>
        <CartProvider>{children}</CartProvider>
        </AuthProvider>
</body>
</html>
);
}
