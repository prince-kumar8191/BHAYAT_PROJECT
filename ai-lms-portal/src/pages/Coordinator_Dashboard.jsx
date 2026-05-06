







// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// function CoordinatorDashboard() {
//   const navigate = useNavigate();
//   const [studentCount, setStudentCount] = useState(0);
//   const [profile, setProfile] = useState({});

//   useEffect(() => {
//     const email = localStorage.getItem("CoordinatorEmail");

//     axios
//       .get(`${import.meta.env.VITE_API_URL}/coordinator/profile/${email}`)
//       .then((res) => {
//         setProfile(res.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);

//   useEffect(() => {
//   const referralCode = localStorage.getItem("CoordinatorReferralCode");

//   if (!referralCode) {
//     console.log("Referral code not found");
//     return;
//   }

//   axios
//     .get(`${import.meta.env.VITE_API_URL}/coordinator/referrals/${referralCode}`)
//     .then((res) => {
//       console.log("Student Count API:", res.data);

//       // ⚠️ check response format
//       const data = Array.isArray(res.data)
//         ? res.data
//         : res.data.data || [];

//       setStudentCount(data.length);   // 🔥 MAIN LINE
//     })
//     .catch((err) => console.log(err));

// }, []);

//   return (
//     <div
//       className="min-h-screen text-white font-sans"
//       style={{
//         background:
//           "linear-gradient(135deg, #140b2d, #1c1040, #26145a, #12071f)",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* Animated Background Glow */}
//       <div
//         style={{
//           position: "absolute",
//           width: "340px",
//           height: "340px",
//           borderRadius: "50%",
//           background: "rgba(168,85,247,0.18)",
//           filter: "blur(120px)",
//           top: "-90px",
//           left: "-70px",
//           animation: "floatOne 8s ease-in-out infinite",
//           zIndex: 0,
//         }}
//       />
//       <div
//         style={{
//           position: "absolute",
//           width: "300px",
//           height: "300px",
//           borderRadius: "50%",
//           background: "rgba(236,72,153,0.16)",
//           filter: "blur(120px)",
//           bottom: "-60px",
//           right: "-50px",
//           animation: "floatTwo 9s ease-in-out infinite",
//           zIndex: 0,
//         }}
//       />
//       <div
//         style={{
//           position: "absolute",
//           width: "260px",
//           height: "260px",
//           borderRadius: "50%",
//           background: "rgba(99,102,241,0.16)",
//           filter: "blur(120px)",
//           top: "35%",
//           right: "18%",
//           animation: "floatThree 10s ease-in-out infinite",
//           zIndex: 0,
//         }}
//       />

//       <div className="flex min-h-screen relative z-10">
//         {/* SIDEBAR */}
//         <div
//           className="w-64 text-white p-6"
//           style={{
//             background: "rgba(255,255,255,0.07)",
//             backdropFilter: "blur(18px)",
//             borderRight: "1px solid rgba(255,255,255,0.12)",
//             boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
//           }}
//         >
//           <h2
//             className="text-3xl font-extrabold mb-8"
//             style={{
//               background: "linear-gradient(90deg, #c084fc, #e879f9, #818cf8)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//             }}
//           >
//             Coordinator
//           </h2>

//           <ul className="space-y-4">
//             <li
//               className="p-3 rounded-2xl font-semibold cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={activeNavStyle}
//             >
//               🏠 Dashboard
//             </li>

//             <li>
//               <Link
//                 to="/Coordinator_profile"
//                 className="block p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//                 style={navItemStyle}
//               >
//                 👤 My Profile
//               </Link>
//             </li>

//             <li
//               className="p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={navItemStyle}
//             >
//               🏫 Schools
//             </li>

//             <li>
//               <Link
//                 to="/Cor_student"
//                 className="block p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//                 style={navItemStyle}
//               >
//                 👨‍🎓 Students
//               </Link>
//             </li>

//             <li
//               className="p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={navItemStyle}
//             >
//               📋 olympiad Registrations
//             </li>

//             <li
//               className="p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={navItemStyle}
//             >
//               📈 Reports
//             </li>

//             <li
//               className="p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={navItemStyle}
//             >
//               🔔 Notifications
//             </li>

//             <Link
//               to="/CoordinatorRefer"
//               className="block p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={navItemStyle}
//             >
//               🤝 Refer & Earn
//             </Link>

//             <li
//               className="p-3 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1"
//               style={logoutStyle}
//             >
//               🔓➡️ Logout
//             </li>
//           </ul>
//         </div>

