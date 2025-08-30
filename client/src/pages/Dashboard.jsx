import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { CreditCard, User, Mail, Home, Settings, LogOut } from "lucide-react";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch {
        alert("Please login again");
      }
    };
    fetchUser();
  }, []);

  // ======================= Styles =======================
  const styles = {
    page: {
      display: "flex",
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #111827, #1f2937, #000)",
      color: "#fff",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    sidebar: {
      width: "250px",
      background: "#111827",
      borderRight: "1px solid #374151",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    sidebarTitle: {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "40px",
    },
    navButton: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px",
      borderRadius: "8px",
      background: "transparent",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      transition: "background 0.3s",
    },
    navButtonHover: {
      background: "#1f2937",
    },
    logout: {
      color: "#f87171",
    },
    main: {
      flex: 1,
      padding: "40px",
      overflowY: "auto",
      display: "flex",
      justifyContent: "center",
    },
    container: {
      maxWidth: "1200px",
      width: "100%",
    },
    title: {
      fontSize: "36px",
      fontWeight: "bold",
      marginBottom: "30px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "20px",
    },
    card: {
      padding: "20px",
      borderRadius: "16px",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.1)",
      display: "flex",
      alignItems: "center",
      gap: "15px",
      transition: "transform 0.3s",
    },
    cardIcon: {
      background: "rgba(255,255,255,0.1)",
      padding: "12px",
      borderRadius: "50%",
    },
    balanceCard: {
      background: "linear-gradient(to right, #10b981, #059669)",
      border: "1px solid rgba(255,255,255,0.1)",
      justifyContent: "space-between",
      color: "#fff",
    },
    button: {
      padding: "10px 18px",
      border: "none",
      borderRadius: "10px",
      background: "#fff",
      color: "#059669",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "background 0.3s",
    },
  };

  // Button hover handler
  const handleHover = (e, hover = true) => {
    e.target.style.background = hover ? "#1f2937" : "transparent";
  };

  return (
    <div style={styles.page}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div>
          <h1 style={styles.sidebarTitle}>💳 UPI Clone</h1>
          <nav>
            <button
              style={styles.navButton}
              onMouseEnter={(e) => handleHover(e)}
              onMouseLeave={(e) => handleHover(e, false)}
            >
              <Home size={20} /> Dashboard
            </button>
            <button
              style={styles.navButton}
              onMouseEnter={(e) => handleHover(e)}
              onMouseLeave={(e) => handleHover(e, false)}
            >
              <CreditCard size={20} /> Payments
            </button>
            <button
              style={styles.navButton}
              onMouseEnter={(e) => handleHover(e)}
              onMouseLeave={(e) => handleHover(e, false)}
            >
              <Settings size={20} /> Settings
            </button>
          </nav>
        </div>
        <button
          style={{ ...styles.navButton, ...styles.logout }}
          onMouseEnter={(e) => handleHover(e)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.container}>
          <h2 style={styles.title}>Welcome Back 👋</h2>

          {user ? (
            <div style={styles.grid}>
              {/* Name Card */}
              <motion.div whileHover={{ scale: 1.03 }} style={styles.card}>
                <div style={styles.cardIcon}>
                  <User size={24} />
                </div>
                <div>
                  <p style={{ color: "#9ca3af", fontSize: "14px" }}>Name</p>
                  <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                    {user.name}
                  </p>
                </div>
              </motion.div>

              {/* Email Card */}
              <motion.div whileHover={{ scale: 1.03 }} style={styles.card}>
                <div style={styles.cardIcon}>
                  <Mail size={24} />
                </div>
                <div>
                  <p style={{ color: "#9ca3af", fontSize: "14px" }}>Email</p>
                  <p style={{ fontSize: "16px" }}>{user.email}</p>
                </div>
              </motion.div>

              {/* Balance Card */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                style={{ ...styles.card, ...styles.balanceCard }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <div style={styles.cardIcon}>
                    <CreditCard size={28} />
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", opacity: 0.8 }}>Account Balance</p>
                    <p style={{ fontSize: "28px", fontWeight: "bold" }}>₹{user.balance}</p>
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  style={styles.button}
                >
                  Add Funds
                </motion.button>
              </motion.div>
            </div>
          ) : (
            <p style={{ color: "#9ca3af", fontSize: "18px" }}>
              Fetching your account details...
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
