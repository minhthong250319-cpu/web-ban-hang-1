"use client";
import { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import { getCategories } from "@/services/categoryService";
import ProductList from "@/components/shop/product/ProductList";
import CategorySidebar from "@/components/shop/category/CategorySidebar";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [price, setPrice] = useState({ min: "", max: "" });

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [categoryId, price, allProducts]);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await getProducts({ limit: 50 });
      const data = res.data || res;

      console.log("PRODUCT SAMPLE:", data[0]);

      setAllProducts(data);
      setProducts(data);
    } catch (err) {
      console.log(err);
    }
  };

  const filterProducts = () => {
    let filtered = [...allProducts];

    // lọc danh mục
    if (categoryId) {
      filtered = filtered.filter((p) => {
        return (
          Number(p.cat_id) === Number(categoryId) ||
          Number(p.category_id) === Number(categoryId) ||
          Number(p.category?.cat_id) === Number(categoryId)
        );
      });
    }

    // lọc giá
    if (price.min) {
      filtered = filtered.filter(
        (p) => Number(p.price) >= Number(price.min)
      );
    }

    if (price.max) {
      filtered = filtered.filter(
        (p) => Number(p.price) <= Number(price.max)
      );
    }

    setProducts(filtered);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🏠 Trang chủ</h1>

      <div className="flex gap-6">
        <CategorySidebar
          categories={categories}
          selected={categoryId}
          onSelect={setCategoryId}
          price={price}
          setPrice={setPrice}
        />

        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-4">
            🔥 Sản phẩm
          </h2>

          {!products.length ? (
            <p>Không có sản phẩm</p>
          ) : (
            <ProductList products={products} />
          )}
        </div>
      </div>
    </div>
  );
}