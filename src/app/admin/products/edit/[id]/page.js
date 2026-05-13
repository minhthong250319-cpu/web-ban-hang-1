"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProductById, updateProduct } from "@/services/productService";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    product_name: "",
    alias: "",
    cat_id: "",
    brand_id: "",
    detail: "",
    price: "",
    sale_price: "",
    image: "",
    launch_date: "",
    tag: "",
    summary: "",
    status: 1,
    trash: 0,
    view: 50,
  });

  // 🔥 LOAD DATA
  useEffect(() => {
    const fetchData = async () => {
      const res = await getProductById(id);
      const data = res.data || res;

      setFormData({
        ...data,
      });

      // set preview ảnh
      if (data.image) {
        setPreview(`/images/${data.image}`);
      }
    };

    fetchData();
  }, [id]);

  // 🔥 HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let newValue = value;

    if (type === "checkbox") {
      newValue = checked ? 1 : 0;
    } else if (type === "number") {
      newValue = value === "" ? "" : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  // 🔥 SUBMIT
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const payload = {
      product_name: formData.product_name,
      alias: formData.alias || "",
      cat_id: Number(formData.cat_id),
      brand_id: Number(formData.brand_id),
      detail: formData.detail || "",
      price: Number(formData.price),
      sale_price: formData.sale_price ? Number(formData.sale_price) : null,
      image: formData.image || null,
      launch_date: formData.launch_date
        ? formData.launch_date.replace("T", " ")
        : null,
      tag: formData.tag || "",
      summary: formData.summary || "",
      status: formData.status,
      trash: formData.trash || 0,
      view: Number(formData.view) || 0,
    };

    console.log("SEND:", payload); // debug

    await updateProduct(id, payload);

    alert("Cập nhật thành công!");
    router.push("/admin/products");
  } catch (err) {
    console.log("ERROR:", err);
    alert("Lỗi server!");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 border-b pb-3">
          Sửa sản phẩm
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Tên */}
            <input
              type="text"
              name="product_name"
              placeholder="Tên sản phẩm"
              className="border rounded-xl px-3 py-2"
              value={formData.product_name}
              onChange={handleChange}
            />

            {/* Alias */}
            <input
              type="text"
              name="alias"
              placeholder="Alias"
              className="border rounded-xl px-3 py-2"
              value={formData.alias}
              onChange={handleChange}
            />

            {/* Giá */}
            <input
              type="number"
              name="price"
              placeholder="Giá"
              className="border rounded-xl px-3 py-2"
              value={formData.price}
              onChange={handleChange}
            />

            {/* Giá KM */}
            <input
              type="number"
              name="sale_price"
              placeholder="Giá khuyến mãi"
              className="border rounded-xl px-3 py-2"
              value={formData.sale_price}
              onChange={handleChange}
            />

            {/* IMAGE */}
            <div>
              <label className="block mb-1">Hình ảnh</label>

              <input
                type="file"
                accept="image/*"
                className="w-full border rounded-xl px-3 py-2"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setFormData((prev) => ({
                      ...prev,
                      image: file.name,
                    }));

                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />

              {preview && (
                <img
                  src={preview}
                  className="mt-3 w-32 h-32 object-cover rounded"
                />
              )}
            </div>

            {/* Category */}
            <select
              name="cat_id"
              className="border rounded-xl px-3 py-2"
              value={formData.cat_id}
              onChange={handleChange}
            >
              <option value="1">HOA CẮT CÀNH</option>
              <option value="2">HOA TRỒNG CHẬU</option>
            </select>

            {/* Brand */}
            <select
              name="brand_id"
              className="border rounded-xl px-3 py-2"
              value={formData.brand_id}
              onChange={handleChange}
            >
              <option value="1">DALAT HASFRAM</option>
              <option value="2">UNIFARM</option>
              <option value="3">VIET FLOWER</option>
            </select>

            {/* Ngày */}
            <input
              type="datetime-local"
              name="launch_date"
              className="border rounded-xl px-3 py-2"
              value={formData.launch_date || ""}
              onChange={handleChange}
            />
          </div>

          {/* DETAIL */}
          <textarea
            name="detail"
            placeholder="Chi tiết"
            className="w-full border rounded-xl px-3 py-2"
            value={formData.detail || ""}
            onChange={handleChange}
          />

          {/* TAG */}
          <input
            type="text"
            name="tag"
            placeholder="Tag"
            className="w-full border rounded-xl px-3 py-2"
            value={formData.tag || ""}
            onChange={handleChange}
          />

          {/* SUMMARY */}
          <input
            type="text"
            name="summary"
            placeholder="Tóm tắt"
            className="w-full border rounded-xl px-3 py-2"
            value={formData.summary || ""}
            onChange={handleChange}
          />

          {/* STATUS */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="status"
              checked={formData.status == 1}
              onChange={handleChange}
            />
            <span>Hiển thị</span>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl"
          >
            {loading ? "Đang cập nhật..." : "Cập nhật sản phẩm"}
          </button>
        </form>
      </div>
    </div>
  );
}