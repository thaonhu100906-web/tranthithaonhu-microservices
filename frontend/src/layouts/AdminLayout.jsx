import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/admin" && location.pathname === "/admin") return true;
    if (path !== "/admin" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkStyle = (path) => ({
    color: isActive(path) ? "#ffffff" : "#bbdefb",
    background: isActive(path) ? "rgba(255,255,255,0.2)" : "transparent",
    padding: "8px 14px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "0.95rem",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "background 0.2s"
  });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", width: "100%", background: "#f4f6f8" }}>
      <header style={{
        width: "100%",
        background: "#1a237e",
        color: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <Link to="/admin" style={{ fontSize: "1.25rem", fontWeight: "bold", color: "#fff", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
              <span>⚡</span> Coffee Shop Admin
            </Link>
            <nav style={{ display: "flex", gap: "8px" }}>
              <Link to="/admin" style={navLinkStyle("/admin")}>
                <span>📊</span> Tổng quan
              </Link>
              <Link to="/admin/categories" style={navLinkStyle("/admin/categories")}>
                <span>📁</span> Danh mục món
              </Link>
              <Link to="/admin/products" style={navLinkStyle("/admin/products")}>
                <span>☕</span> Quản lý Món
              </Link>
              <Link to="/admin/orders" style={navLinkStyle("/admin/orders")}>
                <span>📦</span> Quản lý Đơn hàng
              </Link>
            </nav>
          </div>

          <Link to="/" style={{
            color: "#fff",
            background: "rgba(255,255,255,0.15)",
            padding: "8px 16px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: 500,
            fontSize: "0.9rem"
          }}>
            ← Về phía Khách hàng
          </Link>
        </div>
      </header>

      <main style={{ flex: 1, padding: "32px 24px", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <Outlet />
      </main>

      <footer style={{
        background: "#e8eaf6",
        color: "#5c6bc0",
        textAlign: "center",
        padding: "16px",
        marginTop: "auto",
        fontSize: "0.85rem"
      }}>
        Hệ thống Quản lý Quán Cà Phê - Microservices Admin Console | Trần Thị Thảo Như (MSSV: 2124110075)
      </footer>
    </div>
  );
}
