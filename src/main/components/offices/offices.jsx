import { useState, useEffect } from "react";
import api from "../../services/api";
import "./offices.css";

function Offices() {

    const [offices, setOffices] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        getOffices();
    }, []);

    const getOffices = async () => {
        try {
            const response = await api.get("/office/all");

            setOffices(response.data);

        } catch (error) {
            console.error("Error fetching offices:", error);
        }
    };


const deleteOffice = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this office?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await api.delete(`/office/delete/${id}`);

        alert(response.data);

        setOffices((previousOffices) =>
            previousOffices.filter((office) => office.id !== id)
        );

    } catch (error) {

        console.error("Error deleting office:", error);

        alert(
            error.response?.data || "Failed to delete office."
        );

    }
};

    const filteredOffices = offices.filter((office) => {

    const search = searchTerm.toLowerCase();

    return (
        office.name.toLowerCase().includes(search) || String(office.officeNumber).includes(search)
    );

    });



    return (
    <div className="offices-container">

        <div className="offices-header">
            <h1>Office Management</h1>
            <p>View and manage all registered clinic offices.</p>
        </div>

        <div className="offices-search">
            <input type="text" placeholder="Search by office name or number..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
/>
        </div>

        <div className="offices-table-container">

            <table className="offices-table">

                <thead>
                    <tr>
                        <th>Office Name</th>
                        <th>Office Number</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                {filteredOffices.length > 0 ? (
                    filteredOffices.map((office) => (
                <tr key={office.id}>
                <td>{office.name}</td>
                <td>{office.officeNumber}</td>

                <td>
                    <div className="office-actions">
                        <button className="update-btn">
                            Update
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => deleteOffice(office.id)}>   
                            
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        ))
    ) : (
        <tr>
            <td colSpan="3" className="offices-empty">
                No offices found.
            </td>
        </tr>
    )}
    </tbody>

            </table>

        </div>

    </div>
);
}

export default Offices;
