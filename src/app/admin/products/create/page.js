"use client"
import { createProduct } from "@/services/productService";
import { validateProduct } from "@/utils/validators";
import { useState } from "react";
import isEmpty from "lodash/isEmpty";


const CreateForm = (props) => {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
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
    status: "1",
    trash: 0,
    view: 50
  });
  const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  let newValue = value;
  // checkbox → 0 | 1
  if (type === "checkbox") {
  newValue = checked ? 1 : 0;
  }
  // number → convert sang number
  else if (type === "number") {
  newValue = value === "" ? "" : Number(value);
  }
  setFormData(prev => ({
  ...prev,
  [name]: newValue
  }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  const validateErrors = validateProduct(formData);
  setErrors(validateErrors);
  if (!isEmpty(validateErrors)) return;

  try {
    setLoading(true);

    const res = await createProduct(formData);
    console.log(res);

    setSuccess("Tạo sản phẩm thành công");
  } catch (e) {
    setErrors({ message: e?.response?.data?.error || "Lỗi server" });
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 border-b pb-3">
          Tạo sản phẩm
        </h2>
        {success && <p style={{ color: "green" }}>{success}</p>}
        {errors.message && <p style={{ color: "red" }}>{errors.message
        }</p>}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* GRID 2 CỘT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Tên sản phẩm */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Tên sản phẩm
              </label>
              {errors.product_name && <p style={{ color: "red" }}>{errors.product_name }</p>}
              <input
                type="text"
                name="product_name"
                className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                value={ formData.product_name}
                onChange={handleChange}
              />
            </div>

            {/* Alias */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Alias
              </label>
              {errors.alias && <p style={{ color: "red" }}>{errors.alias }</p>}
              <input
                type="text"
                name="alias"
                className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                value={ formData.alias}
                onChange={handleChange}
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Danh mục
              </label>
              {errors.cat_id && <p style={{ color: "red" }}>{errors.cat_id }</p>}
              <select
                name="cat_id"
                
                className="w-full border rounded-xl px-3 py-2"
                value={ formData.cat_id}
                onChange={handleChange}
              >
                <option value="1">HOA CẮT CÀNH</option>
                <option value="2">HOA TRỒNG CHẬU</option>
                <option value="3">HOA KHÔ</option>
                <option value="4">HOA TRANG TRÍ</option>
              </select>
            </div>

            {/* Brand */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Brand
              </label>
              {errors.brand_id && <p style={{ color: "red" }}>{errors.brand_id }</p>}
              <select
                name="brand_id"
                
                className="w-full border rounded-xl px-3 py-2"
                value={ formData.brand_id}
                onChange={handleChange}
              >
                <option value="1">DALAT HASFRAM</option>
                <option value="2">UNIFARM</option>
                <option value="3">VIET FLOWER</option>
              </select>
            </div>

            {/* Giá */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Giá
              </label>
              {errors.price && <p style={{ color: "red" }}>{errors.price }</p>}
              <input
                type="number"
                name="price"
                className="w-full border rounded-xl px-3 py-2"
                value={ formData.price}
                onChange={handleChange}
              />
            </div>

            {/* Giá khuyến mãi */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Giá khuyến mãi
              </label>
              {errors.sale_price && <p style={{ color: "red" }}>{errors.sale_price }</p>}
              <input
                type="number"
                name="sale_price"
                className="w-full border rounded-xl px-3 py-2"
                value={ formData.sale_price}
                onChange={handleChange}
              />
            </div>

            {/* Image */}
<div>
  <label className="block text-sm font-medium mb-1">
    Hình ảnh
  </label>

  {errors.image && (
    <p style={{ color: "red" }}>{errors.image}</p>
  )}

  {/* Upload file */}
  <input
    type="file"
    accept="image/*"
    className="w-full border rounded-xl px-3 py-2"
    onChange={(e) => {
      const file = e.target.files[0];
      if (file) {
        setFormData((prev) => ({
          ...prev,
          image: file.name // 👈 lưu tên file vào DB
        }));

        // preview ảnh
        const previewUrl = URL.createObjectURL(file);
        setPreview(previewUrl);
      }
    }}
  />

  {/* Preview */}
  {preview && (
    <img
      src={preview}
      alt="preview"
      className="mt-3 w-32 h-32 object-cover rounded-lg border"
    />
  )}
</div>

            {/* Launch date */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Ngày ra mắt
              </label>
              {errors.launch_date && <p style={{ color: "red" }}>{errors.launch_date }</p>}
              <input
                type="datetime-local"
                name="launch_date"
                className="w-full border rounded-xl px-3 py-2"
                value={ formData.launch_date}
                onChange={handleChange}
              />
            </div>

          </div>

          {/* FULL WIDTH */}

          {/* Detail */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Chi tiết
            </label>
            {errors.detail && <p style={{ color: "red" }}>{errors.detail }</p>}
            <textarea
              name="detail"
              rows="4"
              className="w-full border rounded-xl px-3 py-2"
              value={ formData.detail}
              onChange={handleChange}
            />
          </div>

          {/* Tag */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Tags
            </label>
            {errors.tag && <p style={{ color: "red" }}>{errors.tag }</p>}
            <input
              type="text"
              name="tag"
              className="w-full border rounded-xl px-3 py-2"
              value={ formData.tag}
              onChange={handleChange}
            />
          </div>

          {/* Summary */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Tóm tắt
            </label>
            {errors.summary && <p style={{ color: "red" }}>{errors.summary }</p>}
            <input
              type="text"
              name="summary"
              className="w-full border rounded-xl px-3 py-2"
              value={ formData.summary}
              onChange={handleChange}
            />
          </div>

          {/* VIEW + STATUS */}
          <div className="flex items-center justify-between">

            <div>
              <label className="block text-sm font-medium mb-1">
                View
              </label>
              {errors.view && <p style={{ color: "red" }}>{errors.view }</p>}
              <input
                type="number"
                name="view"
                
                className="border rounded-xl px-3 py-2 w-32"
                value={ formData.view}
                onChange={handleChange}
              />
            </div>

            <div className="flex items-center gap-2 mt-6">
              <input
            type="checkbox"
            name="status"
            checked={formData.status == 1}
            onChange={handleChange} />
              <span className="text-sm">Hiển thị</span>
            </div>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
            disabled={loading}
          >
            {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateForm;