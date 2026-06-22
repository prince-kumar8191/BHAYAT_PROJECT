


import axios from "axios";
import { useEffect, useState } from "react";

export default function AdmitControl() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedSubject, setSelectedSubject] = useState("");

    // 🔥 Fetch Students
    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/alls-students`);
            setStudents(res.data.data || []);
        } catch (err) {
            console.error(err);
            alert("Failed to load students");
        } finally {
            setLoading(false);
        }
    };

    const releaseAllAdmits = async () => {

        console.log("Class:", selectedClass);
        console.log("Subject:", selectedSubject);

        try {
            const res = await axios.put(
                `${import.meta.env.VITE_API_URL}/admin/release-all-admits`,
                {
                    class: selectedClass,
                    subject: selectedSubject
                }
            );

            console.log(res.data);

            alert(`${res.data.updated_students} admits released`);

        } catch (err) {
            console.error(err.response?.data || err);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // 🔥 Toggle Admit Permission
    const toggleAdmitPermission = async (studentId, currentStatus, isPaid) => {

        if (!isPaid) {
            alert("Student payment not completed");
            return;
        }

        try {
            setUpdatingId(studentId);

            await axios.put(
                `${import.meta.env.VITE_API_URL}/admin/admit-permission/${studentId}`,
                {
                    admit_permission: !currentStatus
                }
            );

            fetchStudents();

        } catch (err) {
            console.error(err);
            alert("Update failed");
        } finally {
            setUpdatingId(null);
        }
    };

    // 🔍 Filter
    const filteredStudents = students.filter(s =>
        s.student_name?.toLowerCase().includes(search.toLowerCase()) ||
        s.email?.toLowerCase().includes(search.toLowerCase()) ||
        s.StudentId?.toLowerCase().includes(search.toLowerCase())
    );


    const tableData = filteredStudents.flatMap((student) => {
        const subjects = Array.isArray(student.subject)
            ? student.subject
            : [student.subject];

        return subjects.map((sub) => ({
            ...student,
            currentSubject: sub,
        }));
    });

    return (

        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-8">

            <h1 className="text-3xl font-bold mb-8">
                🎫 Admit Card Permission Panel
            </h1>

            {/* 🔍 Search */}
            <input
                type="text"
                placeholder="Search student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 border rounded-lg mb-6 shadow"
            />

            {/* <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
            >
                <option value="">Select Class</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
            </select>

            <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
            >
                <option value="">Select Subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>

            </select>


            <div className="flex gap-3 mb-6">

                <button
                    onClick={releaseAllAdmits}
                    className="bg-green-600 text-white px-5 py-2 rounded-lg"
                >
                    🚀 Release All Eligible Admit Cards
                </button>


            </div> */}

            <div className="grid md:grid-cols-3 gap-4 mb-6">

                <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="p-3 border border-indigo-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="">🎓 Select Class</option>
                    <option value="6">Class 6</option>
                    <option value="7">Class 7</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                </select>

                <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="p-3 border border-indigo-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="">📚 Select Subject</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                </select>

                <button
                    onClick={releaseAllAdmits}
                    disabled={!selectedClass || !selectedSubject}
                    className={`rounded-xl font-semibold px-5 py-3 text-white transition-all ${!selectedClass || !selectedSubject
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105"
                        }`}
                >
                    🚀 Release Admit Cards
                </button>

            </div>

            {/* 📋 Table */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                <table className="w-full text-center">

                    <thead className="bg-indigo-500 text-white">
                        <tr>
                            <th>N</th>
                            <th className="p-3">Name</th>
                            <th>Email</th>
                            <th>ID</th>
                            <th>Class</th>
                            <th>subject</th>
                            <th>Payment</th>
                            <th>Admit Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="6" className="p-5 text-center">
                                    Loading...
                                </td>
                            </tr>
                        ) : filteredStudents.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="p-5 text-center text-gray-500">
                                    No students found
                                </td>
                            </tr>
                        ) : (

                            tableData.map((s, index) => {

                                const isPaid = s.payment_status === "success";
                                const isGranted = s.admit_permission === true;

                                return (
                                    <tr
                                        key={`${s.StudentId}-${s.currentSubject}`}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td>{index + 1}</td>
                                        <td className="p-3">{s.student_name}</td>
                                        <td>{s.email}</td>
                                        <td>{s.StudentId}</td>
                                        <td>{s.class}</td>
                                        <td>{s.currentSubject}</td>



                                        {/* 💳 Payment */}
                                        <td>
                                            <span className={`px-3 py-1 rounded-full text-sm ${isPaid
                                                ? "bg-green-200 text-green-800"
                                                : "bg-red-200 text-red-700"
                                                }`}>
                                                {isPaid ? "Paid" : "Not Paid"}
                                            </span>
                                        </td>

                                        {/* 🎫 Admit Status */}
                                        <td>
                                            <span className={`px-3 py-1 rounded-full text-sm ${isGranted
                                                ? "bg-green-200 text-green-800"
                                                : "bg-gray-200 text-gray-700"
                                                }`}>
                                                {isGranted ? "Granted" : "Not Granted"}
                                            </span>
                                        </td>

                                        {/* ⚙️ Action */}
                                        <td className="flex justify-center">

                                            {!isPaid ? (
                                                <span className="text-red-500 text-sm">
                                                    Not Eligible
                                                </span>
                                            ) : (
                                                <button
                                                    disabled={updatingId === s.StudentId}
                                                    onClick={() =>
                                                        toggleAdmitPermission(
                                                            s.StudentId,
                                                            isGranted,
                                                            isPaid
                                                        )
                                                    }
                                                    className={`px-3 py-1 rounded text-white ${isGranted
                                                        ? "bg-red-500"
                                                        : "bg-green-500"
                                                        } ${updatingId === s.StudentId
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                        }`}
                                                >
                                                    {updatingId === s.StudentId
                                                        ? "Updating..."
                                                        : isGranted
                                                            ? "Revoke"
                                                            : "Grant"}
                                                </button>
                                            )}

                                        </td>

                                    </tr>
                                );
                            })
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}