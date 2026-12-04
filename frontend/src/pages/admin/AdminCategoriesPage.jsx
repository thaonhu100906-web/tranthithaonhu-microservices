import React, { useState, useEffect } from "react";
import { categoryService } from "../../services/categoryService";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error(err);
      setErrorMsg("Không thể tải danh sách danh mục từ Product Service!");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({ name: "", description: "" });
    setErrorMsg("");
    setShowModal(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingId(cat.id);
    setFormData({ name: cat.name || "", description: cat.description || "" });
    setErrorMsg("");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg("Tên danh mục không được để trống!");
      return;
    }

    try {
      if (editingId) {
        await categoryService.update(editingId, formData);
        setSuccessMsg(`Đã cập nhật danh mục "${formData.name}" thành công!`);
      } else {
        await categoryService.create(formData);
        setSuccessMsg(`Đã thêm danh mục "${formData.name}" thành công!`);
      }
      setShowModal(false);
      loadCategories();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      console.error(err);
      setErrorMsg("Lỗi khi lưu danh mục!");
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Bạn có chắc muốn xóa danh mục "${name}" (ID: ${id})?`)) {
      return;
    }

    try {
      await categoryService.delete(id);
      setSuccessMsg(`Đã xóa danh mục "${name}"!`);
      loadCategories();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      console.error(err);
      alert("Không thể xóa danh mục này (có thể đang chứa sản phẩm)!");
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h2 style={{ color: "#1a237e", margin: "0 0 6px" }}>
            📁 Quản lý Loại Đồ Uống / Danh Mục (Categories)
          </h2>
          <p style={{ margin: 0, color: "#616161", fontSize: "0.95rem" }}>
            Phân loại thực đơn quán cà phê (Cà phê, Trà hoa quả, Đá xay, Bánh ngọt...) trong CSDL MySQL.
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
          ➕ Thêm danh mục
        </button>
      </div>

      {successMsg && (
        <div style={{ background: "#e8f5e9", color: "#2e7d32", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", fontWeight: 500 }}>
          ✅ {successMsg}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#757575" }}>Đang tải danh mục...</div>
      ) : (
        <div style={{ background: "#fff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead style={{ background: "#f5f5f5", borderBottom: "2px solid #e0e0e0" }}>
              <tr>
                <th style={{ padding: "14px 16px", width: "80px" }}>ID</th>
                <th style={{ padding: "14px 16px" }}>Tên danh mục</th>
                <th style={{ padding: "14px 16px" }}>Mô tả</th>
                <th style={{ padding: "14px 16px", textAlign: "center", width: "180px" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: "24px", textAlign: "center", color: "#9e9e9e" }}>
                    Chưa có danh mục nào. Bấm "Thêm danh mục" để tạo!
                  </td>
                </tr>
              ) : (
                categories.map((c) => (
                  <tr key={c.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                    <td style={{ padding: "14px 16px", fontWeight: "bold", color: "#616161" }}>#{c.id}</td>
                    <td style={{ padding: "14px 16px", fontWeight: 600, color: "#3e2723" }}>{c.name}</td>
                    <td style={{ padding: "14px 16px", color: "#757575" }}>{c.description || "—"}</td>
                    <td style={{ padding: "14px 16px", textAlign: "center" }}>
                      <button
                        onClick={() => handleOpenEdit(c)}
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
                        onClick={() => handleDelete(c.id, c.name)}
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

      {/* Modal */}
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
            maxWidth: "460px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.2)"
          }}>
            <h3 style={{ margin: "0 0 16px", color: "#1a237e" }}>
              {editingId ? "✏️ Cập nhật danh mục" : "➕ Thêm danh mục mới"}
            </h3>

            {errorMsg && (
              <div style={{ background: "#ffebee", color: "#c62828", padding: "10px 14px", borderRadius: "6px", marginBottom: "16px", fontSize: "0.9rem" }}>
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Tên danh mục (*):
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ví dụ: Trà trái cây, Cà phê pha máy..."
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                  required
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, fontSize: "0.9rem" }}>
                  Mô tả:
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Mô tả về nhóm đồ uống này..."
                  rows="3"
                  style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
                />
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
                  Hủy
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
