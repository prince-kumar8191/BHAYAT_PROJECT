import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    FaUsers,
    FaSchool,
    FaPhone,
    FaEnvelope,
    FaUserGraduate,
    FaSearch,
} from "react-icons/fa";

export default function VolunteerReferrals() {

    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");

    const referralCode = localStorage.getItem("referralCode");

    useEffect(() => {
        fetchReferrals();
    }, []);

    useEffect(() => {

        const filtered = students.filter((student) => {

            const searchText = search.toLowerCase();

            return (
                student.student_name?.toLowerCase().includes(searchText) ||
                student.StudentId?.toLowerCase().includes(searchText) ||
                student.school_name?.toLowerCase().includes(searchText) ||
                student.email?.toLowerCase().includes(searchText)
            );

        });

        setFilteredStudents(filtered);

    }, [search, students]);

    const fetchReferrals = async () => {

        try {

            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/volunteer-referrals/${referralCode}`
            );

            setStudents(res.data.students);
            setFilteredStudents(res.data.students);
            setTotal(res.data.total_referrals);

        } catch (err) {
            console.log(err);
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-4 md:p-8">

            {/* HEADER */}
            <div className="bg-white shadow-xl rounded-3xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-5">

                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-indigo-700">
                        My Referrals
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Track all students registered using your referral code.
                    </p>
                </div>

                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-5 rounded-2xl shadow-lg text-center">

                    <div className="flex items-center justify-center gap-3">
                        <FaUsers size={28} />
                        <h2 className="text-2xl font-bold">
                            {total}
                        </h2>
                    </div>

                    <p className="mt-1 text-sm">
                        Total Referrals
                    </p>

                </div>

            </div>

            {/* SEARCH BAR */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-8">

                <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">

                    <FaSearch className="text-gray-500 mr-3" />

                    <input
                        type="text"
                        placeholder="Search by Name, ID, School, Email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-transparent outline-none w-full text-gray-700"
                    />

                </div>

            </div>

            {/* STUDENTS */}
            {
                filteredStudents.length === 0 ? (

                    <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

                        <h2 className="text-2xl font-bold text-gray-700">
                            No Students Found
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Try searching with another keyword.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {filteredStudents.map((student) => (

                            <div
                                key={student._id}
                                className="bg-white rounded-3xl shadow-xl p-6 hover:scale-105 transition duration-300 border border-gray-100"
                            >

                                {/* TOP */}
                                <div className="flex items-center gap-4 mb-5">

                                    <div className="bg-indigo-100 text-indigo-700 p-4 rounded-2xl">
                                        <FaUserGraduate size={28} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-gray-800">
                                            {student.student_name}
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            {student.StudentId}
                                        </p>
                                    </div>

                                </div>

                                {/* DETAILS */}
                                <div className="space-y-4 text-gray-700">

                                    <div className="flex items-center gap-3">
                                        <FaEnvelope className="text-purple-600" />
                                        <span className="break-all">
                                            {student.email}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <FaPhone className="text-green-600" />
                                        <span>
                                            {student.student_phone}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <FaSchool className="text-pink-600" />
                                        <span>
                                            {student.school_name}
                                        </span>
                                    </div>

                                </div>

                                {/* FOOTER */}
                                <div className="mt-6 flex justify-between items-center flex-wrap gap-3">

                                    <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
                                        Class {student.class}
                                    </span>

                                    <span
                                        className={`px-4 py-2 rounded-full text-sm font-semibold ${student.payment_status === "success"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {student.payment_status}
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )
            }

        </div>

    );
}