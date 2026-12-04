import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderService } from "../../services/orderService";
import { productService } from "../../services/productService";

export default function DashboardPage() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      orderService.getAll().catch(() => []),
      productService.getAll().catch(() => [])
    ]).then(([ordersData, productsData]) => {
      setOrders(ordersData);
      setProducts(productsData);
      setLoading(false);
    });
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ color: "#1a237e", margin: "0 0 6px" }}>
          📊 Bảng Quản Trị Hệ Thống (Dashboard)
        </h2>
        <p style={{ margin: 0, color: "#616161", fontSize: "0.95rem" }}>
          Tổng quan số liệu thống kê giữa các Microservices (MySQL & MongoDB).
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#757575" }}>Đang đồng bộ số liệu từ các Microservices...</div>
      ) : (
        <>
          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px", marginBottom: "32px" }}>
            <div style={{ background: "#fff", padding: "24px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderLeft: "5px solid #1976d2" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#757575", fontSize: "0.9rem", fontWeight: 600 }}>Sản phẩm / Món đồ uống</div>
                  <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#1976d2", marginTop: "6px" }}>
                    {products.length} món
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#9e9e9e", marginTop: "4px" }}>Lưu tại: MySQL (Product Service)</div>
                </div>
                <div style={{ fontSize: "2.5rem" }}>☕</div>
              </div>
              <div style={{ marginTop: "16px" }}>
                <Link to="/admin/products" style={{ color: "#1976d2", fontWeight: 600, fontSize: "0.9rem" }}>
                  → Quản lý danh sách món
                </Link>
              </div>
            </div>

            <div style={{ background: "#fff", padding: "24px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderLeft: "5px solid #388e3c" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#757575", fontSize: "0.9rem", fontWeight: 600 }}>Đơn hàng phát sinh</div>
                  <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#388e3c", marginTop: "6px" }}>
                    {orders.length} đơn
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#9e9e9e", marginTop: "4px" }}>Lưu tại: MongoDB (Order Service)</div>
                </div>
                <div style={{ fontSize: "2.5rem" }}>📦</div>
              </div>
              <div style={{ marginTop: "16px" }}>
                <Link to="/admin/orders" style={{ color: "#388e3c", fontWeight: 600, fontSize: "0.9rem" }}>
                  → Xem chi tiết các đơn
                </Link>
              </div>
            </div>

            <div style={{ background: "#fff", padding: "24px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderLeft: "5px solid #f57c00" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#757575", fontSize: "0.9rem", fontWeight: 600 }}>Doanh thu dự kiến</div>
                  <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#f57c00", marginTop: "6px" }}>
                    {totalRevenue.toLocaleString("vi-VN")} đ
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#9e9e9e", marginTop: "4px" }}>Tính toán đồng bộ qua RestClient</div>
                </div>
                <div style={{ fontSize: "2.5rem" }}>💰</div>
              </div>
              <div style={{ marginTop: "16px", color: "#757575", fontSize: "0.85rem" }}>
                Đã xử lý quy trình liên service
              </div>
            </div>
          </div>

          {/* Quick Recent Orders */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h3 style={{ color: "#37474f", margin: 0 }}>Đơn hàng gần đây (MongoDB):</h3>
            <Link to="/admin/orders" style={{ color: "#1a237e", fontWeight: 600, fontSize: "0.9rem" }}>
              Xem toàn bộ đơn →
            </Link>
          </div>

          <div style={{ background: "#fff", borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.95rem" }}>
              <thead style={{ background: "#f5f5f5", borderBottom: "2px solid #e0e0e0" }}>
                <tr>
                  <th style={{ padding: "12px 16px" }}>Mã đơn (Order Code)</th>
                  <th style={{ padding: "12px 16px" }}>Số món</th>
                  <th style={{ padding: "12px 16px" }}>Tổng tiền</th>
                  <th style={{ padding: "12px 16px" }}>Trạng thái</th>
                  <th style={{ padding: "12px 16px" }}>Thời gian đặt</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: "20px", textAlign: "center", color: "#9e9e9e" }}>
                      Chưa có đơn hàng nào
                    </td>
                  </tr>
                ) : (
                  orders.slice(-5).reverse().map((o) => (
                    <tr key={o.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                      <td style={{ padding: "12px 16px", fontWeight: "600" }}>{o.orderCode || o.id}</td>
                      <td style={{ padding: "12px 16px" }}>{o.items?.length || 0} món</td>
                      <td style={{ padding: "12px 16px", color: "#d84315", fontWeight: "bold" }}>
                        {Number(o.totalAmount || 0).toLocaleString("vi-VN")} đ
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{
                          background: o.status === "COMPLETED" ? "#e8f5e9" : "#fff3e0",
                          color: o.status === "COMPLETED" ? "#2e7d32" : "#e65100",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          fontSize: "0.85rem",
                          fontWeight: "bold"
                        }}>
                          {o.status || "PENDING"}
                        </span>
                      </td>
                      <td style={{ padding: "12px 16px", color: "#757575" }}>
                        {o.createdAt ? String(o.createdAt).replace("T", " ").substring(0, 19) : "Vừa tạo"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
