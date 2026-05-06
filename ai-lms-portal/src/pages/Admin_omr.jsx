import axios from "axios";
import { useEffect, useState } from "react";

const AdminOMRPage = () => {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchOMRList();
    }, []);

    const fetchOMRList = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/admin/omr-list`);
            setData(res.data);
        } catch (err) {
            console.error("Error fetching OMR list", err);
        }
    };

    const openOMR = (studentId) => {
        window.open(`/Omr_View/${studentId}`, "_blank");
    };

    // 🔍 Filter logic
    const filteredData = data.filter(item =>
        item.studentId.toLowerCase().includes(search.toLowerCase()) ||
        item.examCode.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ padding: "30px", background: "#f4f6f9", minHeight: "100vh" }}>
            
            {/* Header */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px"
            }}>
                <h2 style={{ margin: 0 }}>📋 Admin OMR Dashboard</h2>

                {/* 🔍 Search Bar */}
                <input
                    type="text"
                    placeholder="Search Student / Exam..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        padding: "10px",
                        width: "250px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        outline: "none"
                    }}
                />
            </div>

            {/* Table Card */}
            <div style={{
                background: "#fff",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                overflow: "hidden"
            }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    
                    <thead style={{ background: "#2c3e50", color: "#fff" }}>
                        <tr>
                            <th style={thStyle}>#</th>
                            <th style={thStyle}>Student ID</th>
                            <th style={thStyle}>Exam Code</th>
                            <th style={thStyle}>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredData.length > 0 ? (
                            filteredData.map((item, index) => (
                                <tr key={index} style={{ textAlign: "center", borderBottom: "1px solid #eee" }}>
                                    <td style={tdStyle}>{index + 1}</td>
                                    <td style={tdStyle}>{item.studentId}</td>
                                    <td style={tdStyle}>{item.examCode}</td>
                                    <td style={tdStyle}>
                                        <button
                                            onClick={() => openOMR(item.studentId)}
                                            style={{
                                                padding: "6px 14px",
                                                background: "#27ae60",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "6px",
                                                cursor: "pointer",
                                                transition: "0.3s"
                                            }}
                                            onMouseOver={(e) => e.target.style.background = "#219150"}
                                            onMouseOut={(e) => e.target.style.background = "#27ae60"}
                                        >
                                            View OMR
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ padding: "20px", textAlign: "center" }}>
                                    No Data Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Styles
const thStyle = {
    padding: "12px"
};

const tdStyle = {
    padding: "12px"
};

export default AdminOMRPage;