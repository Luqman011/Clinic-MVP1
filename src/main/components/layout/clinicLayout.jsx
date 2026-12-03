import { NavLink, Outlet } from "react-router-dom";
import "./clinicLayout.css";

function ClinicLayout() {
    return (
        <div className="clinic-layout">

            <header className="clinic-header">
                <h2>Clinic Management System</h2>
                <span>Admin Panel</span>
            </header>

            <div className="clinic-body">

                <aside className="clinic-sidebar">
                    <h3>MAIN MENU</h3>

                    <nav>
                         <NavLink to="/" end>
                            Dashboard
                            </NavLink>

                            <NavLink to="/doctors">
                             Doctors
                             </NavLink>

                            <NavLink to="/offices">
                             Offices
                            </NavLink>

                            <NavLink to="/appointments">
                            Appointments
                            </NavLink>
                    </nav>
                </aside>

                <main className="clinic-content">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default ClinicLayout;
