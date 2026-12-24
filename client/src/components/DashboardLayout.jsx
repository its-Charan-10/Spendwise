
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const DashboardLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: "▦" },
        { name: "Expenses", path: "/expenses", icon: "↗" },
        { name: "Budgets", path: "/budgets", icon: "◷" },
        { name: "Profile", path: "/profile", icon: "♙" }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="app-layout">

            <aside className="sidebar">

                <div className="sidebar-brand">
                    <div className="brand-icon">S</div>
                    <span>SpendWise</span>
                </div>

                <p className="sidebar-label">MENU</p>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `nav-item ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-user">
                        <div className="user-avatar">
                            {(user?.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <div className="user-details">
                            <strong>{user?.name || "User"}</strong>
                            <span>{user?.email || "Account"}</span>
                        </div>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        ↪ Logout
                    </button>
                </div>

            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <span className="topbar-subtitle">
                            PERSONAL FINANCE MANAGER
                        </span>
                        <h2>Welcome back, {user?.name || "User"}</h2>
                    </div>

                    <div className="topbar-avatar">
                        {(user?.name || "U").charAt(0).toUpperCase()}
                    </div>
                </header>

                <div className="page-content">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default DashboardLayout;
