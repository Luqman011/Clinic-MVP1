import { Routes, Route } from "react-router-dom";
import Dashboard from "./main/components/dashboard/dashboard.jsx";
import Offices from "./main/components/offices/offices.jsx";
import ClinicLayout from "./main/components/layout/clinicLayout.jsx";
import Doctors from "./main/components/doctors/doctors.jsx";
import Appointments from "./main/components/appointments/appointments.jsx";

function App() {
    return (
         <Routes>
            <Route element={<ClinicLayout />}>

                <Route index element={<Dashboard />} />

                <Route path="doctors" element={<Doctors />} />

                <Route path="offices" element={<Offices />} />

                <Route path="appointments" element={<Appointments />} />

            </Route>
        </Routes>
    );
}

export default App;
