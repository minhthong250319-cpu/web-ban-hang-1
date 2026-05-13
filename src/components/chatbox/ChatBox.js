"use client";
import { useEffect, useRef, useState } from "react";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  const chatRef = useRef(null);

  // auto scroll xuống cuối
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      { text, from: "user" }
    ]);

    setText("");

    // fake admin reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: "Admin đã tiếp nhận yêu cầu, vui lòng chờ phản hồi 👨‍💻",
          from: "admin"
        }
      ]);
    }, 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  // 🔵 ICON TRÒN
  if (!open) {
    return (
      <div
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer text-xl hover:scale-110 transition"
      >
        💬
      </div>
    );
  }

  // 🟢 CHAT BOX
  return (
    <div className="fixed bottom-5 right-5 w-[340px] bg-white rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-[fadeIn_0.2s_ease-in-out]">

      {/* HEADER */}
      <div className="flex justify-between items-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="font-semibold">💬 Hỗ trợ khách hàng</div>
        <button
          onClick={() => setOpen(false)}
          className="text-white hover:opacity-70"
        >
          ✖
        </button>
      </div>

      {/* MESSAGES */}
      <div
        ref={chatRef}
        className="h-72 overflow-y-auto p-3 space-y-2 bg-gray-50"
      >
        {messages.length === 0 && (
          <p className="text-xs text-gray-400 text-center mt-10">
            Hãy gửi tin nhắn để bắt đầu chat 👋
          </p>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.from === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-3 py-2 rounded-2xl text-sm max-w-[75%] shadow-sm ${
                msg.from === "user"
                  ? "bg-blue-500 text-white rounded-br-sm"
                  : "bg-white border text-gray-700 rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="flex items-center border-t p-2 bg-white">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập tin nhắn..."
          className="flex-1 px-3 py-2 text-sm outline-none"
        />
        <button
          onClick={sendMessage}
          className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          Gửi
        </button>
      </div>
    </div>
  );
}