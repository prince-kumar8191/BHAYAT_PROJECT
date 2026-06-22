import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {  FaSignOutAlt } from "react-icons/fa";

function CoordinatorDashboard() {
  const navigate = useNavigate();
  const [studentCount, setStudentCount] = useState(0);
  const [profile, setProfile] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem("CoordinatorEmail");

    axios
      .get(`${import.meta.env.VITE_API_URL}/coordinator/profile/${email}`)
      .then((res) => setProfile(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const referralCode = localStorage.getItem("CoordinatorReferralCode");

    if (!referralCode) return;

    axios
      .get(
        `${import.meta.env.VITE_API_URL}/coordinator/referrals/${referralCode}`
      )
      .then((res) => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.data || [];

        setStudentCount(data.length);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div
      className="min-h-screen text-white font-sans"
      style={{
        background:
          "linear-gradient(135deg, #140b2d, #1c1040, #26145a, #12071f)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* MOBILE TOP BAR */}
      <div className="md:hidden flex justify-between items-center p-4 bg-black/30 backdrop-blur-lg relative z-50">
        <h2 className="font-bold">Coordinator</h2>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-2xl"
        >
          {sidebarOpen ? "✖" : "☰"}
        </button>
      </div>

      <div className="flex min-h-screen relative z-10">
        {/* SIDEBAR */}
        <div
          className={`
            fixed md:static top-0 left-0 h-full md:h-auto w-64 p-6 z-50
            transition-transform duration-300
            ${sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
            }
          `}
          style={{
            background: "rgba(255,255,255,0.07)",
            backdropFilter: "blur(18px)",
            borderRight: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <h2 className="text-3xl font-extrabold mb-8">Coordinator</h2>

          <ul className="space-y-4">
            <li style={activeNavStyle}>🏠 Dashboard</li>

            <li>
              <Link to="/Coordinator_profile" style={navItemStyle}>
                👤 My Profile
              </Link>
            </li>

            <li style={navItemStyle}>🏫 Schools</li>

            <li>
              <Link to="/Cor_student" style={navItemStyle}>
                👨‍🎓 Register Students
              </Link>
            </li>

            <li>
              <Link to="/Cor_signupstu" style={navItemStyle}>
                👨‍🎓 Signup Students
              </Link>
            </li>

            <li style={navItemStyle}>📋 Olympiad Registrations</li>

            <li style={navItemStyle}>📈 Reports</li>

          

            <Link to="/CoordinatorRefer" style={navItemStyle}>
              🤝 Refer & Earn
            </Link>


          
            <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
            className="flex items-center gap-3 w-full text-left p-3 rounded-xl bg-red-500/20 hover:bg-red-500/40"
          >
            <FaSignOutAlt className="text-red-400 text-lg" /> Logout
          </button>



          </ul>
        </div>

        {/* BACKDROP */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 md:hidden z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN AREA */}
        <div className="flex-1 flex flex-col w-full">
          {/* HEADER */}
          <div className="p-4 flex flex-wrap md:flex-nowrap justify-between items-center gap-4 bg-white/5 backdrop-blur-md">
            <h1 className="text-xl md:text-2xl font-bold">
              Welcome {profile.name || "Coordinator"}
            </h1>

            <div className="flex items-center gap-4 flex-wrap md:flex-nowrap justify-end w-full md:w-auto">
              <div className="text-right text-sm md:text-base max-w-[160px]">
                <p className="truncate">{profile.email}</p>
                <p className="truncate">{profile.mobile}</p>
              </div>

              {profile.photo ? (
                <img
                  src={
                    profile.photo.startsWith("data:image")
                      ? profile.photo
                      : `data:image/png;base64,${profile.photo}`
                  }
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-purple-500 flex items-center justify-center">
                  {profile.name?.charAt(0) || "C"}
                </div>
              )}
            </div>
          </div>

          {/* CONTENT */}
          <div className="p-8 w-full">
            <div className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[
                  {
                    title: "Assigned Task",
                    value: profile.task ? 1 : 0,
                    icon: "🏫",
                    color: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                    link: "/Cor_Task",
                  },
                  {
                    title: "Registered Students",
                    value: studentCount,
                    icon: "👨‍🎓",
                    color: "linear-gradient(135deg, #a855f7, #ec4899)",
                    link: "/Cor_student",
                  },
                  {
                    title: "Olympiad Registrations",
                    value: "-",
                    icon: "📋",
                    color: "linear-gradient(135deg, #7c3aed, #c084fc)",
                    link: "/register",
                  },
                  {
                    title: "Pending Approvals",
                    value: studentCount,
                    icon: "⏳",
                    color: "linear-gradient(135deg, #f472b6, #ef4444)",
                    link: "/Cor_student",
                  },
                  {
                    title: "view Exam",
                    value: "Upcoming",
                    icon: "📚",
                    color: "linear-gradient(135deg, #f472b6, #ef4444)",
                    link: "/view_exam",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    onClick={() => item.link && navigate(item.link)}
                    className="rounded-3xl p-6 cursor-pointer transition-all duration-300"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.22)",
                    }}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-gray-300">{item.title}</h3>

                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                        style={{ background: item.color }}
                      >
                        {item.icon}
                      </div>
                    </div>

                    <p className="text-4xl font-extrabold text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoordinatorDashboard;

/* STYLES SAME */
const navItemStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#f5eaff",
  backdropFilter: "blur(10px)",
  padding: "12px",
  borderRadius: "12px",
  display: "block",
};



const activeNavStyle = {
  background:
    "linear-gradient(90deg, rgba(168,85,247,0.22), rgba(236,72,153,0.18))",
  padding: "12px",
  borderRadius: "12px",
};



const logoutStyle = {
  background: "rgba(255,80,140,0.18)",
  padding: "12px",
  borderRadius: "12px",
  width: "100%",
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "600",



};