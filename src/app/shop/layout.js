import Header from "@/components/shop/Header";
import Footer from "@/components/shop/Footer";
import ChatBox from "@/components/chatbox/ChatBox";

export default function ShopLayout({ children }) {
  return (
    <>
      <Header />
      <ChatBox />
      <main>{children}</main>
      <Footer />
    </>
  );
}