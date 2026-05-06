import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminContactMessages() {

    const [messages, setMessages] = useState([]);
    const [filteredMessages, setFilteredMessages] = useState([]);

    const [nameFilter, setNameFilter] = useState("");
    const [emailFilter, setEmailFilter] = useState("");

    // 🔥 FETCH DATA
    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/admin/contact-messages`)
            .then(res => {
                const data = res.data.data || [];
                setMessages(data);
                setFilteredMessages(data);
            })
            .catch(err => console.error(err));
    }, []);

    // 🔍 FILTER
    useEffect(() => {
        let filtered = messages;

        if (nameFilter) {
            filtered = filtered.filter(m =>
                (m.fullName || "")
                    .toLowerCase()
                    .includes(nameFilter.toLowerCase())
            );
        }

        if (emailFilter) {
            filtered = filtered.filter(m =>
                (m.email || "")
                    .toLowerCase()
                    .includes(emailFilter.toLowerCase())
            );
        }

        setFilteredMessages(filtered);
    }, [nameFilter, emailFilter, messages]);

    return (
        <div className="min-h-screen p-6 text-white relative overflow-hidden"
            style={{
                background: "linear-gradient(135deg,#07111f,#0b1f36,#102944,#091829)"
            }}
        >

            {/* 🌈 Glow */}
            <div style={glow1}></div>
            <div style={glow2}></div>

            <h1 className="text-4xl font-extrabold mb-8 text-center"
                style={{
                    background: "linear-gradient(90deg,#00f5a0,#ff4ecd)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                }}
            >
                📩 Contact Messages Panel
            </h1>

            {/* FILTER */}
            <div className="flex flex-wrap gap-4 mb-6 justify-center">

                <input
                    type="text"
                    placeholder="Search Name"
                    value={nameFilter}
                    onChange={(e) => setNameFilter(e.target.value)}
                    className="px-4 py-3 rounded-xl"
                    style={inputStyle}
                />

                <input
                    type="text"
                    placeholder="Search Email"
                    value={emailFilter}
                    onChange={(e) => setEmailFilter(e.target.value)}
                    className="px-4 py-3 rounded-xl"
                    style={inputStyle}
                />

                <button
                    onClick={() => {
                        setNameFilter("");
                        setEmailFilter("");
                    }}
                    className="px-6 py-3 rounded-xl font-semibold"
                    style={btnStyle}
                >
                    Clear
                </button>

            </div>

            {/* TABLE */}
            <div className="rounded-3xl p-6 overflow-x-auto"
                style={glassCard}
            >

                <table className="w-full min-w-[900px] text-center">

                    <thead style={{
                        ...theadStyle,
                        position: "sticky",
                        top: 0,
                        zIndex: 10
                    }}>
                        <tr>
                            <th className="p-3">Sr No</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>Message</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredMessages.length > 0 ? (
                            filteredMessages.map((m, index) => (
                                <tr key={index}
                                    style={rowStyle(index)}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "scale(1.01)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "scale(1)";
                                    }}
                                >
                                    <td className="p-3 text-cyan-300 font-bold">
                                        {index + 1}
                                    </td>

                                    <td>{m.fullName || "-"}</td>
                                    <td>{m.phone || "-"}</td>
                                    <td>{m.email || "-"}</td>
                                    <td>{m.subject || "-"}</td>
                                    <td>{m.message || "-"}</td>
                                    <td>
                                        {m.createdAt
                                            ? new Date(m.createdAt).toLocaleString()
                                            : "-"}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="p-5 text-gray-400">
                                    No Messages Found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

            <style>{`
                @keyframes floatOne {
                    0%,100%{transform:translateY(0)}
                    50%{transform:translateY(20px)}
                }
                @keyframes floatTwo {
                    0%,100%{transform:translateY(0)}
                    50%{transform:translateY(-20px)}
                }
            `}</style>

        </div>
    );
}

export default AdminContactMessages;


/* 🎨 SAME STYLES */

const glassCard = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)"
};

const inputStyle = {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "white",
    backdropFilter: "blur(10px)"
};

const btnStyle = {
    background: "linear-gradient(135deg,#00f5a0,#ff4ecd)",
    color: "#001b2b",
    boxShadow: "0 10px 25px rgba(0,255,170,0.2)"
};

const theadStyle = {
    background: "rgba(255,255,255,0.1)",
    borderBottom: "1px solid rgba(255,255,255,0.2)"
};

const rowStyle = (index) => ({
    background: index % 2 === 0
        ? "rgba(255,255,255,0.03)"
        : "transparent",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    transition: "all 0.3s ease"
});

const glow1 = {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "rgba(0,255,170,0.15)",
    borderRadius: "50%",
    filter: "blur(120px)",
    top: "-80px",
    left: "-50px",
    animation: "floatOne 6s infinite"
};

const glow2 = {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "rgba(255,0,150,0.15)",
    borderRadius: "50%",
    filter: "blur(120px)",
    bottom: "-80px",
    right: "-50px",
    animation: "floatTwo 7s infinite"
};