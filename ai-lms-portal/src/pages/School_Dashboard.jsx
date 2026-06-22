import { useEffect, useState } from "react";
import {
  FaSignOutAlt
} from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

export default function SchoolDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [school, setSchool] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // FIX: data persist
    if (location.state) {
      setSchool(location.state);
      localStorage.setItem("school", JSON.stringify(location.state));
    } else {
      const stored = JSON.parse(localStorage.getItem("school") || "{}");
      setSchool(stored);
    }
  }, [location.state]);

  const handleLogout = () => {
    localStorage.removeItem("school");
    navigate("/login");
  };

  return (
    <div
      className="font-sans min-h-screen flex text-white"
      style={{
        background: "linear-gradient(135deg, #07111f, #0b1f36, #102944, #091829)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          background: "rgba(0,255,170,0.12)",
          filter: "blur(120px)",
          top: "-100px",
          left: "-60px",
          animation: "floatOne 7s ease-in-out infinite",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(0,153,255,0.14)",
          filter: "blur(120px)",
          bottom: "-80px",
          right: "-50px",
          animation: "floatTwo 8s ease-in-out infinite",
          zIndex: 0,
        }}
      />

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed md:relative top-0 left-0 h-full w-72 z-50 transform transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(16px)",
          borderRight: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        }}
      >
        <div
          className="p-6 text-3xl font-extrabold border-b flex justify-between items-center"
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            background: "linear-gradient(90deg, #00f5a0, #00d9ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          School Portal

          <button onClick={() => setMenuOpen(false)} className="md:hidden text-white">
            ✖
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-3">
          <a className="block p-3 rounded-2xl font-semibold" style={activeNavStyle}>
            🏠 Dashboard
          </a>

          <a
            onClick={() => navigate("/School_Profile", { state: school })}
            className="block p-3 rounded-2xl cursor-pointer"
            style={navItemStyle}
          >
            👤 Profile
          </a>

          <a
            onClick={() => navigate("/View_student_detail", { state: school })}
            className="block p-3 rounded-2xl cursor-pointer"
            style={navItemStyle}
          >
            📊 Find Student
          </a>

          <a className="block p-3 rounded-2xl" style={navItemStyle}>
            👨‍🎓 Students
          </a>

          <a
            onClick={() => navigate("/Student_payment_status")}
            className="block p-3 rounded-2xl cursor-pointer"
            style={navItemStyle}
          >
            📊 Student Payment Status
          </a>

          <a
            onClick={() => navigate("/Bulk_Registration")}
            className="block p-3 rounded-2xl cursor-pointer"
            style={navItemStyle}
          >
            📝 Bulk Registration
          </a>

          <a
            onClick={() => navigate("/view_exam")}
            className="block p-3 rounded-2xl cursor-pointer"
            style={navItemStyle}
          >
            📅 View Exams
          </a>


          <a
            onClick={() => navigate("/SchoolResult")}
            className="block p-3 rounded-2xl transition-all duration-300 hover:translate-x-1 cursor-pointer"
            style={navItemStyle}
          >
            📊 Results
          </a>

          <a className="block p-3 rounded-2xl" style={navItemStyle}>
            🏆 Certificates
          </a>

          {/* LOGOUT */}
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
            className="flex items-center gap-3 w-full text-left p-3 rounded-xl bg-red-500/20 hover:bg-red-500/40"
          >
            <FaSignOutAlt className="text-red-400 text-lg" /> Logout
          </button>
        </nav>
      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* TOPBAR */}
        <div
          className="p-4 flex justify-between items-center"
          style={{
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(14px)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <button onClick={() => setMenuOpen(true)} className="text-xl md:hidden">
            ☰
          </button>

          <input
            type="text"
            placeholder="Search students..."
            className="hidden md:block px-5 py-3 rounded-2xl w-80 outline-none text-white placeholder-gray-300"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          />

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-bold text-white text-lg">
                {school?.institutionName || "School Name"}
              </p>
              <p className="text-sm text-cyan-200">
                {school?.district || "District"}
              </p>
            </div>

            <button
              className="text-xl w-12 h-12 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              🔔
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-8 overflow-y-auto">
          <h1
            className="text-4xl font-extrabold mb-8"
            style={{
              background: "linear-gradient(90deg, #ffffff, #c7f9ff, #9dfcff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Welcome {school?.institutionName || "School"}
          </h1>

          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            {[
              { title: "Total Students", value: "00", icon: "👨‍🎓" },
              { title: "Registered in Olympiad", value: "00", icon: "📝" },
              { title: "Upcoming Exams", value: "00", icon: "🧪" },
              { title: "Certificates Earned", value: "00", icon: "🏆" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl transition-all duration-300"
                style={quickCardStyle}
              >
                <div className="flex justify-between items-center mb-4">
                  <p className="text-gray-300">{item.title}</p>
                  <div className="text-2xl">{item.icon}</div>
                </div>
                <h2 className="text-4xl font-extrabold text-white">{item.value}</h2>
              </div>
            ))}
          </div>

          {/* QUICK ACTIONS */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {[
              {
                title: "Download Bulk registration",
                subtitle: "Get Bulk registration form",
                icon: "📥",
                action: () =>
                  window.open(`${import.meta.env.VITE_API_URL}/download-registration-form`),
              },
              {
                title: "Download Template",
                subtitle: "Skill question template",
                icon: "📥",
                action: () => window.open("/Exam_question_template.xlsx"),
              },
              {
                title: "Upload Skill Test",
                subtitle: "Upload skill test excel file",
                icon: "⬆️",
                action: () => navigate("/Uploadfile"),
              },
              {
                title: "Achievement Certificates",
                subtitle: "Get achievement certificates",
                icon: "🏅",
                action: () => { },
              },
              {
                title: "view Exam",
                subtitle: "Upcoming View Olympiad Exam",
                icon: "📅",
                action: () => navigate("/view_exam"),
              },
              {
                title: "Add Skill Exam",
                subtitle: "Add Details Exam",
                icon: "📅",
                action: () => navigate("/Add_SkillExam"),
              },

              {
                title: "View Skill Exam",
                subtitle: "Upcoming Skill Exam",
                icon: "📅",
                action: () => navigate("/View_skill"),
              },



            ].map((item, i) => (
              <button
                key={i}
                onClick={item.action}
                className="rounded-3xl p-6 text-left transition-all duration-300"
                style={quickCardStyle}
              >
                <div className="text-2xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.subtitle}</p>
              </button>
            ))}
          </div>

          {/* TABLE SAME */}
        </div>
      </div>
    </div>
  );
}

// styles
const navItemStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#e5f7ff",
};

const activeNavStyle = {
  background: "linear-gradient(90deg, rgba(0,245,160,0.2), rgba(0,217,255,0.18))",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#fff",
};

const quickCardStyle = {
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(14px)",
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 15px 35px rgba(0,0,0,0.18)",
};





















