import { useEffect, useState } from "react";
import api from "./services/api";
import {
  Activity, LayoutDashboard, Server, Bell, Settings, Search,
  Menu, X, ArrowUpRight, ArrowDownRight, Clock, CheckCircle2,
  AlertTriangle, Globe, Cpu, Database, ShieldCheck,
  RefreshCw, LogOut
} from "lucide-react";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [activePage, setActivePage] = useState("Overview");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Service states
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [serviceError, setServiceError] = useState("");
  const [serviceMessage, setServiceMessage] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [actionLoading, setActionLoading] = useState("");

  const [serviceForm, setServiceForm] = useState({
    name: "",
    url: "",
    timeout: 5000
  });

  // Fetch services from backend
  const loadServices = async () => {
    try {
      setServicesLoading(true);
      setServiceError("");

      const res = await api.get("/services");
      setServices(res.data.services || []);
    } catch (error) {
      setServiceError(
        error.response?.data?.message || "Unable to load services."
      );
    } finally {
      setServicesLoading(false);
    }
  };

  // Check existing login
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCheckingAuth(false);
      return;
    }

    api.get("/auth/me")
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => {
        setCheckingAuth(false);
      });
  }, []);

  // Load services after login
  useEffect(() => {
    if (user) {
      loadServices();
    }
  }, [user]);

  // Login and Signup
  const handleAuth = async (e) => {
    e.preventDefault();

    setAuthError("");
    setAuthLoading(true);

    try {
      const endpoint =
        authMode === "login" ? "/auth/login" : "/auth/register";

      const payload =
        authMode === "login"
          ? {
              email: form.email,
              password: form.password
            }
          : form;

      const res = await api.post(endpoint, payload);

      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);

      setForm({
        name: "",
        email: "",
        password: ""
      });
    } catch (error) {
      setAuthError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setServices([]);
    setAuthMode("login");
    setAuthError("");
    setActivePage("Overview");
  };

  // Add service
  const handleAddService = async (e) => {
    e.preventDefault();

    try {
      setActionLoading("add");
      setServiceMessage("");
      setServiceError("");

      await api.post("/services", {
        name: serviceForm.name,
        url: serviceForm.url,
        timeout: Number(serviceForm.timeout)
      });

      setServiceMessage("Service added successfully!");

      setServiceForm({
        name: "",
        url: "",
        timeout: 5000
      });

      setShowAddForm(false);
      await loadServices();
    } catch (error) {
      setServiceMessage(
        error.response?.data?.message || "Failed to add service."
      );
    } finally {
      setActionLoading("");
    }
  };

  // Delete service
  const handleDeleteService = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      setActionLoading(id);
      setServiceError("");
      setServiceMessage("");

      await api.delete(`/services/${id}`);

      setServiceMessage("Service deleted successfully!");
      await loadServices();
    } catch (error) {
      setServiceError(
        error.response?.data?.message || "Failed to delete service."
      );
    } finally {
      setActionLoading("");
    }
  };

  // Manually check service
  const handleCheckService = async (id) => {
    try {
      setActionLoading(id);
      setServiceError("");
      setServiceMessage("");

      await api.post(`/services/${id}/check`);

      setServiceMessage("Health check completed!");
      await loadServices();
    } catch (error) {
      setServiceError(
        error.response?.data?.message || "Health check failed."
      );
    } finally {
      setActionLoading("");
    }
  };

  // Search services
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Services", icon: Server },
    { name: "Alerts", icon: Bell },
    { name: "Settings", icon: Settings }
  ];

  // Dynamic statistics
  const totalServices = services.length;

  const operationalServices = services.filter(
    (service) => service.status === "operational"
  ).length;

  const attentionServices = services.filter(
    (service) =>
      service.status === "degraded" || service.status === "down"
  ).length;

  const inactiveServices = services.filter(
    (service) => !service.isActive
  ).length;

  // Loading screen
  if (checkingAuth) {
    return (
      <div className="auth-container">
        <h2>Loading OpsPulse...</h2>
      </div>
    );
  }

  // Login / Signup screen
  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="brand" style={{ marginBottom: 25 }}>
            <div className="brand-icon">
              <Activity size={23} />
            </div>
            <span>
              Ops<span className="brand-highlight">Pulse</span>
            </span>
          </div>

          <h1>
            {authMode === "login" ? "Welcome Back" : "Create Account"}
          </h1>

          <p>
            {authMode === "login"
              ? "Login to access your monitoring dashboard."
              : "Register to get started with OpsPulse."}
          </p>

          <form className="auth-form" onSubmit={handleAuth}>
            {authMode === "register" && (
              <label>
                Full Name
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />
              </label>
            )}

            <label>
              Email Address
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                minLength={6}
                required
              />
            </label>

            {authError && (
              <p style={{ color: "#ff6b6b", margin: 0 }}>
                {authError}
              </p>
            )}

            <button
              className="auth-button"
              type="submit"
              disabled={authLoading}
            >
              {authLoading
                ? "Please wait..."
                : authMode === "login"
                  ? "Login"
                  : "Create Account"}
            </button>
          </form>

          <div className="auth-switch">
            {authMode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setAuthMode(
                  authMode === "login" ? "register" : "login"
                );
                setAuthError("");
              }}
            >
              {authMode === "login" ? "Sign Up" : "Login"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="app-container">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Activity size={23} />
          </div>

          <span>
            Ops<span className="brand-highlight">Pulse</span>
          </span>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="online-dot"></span>
            <div>
              <strong>Monitoring active</strong>
              <small>{operationalServices} operational services</small>
            </div>
          </div>

          <div className="profile">
            <div className="profile-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">
              <strong>{user.name}</strong>
              <small>{user.role || "User"}</small>
            </div>

            <button
              className="table-action"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> {activePage}
          </div>

          <div className="topbar-actions">
            <div className="live-indicator">
              <span className="online-dot"></span>
              Live monitoring
            </div>

            <button
              className="icon-button"
              onClick={() => setActivePage("Alerts")}
            >
              <Bell size={19} />
            </button>

            <div className="top-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="dashboard">
          <section className="page-heading">
            <div>
              <p className="eyebrow">MONITORING DASHBOARD</p>

              <h1>
                {activePage === "Overview"
                  ? "System Overview"
                  : activePage}
              </h1>

              <p className="page-description">
                Monitor your infrastructure and track system performance.
              </p>
            </div>

            <button
              className="refresh-button"
              onClick={loadServices}
              disabled={servicesLoading}
            >
              <RefreshCw size={16} />
              {servicesLoading ? "Refreshing..." : "Refresh"}
            </button>
          </section>

          {/* Dashboard Statistics */}
          <section className="stats-grid">
            <StatCard
              title="Total Services"
              value={totalServices}
              change="Registered services"
              icon={<Server />}
              positive
            />

            <StatCard
              title="Operational"
              value={operationalServices}
              change="Healthy services"
              icon={<Activity />}
              positive
            />

            <StatCard
              title="Active Incidents"
              value={attentionServices}
              change="Services needing attention"
              icon={<AlertTriangle />}
              warning
            />

            <StatCard
              title="Inactive Services"
              value={inactiveServices}
              change="Currently inactive"
              icon={<Clock />}
            />
          </section>

          {/* Infrastructure Overview */}
          <section className="overview-grid">
            <div className="panel infrastructure-panel">
              <div className="panel-heading">
                <div>
                  <h2>Infrastructure Overview</h2>
                  <p>Current service health</p>
                </div>

                <span className="live-badge">LIVE</span>
              </div>

              <div className="infrastructure-content">
                <div className="health-score">
                  <div className="health-circle">
                    <strong>
                      {totalServices
                        ? Math.round(
                            (operationalServices / totalServices) * 100
                          )
                        : 0}%
                    </strong>
                    <span>Healthy</span>
                  </div>

                  <div className="health-details">
                    <h3>System health</h3>
                    <p>Based on your registered services.</p>

                    <div>
                      <span className="online-dot"></span>
                      {operationalServices} Operational
                    </div>

                    <div>
                      <span className="warning-dot"></span>
                      {attentionServices} Need attention
                    </div>
                  </div>
                </div>

                <div className="resource-list">
                  <Resource
                    icon={<Server />}
                    name="Total Services"
                    value={totalServices}
                    width={`${Math.min(totalServices * 10, 100)}%`}
                  />

                  <Resource
                    icon={<Activity />}
                    name="Operational"
                    value={operationalServices}
                    width={`${
                      totalServices
                        ? (operationalServices / totalServices) * 100
                        : 0
                    }%`}
                  />

                  <Resource
                    icon={<AlertTriangle />}
                    name="Need Attention"
                    value={attentionServices}
                    width={`${
                      totalServices
                        ? (attentionServices / totalServices) * 100
                        : 0
                    }%`}
                  />

                  <Resource
                    icon={<ShieldCheck />}
                    name="Inactive"
                    value={inactiveServices}
                    width={`${
                      totalServices
                        ? (inactiveServices / totalServices) * 100
                        : 0
                    }%`}
                  />
                </div>
              </div>
            </div>

            <div className="panel response-panel">
              <div className="panel-heading">
                <div>
                  <h2>Service Monitoring</h2>
                  <p>Monitoring summary</p>
                </div>

                <span className="chart-period">Current</span>
              </div>

              <div className="response-value">
                {totalServices}
                <span> services</span>
              </div>

              <p className="page-description">
                {servicesLoading
                  ? "Loading service information..."
                  : `${operationalServices} services are currently operational.`}
              </p>

              <div className="chart">
                {services.length > 0 ? (
                  services.slice(0, 14).map((service, index) => (
                    <div className="chart-column" key={service._id || index}>
                      <div
                        className="chart-bar"
                        style={{
                          height:
                            service.status === "operational"
                              ? "90%"
                              : service.status === "degraded"
                                ? "55%"
                                : "25%"
                        }}
                      ></div>
                    </div>
                  ))
                ) : (
                  <p>No service data available.</p>
                )}
              </div>

              <div className="chart-labels">
                <span>Services</span>
                <span>Status</span>
              </div>
            </div>
          </section>

          {/* Services Panel */}
          <section className="panel services-panel">
            <div className="panel-heading">
              <div>
                <h2>Monitored Services</h2>
                <p>Current status of your monitored services</p>
              </div>

              <div className="service-actions">
                <button
                  className="refresh-button"
                  onClick={() => {
                    setShowAddForm(!showAddForm);
                    setServiceMessage("");
                  }}
                >
                  {showAddForm ? "Cancel" : "+ Add Service"}
                </button>

                <div className="search-box">
                  <Search size={16} />

                  <input
                    type="text"
                    placeholder="Search services..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <button
                  className="view-all"
                  onClick={() => setActivePage("Services")}
                >
                  View all
                </button>
              </div>
            </div>

            {/* Add Service Form */}
            {showAddForm && (
              <form
                onSubmit={handleAddService}
                style={{
                  padding: "20px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px"
                }}
              >
                <input
                  type="text"
                  placeholder="Service name"
                  value={serviceForm.name}
                  onChange={(e) =>
                    setServiceForm({
                      ...serviceForm,
                      name: e.target.value
                    })
                  }
                  required
                />

                <input
                  type="url"
                  placeholder="https://example.com"
                  value={serviceForm.url}
                  onChange={(e) =>
                    setServiceForm({
                      ...serviceForm,
                      url: e.target.value
                    })
                  }
                  required
                />

                <input
                  type="number"
                  placeholder="Timeout (ms)"
                  value={serviceForm.timeout}
                  onChange={(e) =>
                    setServiceForm({
                      ...serviceForm,
                      timeout: e.target.value
                    })
                  }
                  min="1000"
                  required
                />

                <button
                  type="submit"
                  className="refresh-button"
                  disabled={actionLoading === "add"}
                >
                  {actionLoading === "add"
                    ? "Adding..."
                    : "Save Service"}
                </button>
              </form>
            )}

            {serviceMessage && (
              <p style={{ padding: "10px 20px", color: "#43d29a" }}>
                {serviceMessage}
              </p>
            )}

            {serviceError && (
              <p style={{ padding: "10px 20px", color: "#ff6b6b" }}>
                {serviceError}
              </p>
            )}

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>SERVICE NAME</th>
                    <th>STATUS</th>
                    <th>UPTIME</th>
                    <th>RESPONSE TIME</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {servicesLoading && (
                    <tr>
                      <td colSpan="5">Loading services...</td>
                    </tr>
                  )}

                  {!servicesLoading &&
                    filteredServices.map((service) => (
                      <tr key={service._id}>
                        <td>
                          <div className="service-name">
                            {service.name}
                          </div>

                          <div className="service-url">
                            {service.url}
                          </div>
                        </td>

                        <td>
                          <span
                            className={`status-badge ${service.status}`}
                          >
                            {service.status === "operational" && (
                              <CheckCircle2 size={13} />
                            )}

                            {(service.status === "degraded" ||
                              service.status === "down") && (
                              <AlertTriangle size={13} />
                            )}

                            {service.status}
                          </span>
                        </td>

                        <td>—</td>

                        <td>—</td>

                        <td>
                          <button
                            className="table-action"
                            title="Check service"
                            disabled={actionLoading === service._id}
                            onClick={() =>
                              handleCheckService(service._id)
                            }
                          >
                            <RefreshCw size={16} />
                          </button>

                          <button
                            className="table-action"
                            title="Delete service"
                            disabled={actionLoading === service._id}
                            onClick={() =>
                              handleDeleteService(service._id)
                            }
                          >
                            <X size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}

                  {!servicesLoading &&
                    filteredServices.length === 0 && (
                      <tr>
                        <td colSpan="5">
                          No services found. Add your first service!
                        </td>
                      </tr>
                    )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="panel activity-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Service monitoring information</p>
              </div>
            </div>

            <div className="activity-list">
              {services.length > 0 ? (
                services.slice(0, 5).map((service) => (
                  <div className="activity-item" key={service._id}>
                    <div
                      className={`activity-icon ${
                        service.status === "operational"
                          ? "success"
                          : "warning"
                      }`}
                    >
                      {service.status === "operational" ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <AlertTriangle size={17} />
                      )}
                    </div>

                    <div className="activity-text">
                      <strong>
                        {service.name} - {service.status}
                      </strong>
                      <small>
                        Updated:{" "}
                        {service.updatedAt
                          ? new Date(service.updatedAt).toLocaleString()
                          : "Recently"}
                      </small>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="activity-arrow"
                    />
                  </div>
                ))
              ) : (
                <p style={{ padding: "15px" }}>
                  No service activity available yet.
                </p>
              )}
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 OpsPulse. All rights reserved.</span>
            <span>System monitoring made simple.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, change, icon, positive, warning }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${warning ? "warning" : ""}`}>
          {icon}
        </div>
      </div>

      <h2>{value}</h2>

      <div className={`stat-change ${warning ? "warning-text" : ""}`}>
        {warning ? (
          <AlertTriangle size={14} />
        ) : positive ? (
          <ArrowUpRight size={14} />
        ) : (
          <ArrowDownRight size={14} />
        )}

        {change}
      </div>
    </div>
  );
}

function Resource({ icon, name, value, width }) {
  return (
    <div className="resource-item">
      <div className="resource-top">
        <span className="resource-name">
          {icon}
          {name}
        </span>

        <strong>{value}</strong>
      </div>

      <div className="resource-track">
        <div
          className="resource-progress"
          style={{ width }}
        ></div>
      </div>
    </div>
  );
}

export default App;