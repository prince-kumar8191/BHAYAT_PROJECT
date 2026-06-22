


import { Link } from "react-router-dom";
import { useState } from "react";
import {
    FaUser, FaBook, FaChartBar, FaMoneyBill, FaSignOutAlt,
    FaClipboardList, FaCertificate, FaBars, FaTimes,
    FaBell, FaSearch
} from "react-icons/fa";

export default function StudentDashboard() {

    const [menuOpen, setMenuOpen] = useState(false);

    const studentData = JSON.parse(localStorage.getItem("student") || "{}");

    const name = studentData?.name || "Student";

    const StudentId =
        studentData?.StudentId ||
        studentData?.studentId ||
        localStorage.getItem("studentId") ||
        "";

    const profilePhoto = studentData?.photo
        ? `${import.meta.env.VITE_API_URL}${studentData.photo}`
        : "https://www.w3schools.com/howto/img_avatar.png";

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-[#0f0c29] via-[#1a0b2e] to-[#090014] text-white relative overflow-hidden">

            {/* Glow */}
            <div className="absolute w-[400px] h-[400px] bg-pink-500/30 blur-[120px] top-[-100px] left-[-100px]"></div>
            <div className="absolute w-[400px] h-[400px] bg-blue-500/30 blur-[120px] bottom-[-100px] right-[-100px]"></div>

            {/* SIDEBAR */}
            <div className={`fixed md:relative top-0 left-0 h-full w-64 bg-white/10 backdrop-blur-2xl border-r border-white/20 z-50 transform transition-transform duration-300
            ${menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>

                <div className="p-6 text-2xl font-bold border-b border-white/20 flex justify-between items-center">
                    🎓 Student
                    <button onClick={() => setMenuOpen(false)} className="md:hidden text-xl">
                        <FaTimes />
                    </button>
                </div>

                <nav className="p-4 space-y-2 text-sm">

                    <a className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-pink-500/30 to-blue-500/30">
                        🏠 Dashboard
                    </a>

                    <Link to="/StudentProfile" className="flex items-center gap-3 p-3 rounded-xl hover:bg-pink-500/20">
                        <FaUser className="text-pink-400 text-lg" /> My Profile
                    </Link>

                    <Link to="/ExamInstructions" className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-500/20">
                        <FaBook className="text-blue-400 text-lg" /> Olympiad Exams
                    </Link>

                    <Link to="/MockStart" className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-500/20">
                        📝 Mock Tests
                    </Link>

                    <Link to="/PYQS_Download_Pages" className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-500/20">
                        📝 PYQ
                    </Link>


                    <Link to="/register" className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-500/20">
                        🎯 Register Now
                    </Link>



                    <Link to={`/SkillExamLogin`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-500/20">
                        🧠 Skill Test Login
                    </Link>

                    <Link to={`/Skill_Result/${StudentId}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-500/20">
                        📊 Skill Test Result
                    </Link>

                    <Link to="/Student_paid_unpaid" className="flex items-center gap-3 p-3 rounded-xl hover:bg-yellow-500/20">
                        <FaMoneyBill className="text-yellow-400 text-lg" />Payment Status
                    </Link>

                    <Link to="/BenefitPay" className="flex items-center gap-3 p-3 rounded-xl hover:bg-pink-500/20">
                        💰 Benefit and Pay
                    </Link>

                    <Link to="/StudentRefer" className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-500/20">
                        🤝 Refer & Earn
                    </Link>

                    <button
                        onClick={() => {
                            localStorage.clear();
                            window.location.href = "/login";
                        }}
                        className="flex items-center gap-3 w-full text-left p-3 rounded-xl bg-red-500/20 hover:bg-red-500/40"
                    >
                        <FaSignOutAlt className="text-red-400 text-lg" /> Logout
                    </button>

                </nav>
            </div>

            {/* Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* MAIN */}
            <div className="flex-1 flex flex-col">

                {/* TOPBAR */}
                <div className="flex justify-between items-center p-4 border-b border-white/20 bg-white/10 backdrop-blur-xl">

                    <button onClick={() => setMenuOpen(true)} className="text-xl md:hidden">
                        <FaBars />
                    </button>

                    <div className="hidden md:flex items-center bg-white/10 px-4 py-2 rounded-xl border border-white/20">
                        <FaSearch className="mr-2 text-pink-300 text-lg" />
                        <input
                            type="text"
                            placeholder="Search exams..."
                            className="bg-transparent outline-none text-sm"
                        />
                    </div>

                    <div className="flex items-center gap-4">

                        <FaBell className="text-lg text-blue-300" />

                        <div className="text-right">
                            <p className="text-xs opacity-70">Student ID</p>
                            <p className="font-bold text-pink-400">{StudentId || "N/A"}</p>
                        </div>

                        <img
                            src={profilePhoto}
                            alt="profile"
                            className="w-10 h-10 rounded-full border-2 border-pink-400"
                        />
                    </div>
                </div>

                {/* CONTENT */}
                <div className="p-4 md:p-8">

                    <h1 className="text-2xl md:text-3xl font-bold mb-6">
                        Welcome <span className="text-pink-400">{name}</span>
                    </h1>

                    {/* TOP CARDS */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
                        {[
                            { title: "Registered Exams", value: "00" },
                            { title: "Mock Tests Completed", value: "00" },
                            { title: "Best Score", value: "00%" },
                            { title: "Certificates Earned", value: "00" }
                        ].map((card, i) => (
                            <div
                                key={i}
                                className="bg-white/10 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/20 text-center hover:scale-105 transition h-[170px] flex flex-col justify-center"
                            >
                                <p className="text-sm md:text-xl opacity-80 mb-4 font-medium">
                                    {card.title}
                                </p>

                                <h2 className="text-3xl md:text-5xl font-bold text-blue-300">
                                    {card.value}
                                </h2>
                            </div>
                        ))}
                    </div>

                    {/* ACTIONS */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition">
                            {StudentId ? (
                                <Link to={`/Admitcard/${StudentId}`}>🎫 Admit Card</Link>
                            ) : <p>Loading...</p>}
                        </div>

                        <Link to="/view_exam">
                            <div
                                className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition cursor-pointer"
                            >
                                📅 View Exams
                            </div>
                        </Link>

                        <Link to="/Skill_Stu_Show">
                            <div
                                className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition cursor-pointer"
                            >
                                📅 View Skill Exams
                            </div>
                        </Link>

                        <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition">
                            {StudentId ? (
                                <Link to={`/ResultPage/${StudentId}`}>📊 Results</Link>
                            ) : <p>Loading...</p>}
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition">
                            {StudentId ? (
                                <Link to={`/Omr_View/${StudentId}`}>📝 OMR</Link>
                            ) : <p>Loading...</p>}
                        </div>

                        {/* <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition">
                            {StudentId ? (
                                <Link to={`/certificate/${StudentId}`} className="flex items-center gap-2 justify-center">
                                    <FaCertificate className="text-yellow-400 text-2xl" />
                                    <span>Certificate</span>
                                </Link>
                            ) : <p>Loading...</p>}
                        </div> */}

                        <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition">
                            {StudentId ? (
                                <Link to={`/certificate/${StudentId}/${studentData.subject}`}>
                                    🏅 Certificate
                                </Link>
                            ) : <p>Loading...</p>}
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 text-center flex items-center justify-center h-[100px] hover:scale-105 transition">
                            {StudentId ? (
                                <Link to={`/School_certificate/${StudentId}`}>🏅 Skill Certificate</Link>
                            ) : <p>Loading...</p>}
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}