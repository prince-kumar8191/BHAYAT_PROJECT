import React, { useState, useEffect } from "react";
import axios from "axios";

export default function MembershipManagement() {

    const [search, setSearch] = useState("");
    const [members, setMembers] = useState([]);
    const [selected, setSelected] = useState(null);
    const [taskModal, setTaskModal] = useState(false);
    const [assignAllMode, setAssignAllMode] = useState(false);
    const [currentMember, setCurrentMember] = useState(null);
    const [customTask, setCustomTask] = useState("");

    const taskList = [
        "Contact new members",
        "Verify membership details",
        "Guide onboarding",
        "Promote membership",
        "Handle queries",
        "Prepare reports"
    ];

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/members`);
            setMembers(res.data.data || []);
        } catch (err) {
            console.error(err);
        }
    };

    // ================= STATUS =================
    const approveMember = async (id) => {
        await axios.put(`${import.meta.env.VITE_API_URL}/admin/member-status/${id}`, {
            status: "approved"
        });
        fetchMembers();
    };

    const rejectMember = async (id) => {
        await axios.put(`${import.meta.env.VITE_API_URL}/admin/member-status/${id}`, {
            status: "rejected"
        });
        fetchMembers();
    };

    // ================= BLOCK =================
    const toggleBlock = async (id) => {
        try {
            await axios.put(`${import.meta.env.VITE_API_URL}/admin/toggle-member-block/${id}`);
            fetchMembers();  // 🔥 IMPORTANT
        } catch (err) {
            console.error(err);
        }
    };

    // ================= CREDIT =================
    const addCredit = async (id) => {
        const points = parseInt(prompt("Enter Credit Points"));
        if (!points || points <= 0) return alert("Invalid");

        await axios.post(`${import.meta.env.VITE_API_URL}/admin/add-member-credits`, {
            memberId: id,
            credits: points
        });

        alert("Credits Added ✅");
        fetchMembers();
    };

    const removeCredit = async (id) => {
        const points = parseInt(prompt("Enter Credit Points to Deduct"));
        if (!points || points <= 0) return alert("Invalid");

        await axios.post(`${import.meta.env.VITE_API_URL}/admin/remove-member-credits`, {
            memberId: id,
            credits: points
        });

        alert("Credits Deducted ✅");
        fetchMembers();
    };

    // ================= TASK =================
    const assignTask = async (task) => {
        try {
            if (assignAllMode) {
                await axios.post(`${import.meta.env.VITE_API_URL}/admin/assign-task-all-members`, { task });
                alert("Task Assigned to ALL Members ✅");
            } else {
                await axios.post(`${import.meta.env.VITE_API_URL}/admin/assign-task-member`, {
                    memberId: currentMember._id,
                    task
                });
                alert("Task Assigned ✅");
            }

            setTaskModal(false);
            setAssignAllMode(false);
            setCustomTask("");
            fetchMembers();

        } catch {
            alert("Error ❌");
        }
    };

    const filtered = members.filter(m =>
        m.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-6 text-white">

            {/* HEADER */}
            <h1 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                🚀 Membership Management Dashboard
            </h1>

            {/* ASSIGN ALL */}
            <button
                onClick={() => {
                    setAssignAllMode(true);
                    setTaskModal(true);
                }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2 rounded-xl mb-4"
            >
                🚀 Assign Task to ALL Members
            </button>

            {/* SEARCH */}
            <input
                placeholder="🔍 Search Member..."
                className="w-full p-3 rounded-xl bg-white/10 border border-white/20 mb-6"
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* TABLE */}
            <div className="bg-white/10 rounded-2xl overflow-x-auto">
                <table className="w-full text-center min-w-[800px]">

                    <thead className="bg-gradient-to-r from-purple-600 to-indigo-600">
                        <tr>
                            <th className="p-3">Sr No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Credits</th>
                            <th>Task</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((m, i) => (
                            <tr key={m._id} className="border-t border-white/10 hover:bg-white/10">

                                <td>{i + 1}</td>
                                <td>{m.name}</td>
                                <td>{m.email}</td>
                                <td>{m.membershipType}</td>

                                <td>
                                    <span className={`px-2 py-1 rounded
        ${m.blocked && "bg-gray-500/20 text-gray-300"}
        ${!m.blocked && m.status === "approved" && "bg-green-500/20 text-green-300"}
        ${!m.blocked && m.status === "pending" && "bg-yellow-500/20 text-yellow-300"}
        ${!m.blocked && m.status === "rejected" && "bg-red-500/20 text-red-300"}
    `}>
                                        {m.blocked ? "Blocked" : m.status}
                                    </span>
                                </td>
                                <td className="text-yellow-300">⭐ {m.credits || 0}</td>
                                <td>{m.task || "None"}</td>

                                <td className="flex flex-wrap gap-2 justify-center">

                                    <button onClick={() => setSelected(m)} className="btn">View</button>

                                    <button onClick={() => approveMember(m._id)} className="btn green">Approve</button>

                                    <button onClick={() => rejectMember(m._id)} className="btn red">Reject</button>

                                    <button onClick={() => addCredit(m._id)} className="btn purple">+Credit</button>

                                    <button onClick={() => removeCredit(m._id)} className="btn red">-Credit</button>

                                    <button onClick={() => {
                                        setCurrentMember(m);
                                        setTaskModal(true);
                                    }} className="btn blue">Task</button>

                                    <button onClick={() => toggleBlock(m._id)} className="btn black">
                                        {m.blocked ? "Unblock" : "Block"}
                                    </button>

                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            {/* VIEW MODAL */}
            {selected && (
                <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
                    <div className="bg-white text-black p-6 rounded-xl">
                        <h2 className="text-xl font-bold mb-3">Member Profile</h2>
                        <p><b>Name:</b> {selected.name}</p>
                        <p><b>Email:</b> {selected.email}</p>
                        <p><b>Type:</b> {selected.membershipType}</p>

                        <button onClick={() => setSelected(null)}
                            className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* TASK MODAL */}
            {taskModal && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center">

                    <div className="bg-white text-black p-6 rounded-xl w-[400px]">

                        <h2 className="font-bold mb-3">Assign Task</h2>

                        <input
                            value={customTask}
                            onChange={(e) => setCustomTask(e.target.value)}
                            className="w-full border p-2 mb-3"
                            placeholder="Custom Task"
                        />

                        <button
                            onClick={() => assignTask(customTask)}
                            className="bg-green-500 text-white px-3 py-1 mb-3"
                        >
                            Add
                        </button>

                        {taskList.map((t, i) => (
                            <button key={i}
                                onClick={() => assignTask(t)}
                                className="block w-full text-left p-2 bg-gray-100 mb-2">
                                • {t}
                            </button>
                        ))}

                        <button
                            onClick={() => setTaskModal(false)}
                            className="bg-red-500 text-white px-3 py-1 mt-3 w-full">
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* STYLE */}
            <style>{`
                .btn {
                    padding: 6px 10px;
                    border-radius: 8px;
                    font-size: 12px;
                    background: rgba(255,255,255,0.1);
                }
                .btn:hover { transform: scale(1.1); }

                .green { background: linear-gradient(to right, #00c853, #64dd17); }
                .red { background: linear-gradient(to right, #d50000, #ff1744); }
                .purple { background: linear-gradient(to right, #6a11cb, #2575fc); }
                .blue { background: linear-gradient(to right, #2196f3, #21cbf3); }
                .black { background: linear-gradient(to right, #000, #434343); }
            `}</style>

        </div>
    );
}