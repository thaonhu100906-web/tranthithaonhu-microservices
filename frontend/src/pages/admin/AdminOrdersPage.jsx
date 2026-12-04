import React, { useState, useEffect } from "react";
import { orderService } from "../../services/orderService";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAll();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setErrorMsg("Không thể tải danh sách đơn hàng từ Order Service!");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      setSuccessMsg(`Đã cập nhật trạng thái đơn sang ${newStatus}!`);
      loadOrders();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      console.error(err);
      alert("Không thể cập nhật trạng thái đơn hàng!");
    }
  };

  const handleDelete = async (orderId) => {
    if (!window.confirm(`Bạn có chắc muốn xóa đơn hàng này khỏi MongoDB?`)) {
      return;
    }

    try {
      await orderService.delete(orderId);
      setSuccessMsg("Đã xóa đơn hàng thành công!");
      loadOrders();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      console.error(err);
      alert("Không thể xóa đơn hàng!");
    }
  };

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ color: "#1a237e", margin: "0 0 6px" }}>
          📦 Quản lý Đơn Hàng Quán Cà Phê (Order Service - MongoDB)
        </h2>
        <p style={{ margin: 0, color: "#616161", fontSize: "0.95rem" }}>
          Theo dõi tiến độ chế biến đồ uống, cập nhật trạng thái đơn và xem chi tiết doanh thu.
        </p>
      </div>

      {successMsg && (
        <div style={{ background: "#e8f5e9", color: "#2e7d32", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", fontWeight: 500 }}>
          ✅ {successMsg}
        </div>
      )}

      {errorMsg && (
        <div style={{ background: "#ffebee", color: "#c62828", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px" }}>
          ⚠️ {errorMsg}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#757575" }}>Đang tải danh sách đơn hàng...</div>
      ) : orders.length === 0 ? (
        <div style={{ background: "#fff", padding: "40px", textAlign: "center", borderRadius: "10px", color: "#9e9e9e" }}>
          Chưa có đơn hàng nào trong CSDL MongoDB. Hãy đặt món từ trang Khách hàng!
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                border: "1px solid #e0e0e0"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <div>
                  <span style={{ fontSize: "1.1rem", fontWeight: "bold", color: "#3e2723" }}>
                    ☕ Mã đơn: {order.orderCode || order.id}
                  </span>
                  <span style={{ marginLeft: "12px", color: "#757575", fontSize: "0.85rem" }}>
                    🕒 {order.createdAt ? String(order.createdAt).replace("T", " ").substring(0, 19) : "Vừa tạo"}
                  </span>
                  <div style={{ fontSize: "0.8rem", color: "#9e9e9e", marginTop: "4px" }}>
                    MongoDB ID: <code>{order.id}</code>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>Trạng thái:</label>
                  <select
                    value={order.status || "PENDING"}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      fontWeight: 600,
                      background:
                        order.status === "COMPLETED" ? "#e8f5e9" :
                        order.status === "PREPARING" ? "#e3f2fd" :
                        order.status === "CANCELLED" ? "#ffebee" : "#fff3e0",
                      color:
                        order.status === "COMPLETED" ? "#2e7d32" :
                        order.status === "PREPARING" ? "#1565c0" :
                        order.status === "CANCELLED" ? "#c62828" : "#e65100"
                    }}
                  >
                    <option value="PENDING">Chờ xử lý (PENDING)</option>
                    <option value="PREPARING">Đang pha chế (PREPARING)</option>
                    <option value="COMPLETED">Hoàn tất (COMPLETED)</option>
                    <option value="CANCELLED">Đã hủy (CANCELLED)</option>
                  </select>

                  <button
                    onClick={() => handleDelete(order.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#e53935",
                      cursor: "pointer",
                      fontSize: "1.1rem"
                    }}
                    title="Xóa đơn hàng"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              {/* Chi tiet cac mon trong don */}
              <div style={{ background: "#fafafa", borderRadius: "8px", padding: "12px 16px", marginTop: "10px" }}>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#616161", marginBottom: "8px" }}>
                  Chi tiết món gọi:
                </div>
                {order.items && order.items.length > 0 ? (
                  <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "0.95rem" }}>
                    {order.items.map((item, idx) => (
                      <li key={idx} style={{ marginBottom: "4px" }}>
                        <strong>{item.productName || `Món #${item.productId}`}</strong> x {item.quantity} ly
                        — Đơn giá: {Number(item.price || 0).toLocaleString("vi-VN")} đ
                        (Thành tiền: <span style={{ color: "#d84315", fontWeight: 600 }}>{Number(item.subtotal || 0).toLocaleString("vi-VN")} đ</span>)
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div style={{ color: "#9e9e9e", fontStyle: "italic" }}>Không có chi tiết món</div>
                )}
              </div>

              <div style={{ marginTop: "12px", textAlign: "right", fontSize: "1.1rem" }}>
                Tổng cộng: <strong style={{ color: "#d84315", fontSize: "1.25rem" }}>
                  {Number(order.totalAmount || 0).toLocaleString("vi-VN")} đ
                </strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
