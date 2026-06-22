import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {  FaSignOutAlt } from "react-icons/fa";
import axios from "axios";

export default function VolunteerDashboard() {
  const navigate = useNavigate();
  const [volunteerID, setVolunteerID] = useState("");
  const [profile, setProfile] = useState({});

  const email = localStorage.getItem("VolunteerEmail");

  const getLocalData = () => {
    try {
      return JSON.parse(localStorage.getItem(`volunteer_${email}`)) || {};
    } catch {
      return {};
    }
  };

  useEffect(() => {
    if (!email) return;

    const localData = getLocalData();

    if (Object.keys(localData).length > 0) {
      setProfile(localData);
      setVolunteerID(localData.volunteerId);
    }

    axios
      .get(`${import.meta.env.VITE_API_URL}/volunteer/profile/${email}`)
      .then((res) => {
        const data = res.data;

        if (data && Object.keys(data).length > 0) {
          const mergedData = { ...localData, ...data };

          setProfile(mergedData);
          setVolunteerID(mergedData.volunteerId);

          localStorage.setItem(
            `volunteer_${email}`,
            JSON.stringify(mergedData)
          );
        }
      })
      .catch((err) => console.log(err));
  }, [email]);

  return (
    <div
      className="flex flex-col md:flex-row min-h-screen font-sans text-white"
      style={{
        background:
          "linear-gradient(135deg, #07111f, #0b1f36, #102944, #091829)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* glow */}
      <div
        style={{
          position: "absolute",
          width: "320px",
          height: "320px",
          borderRadius: "50%",
          background: "rgba(0,255,170,0.12)",
          filter: "blur(120px)",
          top: "-100px",
          left: "-60px",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background: "rgba(0,153,255,0.14)",
          filter: "blur(110px)",
          bottom: "-60px",
          right: "-40px",
          zIndex: 0,
        }}
      />

      {/* SIDEBAR */}
      <div
        className="w-full md:w-72 p-4 md:p-6 relative z-10"
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(16px)",
          borderRight: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Volunteer
        </h2>

        <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
          <li style={activeNavStyle} className="p-3 rounded-2xl">
            🏠 Dashboard
          </li>

          <Link to="/Volunteer_Profile" className="block p-3 rounded-2xl" style={navItemStyle}>
            👤 Profile
          </Link>

          <Link to="/Vol_student" className="block p-3 rounded-2xl" style={navItemStyle}>
          🤝UnPaid student
          </Link>

          <Link to="/volunteer_ref_paid" className="block p-3 rounded-2xl" style={navItemStyle}>
            🤝Paid student
          </Link>


          <li className="p-3 rounded-2xl" style={navItemStyle}>
            📈 Attendance Monitoring
          </li>

          <li className="p-3 rounded-2xl" style={navItemStyle}>
            📊 Results Support
          </li>

          <li className="p-3 rounded-2xl" style={navItemStyle}>
            ⚠️ Report Issue
          </li>

          <Link to="/Vol_Task" className="block p-3 rounded-2xl" style={navItemStyle}>
            📝 Tasks
          </Link>

          <Link to="/view_exam" className="block p-3 rounded-2xl" style={navItemStyle}>
            📝 View Exam
          </Link>

          


          <Link to="/VolunteerRefer" className="block p-3 rounded-2xl" style={navItemStyle}>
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

      {/* MAIN */}
      <div className="flex-1 flex flex-col relative z-10">

        {/* TOPBAR */}
        <div className="p-3 md:p-4 flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-start md:items-center"
          style={{
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(14px)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h1 className="text-lg md:text-2xl font-bold">
            Welcome {profile.name || "Volunteer"}
          </h1>

          <div className="flex flex-wrap items-center gap-3 md:gap-6">
            <span className="px-3 md:px-4 py-2 rounded-2xl text-xs md:text-sm"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              Volunteer ID : {volunteerID || "N/A"}
            </span>

            <button className="w-10 md:w-12 h-10 md:h-12 rounded-2xl">
              🔔
            </button>

            
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-4 md:p-8 overflow-y-auto">

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-10">
            {[
              {
                title: "Assigned Tasks",
                value: profile.task ? 1 : 0,
                icon: "📝",
                color: "linear-gradient(135deg, #3f51b5, #2196f3)",
                link: "/Vol_Task",
              },

              {
                title: "Students Verified",
                value: "-",
                icon: "✅",
              },
              {
                title: "Attendance Marked",
                value: "-",
                icon: "📈",
              },
              {
                title: "Issues Reported",
                value: "-",
                icon: "⚠️",
              },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => item.link && navigate(item.link)}
                className="p-5 md:p-6 rounded-3xl cursor-pointer"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <h3 className="text-sm md:text-base">{item.title}</h3>
                <p className="text-2xl md:text-4xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>

          {/* QUICK ACTIONS (FULL FIXED) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-10">

            {[

              { title: "Verify Students", icon: "🧾", subtitle: "Verify student identity" },
              { title: "Mark Attendance", icon: "📋", subtitle: "Record attendance" },
              { title: "Report Issue", icon: "🚨", subtitle: "Submit report" },

            ].map((item, i) => (
              <button
                key={i}
                className="p-5 md:p-6 rounded-3xl text-left"
                style={quickCardStyle}
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="text-base md:text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.subtitle}</p>
              </button>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

// styles same (UNCHANGED)
const navItemStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
};

const activeNavStyle = {
  background: "rgba(0,245,160,0.2)",
};

const logoutStyle = {
  background: "rgba(244,67,54,0.15)",
};

const quickCardStyle = {
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.12)",
};