//         {/* MAIN AREA */}
//         <div className="flex-1 flex flex-col">
//           {/* TOP HEADER */}
//           <div
//             className="p-4 flex justify-between items-center"
//             style={{
//               background: "rgba(255,255,255,0.05)",
//               backdropFilter: "blur(14px)",
//               borderBottom: "1px solid rgba(255,255,255,0.1)",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
//             }}
//           >
//             <h1
//               className="text-2xl font-bold"
//               style={{
//                 background:
//                   "linear-gradient(90deg, #ffffff, #e9d5ff, #f0abfc, #c4b5fd)",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//               }}
//             >
//               Welcome {profile.name || "Coordinator"}
//             </h1>

//             <div className="flex items-center gap-6">
//               <button
//                 className="text-xl w-12 h-12 rounded-2xl transition-all duration-300 hover:scale-105"
//                 style={{
//                   background: "rgba(255,255,255,0.08)",
//                   border: "1px solid rgba(255,255,255,0.12)",
//                   boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
//                 }}
//               >
//                 🔔
//               </button>

//               <div className="text-right">
//                 <p className="text-sm text-fuchsia-200">Coordinator ID</p>
//                 <p className="font-bold text-violet-300 text-lg">
//                   {profile.coordinatorId || "N/A"}
//                 </p>

//                 <p className="text-gray-300 text-sm">{profile.email}</p>
//                 <p className="text-gray-300 text-sm">{profile.mobile}</p>
//               </div>

//               {profile.photo ? (
//                 <img
//                   src={
//                     profile.photo.startsWith("data:image")
//                       ? profile.photo
//                       : `data:image/png;base64,${profile.photo}`
//                   }
//                   alt="profile"
//                   className="w-12 h-12 rounded-full object-cover border"
//                   style={{
//                     border: "2px solid rgba(192,132,252,0.45)",
//                     boxShadow: "0 0 20px rgba(192,132,252,0.25)",
//                   }}
//                 />
//               ) : (
//                 <div
//                   className="w-12 h-12 text-white flex items-center justify-center rounded-full font-bold text-lg"
//                   style={{
//                     background:
//                       "linear-gradient(135deg, #a855f7, #ec4899, #6366f1)",
//                     color: "#fff",
//                     boxShadow: "0 0 20px rgba(192,132,252,0.28)",
//                   }}
//                 >
//                   {profile.name ? profile.name.charAt(0) : "C"}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* CONTENT */}
//           <div className="p-8 overflow-y-auto">
//             {/* STATS */}
//             <div className="grid md:grid-cols-4 gap-6 mb-10">
//               {[
//                 {
//                   title: "Assigned Task",
//                  value: profile.task ? 1 : 0,  // 🔥 main line
//                   icon: "🏫",
//                   color: "linear-gradient(135deg, #8b5cf6, #6366f1)",
//                   link: "/Cor_Task"
                  
//                 },
//                 {
//                   title: "Registered Students",
//                   value: studentCount,
//                   icon: "👨‍🎓",
//                   color: "linear-gradient(135deg, #a855f7, #ec4899)",
//                   link: "/Cor_student"
//                 },
//                 {
//                   title: "Olympiad Registrations",
//                   icon: "📋",
//                   color: "linear-gradient(135deg, #7c3aed, #c084fc)",
//                   link: "/register"
//                 },
//                 {
//                   title: "Pending Approvals",
//                   value: studentCount,
//                   icon: "⏳",
//                   color: "linear-gradient(135deg, #f472b6, #ef4444)",
//                   link: "/Cor_student"



//                 },
//               ].map((item, i) => (
//                 <div
//                   key={i}
//                   onClick={() => item.link && navigate(item.link)}
//                   className="rounded-3xl p-6 transition-all duration-300"
//                   style={{
//                     background: "rgba(255,255,255,0.08)",
//                     backdropFilter: "blur(16px)",
//                     border: "1px solid rgba(255,255,255,0.12)",
//                     boxShadow: "0 20px 40px rgba(0,0,0,0.22)",
//                     animation: `fadeUp 0.7s ease ${i * 0.1}s both`,
//                     cursor: "pointer",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.transform =
//                       "translateY(-8px) scale(1.02)";
//                     e.currentTarget.style.boxShadow =
//                       "0 25px 50px rgba(192,132,252,0.18)";
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.transform =
//                       "translateY(0) scale(1)";
//                     e.currentTarget.style.boxShadow =
//                       "0 20px 40px rgba(0,0,0,0.22)";
//                   }}
//                 >
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-gray-300">{item.title}</h3>
//                     <div
//                       className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
//                       style={{
//                         background: item.color,
//                         boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//                       }}
//                     >
//                       {item.icon}
//                     </div>
//                   </div>
//                   <p className="text-4xl font-extrabold text-white">
//                     {item.value}
//                   </p>
//                 </div>
//               ))}
//             </div>

             
//           </div>
//         </div>
//       </div>

