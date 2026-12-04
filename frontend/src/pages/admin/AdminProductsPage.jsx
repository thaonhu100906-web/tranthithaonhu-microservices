import React, { useState, useEffect } from "react";
import { productService } from "../../services/productService";
import { categoryService } from "../../services/categoryService";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    status: "AVAILABLE",
    categoryId: ""
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prods, cats] = await Promise.all([
        productService.getAll(),
        categoryService.getAll().catch(() => [])
      ]);
      setProducts(prods);
      setCategories(cats);
    } catch (err) {
      console.error(err);
      setErrorMsg("Không thể tải dữ liệu từ Product Service!");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      name: "",
      price: "",
      description: "",
      status: "AVAILABLE",
      categoryId: categories.length > 0 ? categories[0].id : ""
    });
    setErrorMsg("");
    setShowModal(true);
  };

  const handleOpenEdit = (p) => {
    setEditingId(p.id);
    setFormData({
      name: p.name || "",
      price: p.price || "",
      description: p.description || "",
      status: p.status || "AVAILABLE",
      categoryId: p.categoryId || (categories.length > 0 ? categories[0].id : "")
    });
    setErrorMsg("");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim()) {
      setErrorMsg("Tên sản phẩm không được để trống!");
      return;
    }
    if (!formData.price || Number(formData.price) <= 0) {
      setErrorMsg("Giá sản phẩm phải lớn hơn 0!");
      return;
    }

    try {
      const payload = {
        name: formData.name.trim(),
        price: Number(formData.price),
        description: formData.description.trim() || null,
        status: formData.status,
        categoryId: formData.categoryId ? Number(formData.categoryId) : null
      };

      if (editingId) {
        await productService.update(editingId, payload);
        setSuccessMsg(`Cập nhật món "${formData.name}" thành công!`);
      } else {
        await productService.create(payload);
        setSuccessMsg(`Thêm món "${formData.name}" thành công!`);
      }

      setShowModal(false);
      loadData();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      console.error(err);
      const backendError = err.response?.data?.message || err.response?.data?.errors;
      if (typeof backendError === "object") {
        setErrorMsg(Object.values(backendError).join(", "));
      } else {
        setErrorMsg(backendError || "Có lỗi xảy ra khi lưu món!");
      }
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa món "${name}" (ID: ${id}) không?`)) {
      return;
    }

    try {
      await productService.delete(id);
      setSuccessMsg(`Đã xóa món "${name}" thành công!`);
      loadData();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      console.error(err);
      alert("Không thể xóa món ăn này!");
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h2 style={{ color: "#1a237e", margin: "0 0 6px" }}>
            ☕ Quản lý Món Quán Cà Phê (Product Service)
          </h2>
          <p style={{ margin: 0, color: "#616161", fontSize: "0.95rem" }}>
            Quản lý danh sách đồ uống, cập nhật đơn giá và trạng thái phục vụ trong CSDL MySQL.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          style={{
            background: "#2e7d32",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "0.95rem",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 2px 6px rgba(46,125,50,0.3)"
          }}
        >
          ➕ Thêm món mới
        </button>
      </div>

      {successMsg && (
        <div style={{ background: "#e8f5e9", color: "#2e7d32", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", fontWeight: 500 }}>
          ✅ {successMsg}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#757575" }}>Đang tải danh sách đồ uống...</div>
      ) : (
        <div style={{ background: "#fff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead style={{ background: "#f5f5f5", borderBottom: "2px solid #e0e0e0" }}>
              <tr>
                <th style={{ padding: "14px 16px" }}>ID</th>
                <th style={{ padding: "14px 16px" }}>Tên món</th>
                <th style={{ padding: "14px 16px" }}>Danh mục</th>
                <th style={{ padding: "14px 16px" }}>Đơn giá</th>
                <th style={{ padding: "14px 16px" }}>Mô tả</th>
                <th style={{ padding: "14px 16px" }}>Trạng thái</th>
                <th style={{ padding: "14px 16px", textAlign: "center" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: "24px", textAlign: "center", color: "#9e9e9e" }}>
                    Chưa có món nào. Bấm "Thêm món mới" để tạo!
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                    <td style={{ padding: "14px 16px", fontWeight: "bold", color: "#616161" }}>#{p.id}</td>
                    <td style={{ padding: "14px 16px", fontWeight: 600, color: "#3e2723" }}>{p.name}</td>
                    <td style={{ padding: "14px 16px", color: "#1976d2", fontWeight: 500 }}>
                      {p.categoryName || "Cà phê"}
                    </td>
                    <td style={{ padding: "14px 16px", color: "#d84315", fontWeight: "bold" }}>
                      {Number(p.price).toLocaleString("vi-VN")} đ
                    </td>
                    <td style={{ padding: "14px 16px", color: "#757575", fontSize: "0.9rem" }}>{p.description || "—"}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        background: p.status === "AVAILABLE" ? "#e8f5e9" : "#ffebee",
                        color: p.status === "AVAILABLE" ? "#2e7d32" : "#c62828",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "0.85rem",
                        fontWeight: "bold"
                      }}>
                        {p.status === "AVAILABLE" ? "Đang bán" : "Tạm ngưng"}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px", textAlign: "center" }}>
                      <button
                        onClick={() => handleOpenEdit(p)}
                        style={{
                          background: "#1976d2",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          marginRight: "8px",
                          fontWeight: 500
                        }}
                      >
                        ✏️ Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(p.id, p.name)}
                        style={{
                          background: "#e53935",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontWeight: 500
                        }}
                      >
                        🗑️ Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Them/Sua Mon */}
      {showModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "24px 30px",
            width: "100%",
            maxWidth: "500px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.2)"
          }}>
            <h3 style={{ margin: "0 0 16px", color: "#1a237e" }}>
              {editingId ? "✏️ Cập nhật thông tin món" : "➕ Thêm món mới vào Menu"}
            </h3>

            {errorMsg && (
              <div style={{ background: "#ffebee", color: "#c62828", padding: "10px 14px", borderRadius: "6px", marginBottom: "16px", fontSize: "0.9rem" }}>
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Tên sản phẩm / đồ uống (*):
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ví dụ: Cà phê cốt dừa..."
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                  required
                />
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Danh mục loại món:
                </label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Đơn giá (VNĐ) (*):
                </label>
                <input
                  type="number"
                  min="1000"
                  step="1000"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Ví dụ: 35000"
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                  required
                />
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Mô tả món:
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Thơm béo hương vị cốt dừa kết hợp cà phê rang mộc..."
                  rows="3"
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Trạng thái phục vụ:
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                >
                  <option value="AVAILABLE">Đang bán (AVAILABLE)</option>
                  <option value="UNAVAILABLE">Tạm hết / Ngưng bán (UNAVAILABLE)</option>
                </select>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    background: "#e0e0e0",
                    color: "#333",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: 500
                  }}
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  style={{
                    background: "#2e7d32",
                    color: "#fff",
                    border: "none",
                    padding: "8px 20px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  {editingId ? "Lưu thay đổi" : "Thêm mới"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
