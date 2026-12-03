import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="navbar-title">Clinic Management</h2>

            <div className="navbar-links">
                <NavLink
                    to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"
                    }>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/offices" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Offices
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
