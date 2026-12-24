import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/expenses", label: "Expenses" },
    { to: "/budgets", label: "Budgets" },
    { to: "/profile", label: "Profile" }
];

export default function Sidebar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <aside className="app-sidebar">
            <NavLink className="sidebar-brand" to="/dashboard">
                SpendWise
            </NavLink>

            <nav className="sidebar-nav" aria-label="Main navigation">
                {links.map(({ to, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `sidebar-link${isActive ? " active" : ""}`
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>

            <button
                className="sidebar-logout"
                type="button"
                onClick={handleLogout}
            >
                Log out
            </button>
        </aside>
    );
}