//       {/* Internal Styles */}
//       <style>{`
//         @keyframes fadeUp {
//           from {
//             opacity: 0;
//             transform: translateY(25px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes floatOne {
//           0%, 100% {
//             transform: translateY(0px) translateX(0px);
//           }
//           50% {
//             transform: translateY(20px) translateX(15px);
//           }
//         }

//         @keyframes floatTwo {
//           0%, 100% {
//             transform: translateY(0px) translateX(0px);
//           }
//           50% {
//             transform: translateY(-20px) translateX(-15px);
//           }
//         }

//         @keyframes floatThree {
//           0%, 100% {
//             transform: translateY(0px) translateX(0px);
//           }
//           50% {
//             transform: translateY(18px) translateX(-12px);
//           }
//         }

//         ::-webkit-scrollbar {
//           width: 10px;
//           height: 10px;
//         }

//         ::-webkit-scrollbar-track {
//           background: rgba(255,255,255,0.05);
//           border-radius: 10px;
//         }

//         ::-webkit-scrollbar-thumb {
//           background: linear-gradient(180deg, #a855f7, #ec4899, #6366f1);
//           border-radius: 10px;
//         }

//         ::-webkit-scrollbar-thumb:hover {
//           background: linear-gradient(180deg, #c084fc, #f472b6, #818cf8);
//         }
//       `}</style>
//     </div>
//   );
// }

// export default CoordinatorDashboard;

// // ================= EXTRA STYLES =================

// const navItemStyle = {
//   background: "rgba(255,255,255,0.05)",
//   border: "1px solid rgba(255,255,255,0.08)",
//   color: "#f5eaff",
//   backdropFilter: "blur(10px)",
// };

// const activeNavStyle = {
//   background:
//     "linear-gradient(90deg, rgba(168,85,247,0.22), rgba(236,72,153,0.18), rgba(99,102,241,0.18))",
//   border: "1px solid rgba(255,255,255,0.12)",
//   color: "#fff",
//   boxShadow: "0 10px 25px rgba(192,132,252,0.16)",
// };

// const logoutStyle = {
//   background:
//     "linear-gradient(90deg, rgba(255,80,140,0.18), rgba(255,0,100,0.12))",
//   border: "1px solid rgba(255,255,255,0.08)",
//   color: "#fff",
//   backdropFilter: "blur(10px)",
// };

// const glassCardStyle = {
//   background: "rgba(255,255,255,0.08)",
//   backdropFilter: "blur(16px)",
//   border: "1px solid rgba(255,255,255,0.12)",
//   boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
// };

// const tableRowStyle = {
//   borderBottom: "1px solid rgba(255,255,255,0.08)",
//   background: "rgba(255,255,255,0.02)",
// };


















import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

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
      .get(`${import.meta.env.VITE_API_URL}/coordinator/referrals/${referralCode}`)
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
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          `}
          style={{
            background: "rgba(255,255,255,0.07)",
            backdropFilter: "blur(18px)",
            borderRight: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <h2 className="text-3xl font-extrabold mb-8">
            Coordinator
          </h2>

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
                👨‍🎓 Students
              </Link>
            </li>

            <li style={navItemStyle}>📋 Olympiad Registrations</li>

            <li style={navItemStyle}>📈 Reports</li>

            <li style={navItemStyle}>🔔 Notifications</li>

            <Link to="/CoordinatorRefer" style={navItemStyle}>
              🤝 Refer & Earn
            </Link>

            <li style={logoutStyle}>🔓 Logout</li>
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
        <div className="flex-1 flex flex-col md:ml-64 w-full">
          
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

          {/* CONTENT (FIXED ALIGNMENT) */}
          <div className="p-8 w-full flex justify-center">
            
            <div className="w-full max-w-7xl">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

                {[
                  {
                    title: "Assigned Task",
                    value: profile.task ? 1 : 0,
                    icon: "🏫",
                    color: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                    link: "/Cor_Task"
                  },
                  {
                    title: "Registered Students",
                    value: studentCount,
                    icon: "👨‍🎓",
                    color: "linear-gradient(135deg, #a855f7, #ec4899)",
                    link: "/Cor_student"
                  },
                  {
                    title: "Olympiad Registrations",
                    value: "-",
                    icon: "📋",
                    color: "linear-gradient(135deg, #7c3aed, #c084fc)",
                    link: "/register"
                  },
                  {
                    title: "Pending Approvals",
                    value: studentCount,
                    icon: "⏳",
                    color: "linear-gradient(135deg, #f472b6, #ef4444)",
                    link: "/Cor_student"
                  },
                   {
                    title: "view Exam",
                    
                    icon: "📚",
                    color: "linear-gradient(135deg, #f472b6, #ef4444)",
                    link: "/view_exam"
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
};