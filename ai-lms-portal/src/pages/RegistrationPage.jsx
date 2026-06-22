


import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import logo from "../assets/logo.png";


// ---------------------- Razorpay dynamic loader ----------------------
const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });

};

const BASE_URL = `${import.meta.env.VITE_API_URL}`;

export default function OlympiadForm() {
  const navigate = useNavigate();

  
  const [states, setStates] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [showAwards, setShowAwards] = useState(false);
  const [searchParams] = useSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const [user, setUser] = useState({});



  const ref = searchParams.get("ref");
  console.log(ref);
  const classOptions = ["6", "7", "8", "9", "10", "11", "12"];

  // const subjectOptions = ["Mathematics", "Science"];

  const affiliationOptions = {
    School: ["CBSE", "ICSE", "State Board", "IB", "Cambridge"],
    College: ["UGC", "AICTE", "Autonomous", "NAAC"],
    University: ["UGC Recognized", "AICTE", "NAAC", "Deemed"],
  };

  const [formData, setFormData] = useState({
    student_name: "",
    gender: "",
    dob: "",
    class: "",
    subject: [],
    roll_no: "",
    StudentId: "",
    category: "",
    email: "",
    student_phone: "",
    father_name: "",
    mother_name: "",
    parent_phone: "",
    institution_type: "",
    school_name: "",
    institution_code: "",
    affiliation: "",
    principal_name: "",
    coordinator_name: "",
    school_email: "",
    school_phone: "",
    school_address: "",
    state: "",
    city: "",
    pincode: "",
    referredBy: "",
  });

  // ---------------- LOGIN CHECK ----------------
  useEffect(() => {
    const student = JSON.parse(localStorage.getItem("student"));
    const coordinator = JSON.parse(localStorage.getItem("coordinator"));
    const volunteer = JSON.parse(localStorage.getItem("volunteer"));
    const school = JSON.parse(localStorage.getItem("school"));

    if (student) {
      setIsLoggedIn(true);
      setRole("student");
      setUser(student);
    } else if (coordinator) {
      setIsLoggedIn(true);
      setRole("coordinator");
      setUser(coordinator);
    } else if (volunteer) {
      setIsLoggedIn(true);
      setRole("volunteer");
      setUser(volunteer);
    } else if (school) {
      setIsLoggedIn(true);
      setRole("school");
      setUser(school);
    }
  }, []);

  // ---------------------- NAVIGATION ----------------------
  const goToHome = () => navigate("/");
  const goToAbout = () => navigate("/about");
  const goToOlympiads = () => navigate("/olympiads");
  const goToScholarship = () => navigate("/scholarship");
  const goToLogin = () => navigate("/login");
  const goToSignup = () => navigate("/signup");

  // ---------------------- Referral Code ----------------------
  
  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref");

  const student = JSON.parse(localStorage.getItem("student"));

  setFormData((prev) => ({
    ...prev,
    referredBy: ref || student?.referredBy || "",
  }));
}, []);
  // ---------------------- States fetch ----------------------
  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries/states", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ country: "India" }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data?.data?.states) {
          setStates(data.data.states);
        }
      });
  }, []);

  // ---------------------- Auto Fill ----------------------
  useEffect(() => {
    const student = JSON.parse(localStorage.getItem("student"));
    console.log("Student Data => ", student);

    if (student) {
      setFormData((prev) => ({
        ...prev,
        student_name: student.name || "",
        email: student.email || "",
        gender: student.gender || "",
        student_phone: student.phone || "",
        class: (student.student_class || "")
          .replace("Class ", ""),
        subject: student.Subject || "",
        dob: student.dob || "",
        StudentId: student.StudentId || "",
        father_name: student.father_name || "",
        school_email: student.school_email || "",
        mother_name: student.mother_name || "",
        parent_phone: student.parents_mobile || "",
        institution_type: student.institution_type || "",
        school_name: student.school_name || "",
        institution_code: student.school_code || "",
        affiliation: student.affiliation || "",
        principal_name: student.principal_name || "",
        coordinator_name: student.coordinator_name || "",
        school_email: student.school_email || "",
        school_phone: student.school_phone || "",
        school_address: student.school_address || "",

        state: student.state || "",
        city: student.city || "",
        pincode: student.pincode || "",
        referredBy: student.referredBy || "",



      }));
    }
  }, []);




  const getSubjectOptions = () => {
    if (["6", "7", "8", "9", "10"].includes(formData.class)) {
      return ["Mathematics", "Science"];
    }

    if (["11", "12"].includes(formData.class)) {
      return ["PCM", "PCB"];
    }

    return [];
  };

  const subjectOptions = getSubjectOptions();

  // ---------------------- Handlers ----------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "class" ? { subject: [] } : {}),
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: false,
    }));
  };

  const handlePincodeChange = async (e) => {
    const pin = e.target.value;

    // only numbers allow
    if (!/^\d*$/.test(pin)) return;

    setFormData((prev) => ({
      ...prev,
      pincode: pin,
    }));

    // clear fields if less than 6 digits
    if (pin.length < 6) {
      setFormData((prev) => ({
        ...prev,
        city: "",
        state: "",
      }));
      return;
    }

    try {
      const res = await fetch("/data.json");

      const data = await res.json();

      // actual array
      const allData = data.Sheet1;

      console.log(allData);

      // find pincode
      const matched = allData.find(
        (item) => String(item.Pincode) === pin
      );

      console.log("Matched:", matched);

      if (matched) {
        const district = matched.District
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase());

        const state = matched.State
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase());

        setFormData((prev) => ({
          ...prev,
          city: district,
          state: state,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          city: "",
          state: "",
        }));
      }
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const validate = () => {
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      if (key === "referredBy") return;

      if (!formData[key]) {
        newErrors[key] = true;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      alert("⚠️ Please fill all required fields!");
      return false;
    }

    return true;
  };

  // ---------------------- Payment ----------------------
  const payNow = async (studentId) => {
    const resScript = await loadRazorpay();

    if (!resScript) {
      alert("Razorpay SDK failed to load.");
      return;
    }

    try {
      const subjectCount = formData.subject.length || 1;
      const amountInPaise = subjectCount * 1 * 100;

      const res = await fetch(`${BASE_URL}/create-order`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          amount: amountInPaise,
        }),
      });

      const order = await res.json();

      if (!order.id) {
        alert("Order creation failed ❌");
        return;
      }

      const options = {
        key: "rzp_live_SF6LUag8RAirKb",
        amount: order.amount,
        currency: "INR",
        order_id: order.id,

        name: "Olympiad Portal",
        description: "Registration Fee",

        prefill: {
          name: formData.student_name,
          email: formData.email,
          contact: formData.student_phone,
        },

        handler: async function (response) {
          const verifyRes = await fetch(`${BASE_URL}/verify-payment`, {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
              signature: response.razorpay_signature,
            }),
          });

          const data = await verifyRes.json();

          if (data.status === "success") {
            alert("Payment Successful ✅");

            await fetch(`${BASE_URL}/update-payment`, {
              method: "POST",

              headers: {
                "Content-Type": "application/json",
              },

              body: JSON.stringify({
                studentId,
                status: "success",
                paymentId: response.razorpay_payment_id,
              }),
            });

            navigate("/success");
          } else {
            alert("Verification Failed ❌");
            navigate("/Failed");
          }
        },

        theme: {
          color: "#06b6d4",
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", async function () {
        await fetch(`${BASE_URL}/update-payment`, {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            studentId,
            status: "failed",
          }),
        });

        navigate("/Failed");
      });

      rzp.open();
    } catch (err) {
      console.log(err);
      alert("Payment Error ❌");
    }
  };

  // ---------------------- SUBMIT ----------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await axios.post(`${BASE_URL}/register`, {
        ...formData,
        referredBy: formData.referredBy || null,
      });

      const studentId = formData.StudentId;

      localStorage.setItem("studentId", studentId);

      await axios.post(`${BASE_URL}/update-payment`, {
        studentId,
        status: "pending",
      });

      // const pay = window.confirm(
      //   "Do you want to pay registration fee now?"
      const subjectCount = formData.subject.length || 1;
      const totalAmount = subjectCount * 1;

      const pay = window.confirm(
        `You have selected ${subjectCount} subject(s).\n\nRegistration Fee: ₹${totalAmount}\n\nDo you want to pay now?`
      );


      if (pay) {
        await payNow(studentId);
      } else {
        await axios.post(`${BASE_URL}/update-payment`, {
          studentId,
          status: "unsuccessful",
        });

        navigate("/");
      }
    } catch (err) {
      alert(err.response?.data?.error || "Server Error ❌");
      console.log(err);
    }
  };

  const input = (name) =>
    `w-full p-4 rounded-2xl border-2 outline-none transition-all duration-300 bg-white/80 backdrop-blur-md
    ${errors[name]
      ? "border-red-500 bg-red-50"
      : "border-cyan-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-200"
    }`;

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="bg-gradient-to-r from-cyan-100 via-pink-100 to-cyan-100 backdrop-blur-xl shadow-xl sticky top-0 z-[999] border-b border-white/40">
        <div className="flex justify-between items-center px-6 md:px-10 py-4">
          <div
            className="flex items-center gap-3 cursor-pointer hover:scale-105 transition"
            onClick={goToHome}
          >
            <img
              src={logo}
              alt="logo"
              className="h-12 scale-[2.2] origin-left"
            />
          </div>

          <div className="hidden md:flex items-center gap-6 font-semibold text-gray-700">
            <button onClick={goToHome}>Home</button>
            <button onClick={goToAbout}>About</button>
            <button onClick={goToOlympiads}>Olympiads</button>
            <button onClick={goToScholarship}>Scholarship</button>

            {isLoggedIn ? (
              <>
                <span className="bg-white px-4 py-2 rounded-full shadow">
                  👤 {user.name || role}
                </span>

                <button
                  onClick={() => navigate(`/${role}_Dashboard`)}
                  className="border-2 border-cyan-500 text-cyan-600 px-5 py-2 rounded-full hover:bg-cyan-500 hover:text-white transition"
                >
                  Dashboard
                </button>

                <button
                  onClick={() => {
                    localStorage.clear();
                    navigate("/login");
                  }}
                  className="border-2 border-pink-500 text-pink-500 px-5 py-2 rounded-full hover:bg-pink-500 hover:text-white transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={goToLogin}
                  className="border-2 border-cyan-500 text-cyan-600 px-5 py-2 rounded-full hover:bg-cyan-500 hover:text-white transition"
                >
                  Login
                </button>

                <button
                  onClick={goToSignup}
                  className="bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-5 py-2 rounded-full shadow-lg hover:scale-105 transition"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* MOBILE MENU */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 px-6 pb-6 bg-white/80 backdrop-blur-xl font-semibold">
            <button onClick={goToHome}>Home</button>
            <button onClick={goToAbout}>About</button>
            <button onClick={goToOlympiads}>Olympiads</button>
            <button onClick={goToScholarship}>Scholarship</button>

            <button onClick={goToLogin}>Login</button>
            <button onClick={goToSignup}>Sign Up</button>
          </div>
        )}
      </nav>

      {/* ================= FORM ================= */}
      <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-pink-100 to-cyan-50 p-6">
        <div className="max-w-6xl mx-auto bg-white/70 backdrop-blur-2xl rounded-[35px] shadow-2xl border border-white/40 p-8 md:p-12">

          <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-cyan-600 to-pink-600 bg-clip-text text-transparent mb-10">
            Olympiad Registration Form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-10">

            {/* STUDENT DETAILS */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-700 mb-6">
                Student Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  name="student_name"
                  placeholder="Student Name"
                  value={formData.student_name}
                  onChange={handleChange}
                  className={input("student_name")}
                />

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={input("gender")}
                >
                  <option value="">Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>

                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className={input("dob")}
                />

                <select
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  className={input("class")}
                >
                  <option value="">Class</option>

                  {classOptions.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>


                <input
                  name="roll_no"
                  placeholder="Roll No"
                  value={formData.roll_no}
                  onChange={handleChange}
                  className={input("roll_no")}
                />







                <div className={input("subject")}>
                  {!formData.class ? (
                    <span className="text-gray-500">Please select class first</span>
                  ) : ["11", "12"].includes(formData.class) ? (
                    <div className="flex gap-6">
                      {subjectOptions.map((s) => (
                        <label key={s} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="subjectGroup"
                            checked={formData.subject[0] === s}
                            onChange={() =>
                              setFormData((prev) => ({
                                ...prev,
                                subject: [s],
                              }))
                            }
                          />
                          <span>{s}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-6">
                      {subjectOptions.map((s) => (
                        <label key={s} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={formData.subject.includes(s)}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                subject: e.target.checked
                                  ? [...prev.subject, s]
                                  : prev.subject.filter((item) => item !== s),
                              }));
                            }}
                          />
                          <span>{s}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>








                <input
                  name="StudentId"
                  placeholder="Student ID"
                  value={formData.StudentId}
                  onChange={handleChange}
                  className={input("StudentId")}
                />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={input("category")}
                >
                  <option value="">Category</option>
                  <option>General</option>
                  <option>OBC</option>
                  <option>SC</option>
                  <option>ST</option>
                </select>

                <input
                  name="student_phone"
                  placeholder="Student Phone"
                  value={formData.student_phone}
                  onChange={handleChange}
                  className={input("student_phone")}
                />


                <input
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={input("email")}
                />
              </div>
            </div>

            {/* PARENT DETAILS */}
            <div>
              <h3 className="text-2xl font-bold text-pink-700 mb-6">
                Parent Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  name="father_name"
                  placeholder="Father Name"
                  onChange={handleChange}
                  value={formData.father_name}
                  className={input("father_name")}
                />

                <input
                  name="mother_name"
                  placeholder="Mother Name"
                  onChange={handleChange}
                  value={formData.mother_name}
                  className={input("mother_name")}
                />

                <input
                  name="parent_phone"
                  placeholder="Parent Phone"
                  onChange={handleChange}
                  value={formData.parent_phone}
                  className={input("parent_phone")}
                />
              </div>
            </div>

            {/* INSTITUTION DETAILS */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-700 mb-6">
                Institution Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <select
                  name="institution_type"
                  onChange={handleChange}
                  className={input("institution_type")}
                >
                  <option value="">Institution Type</option>
                  <option>School</option>
                  <option>College</option>
                  <option>University</option>
                </select>

                {formData.institution_type && (
                  <select
                    name="affiliation"
                    onChange={handleChange}
                    className={input("affiliation")}
                  >
                    <option value="">Affiliation</option>

                    {affiliationOptions[
                      formData.institution_type
                    ].map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                )}

                <input
                  name="school_name"
                  placeholder="Institution Name"
                  onChange={handleChange}
                  value={formData.school_name}
                  className={input("school_name")}
                />

                <input
                  name="institution_code"
                  placeholder="Institution Code"
                  onChange={handleChange}
                  value={formData.institution_code}
                  className={input("institution_code")}
                />

                <input
                  name="principal_name"
                  placeholder="Principal Name"
                  onChange={handleChange}
                  value={formData.principal_name}
                  className={input("principal_name")}
                />

                <input
                  name="coordinator_name"
                  placeholder="Coordinator Name"
                  onChange={handleChange}
                  className={input("coordinator_name")}
                />

                <input
                  name="school_email"
                  placeholder="Institution Email"
                  onChange={handleChange}
                  className={input("school_email")}
                />

                <input
                  name="school_phone"
                  placeholder="Institution Phone"
                  onChange={handleChange}
                  className={input("school_phone")}
                />
              </div>
            </div>

            {/* ADDRESS */}
            <div>
              <h3 className="text-2xl font-bold text-pink-700 mb-6">
                Address Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <select
                  name="state"
                  onChange={handleChange}
                  value={formData.state}
                  className={input("state")}
                >
                  <option value="">Select State</option>

                  {states.map((s, i) => (
                    <option key={i}>{s.name}</option>
                  ))}
                </select>

                <input
                  name="pincode"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={handlePincodeChange}
                  className={input("pincode")}
                />



                <input
                  name="city"
                  value={formData.city}
                  readOnly
                  className={input("city")}
                />


                <input
                  name="school_address"
                  placeholder="Full Address"
                  onChange={handleChange}
                  value={formData.school_address}
                  className={input("school_address")}
                />
              </div>
            </div>

            {/* REFERRAL */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-700 mb-6">
                Referral Code (Optional)
              </h3>

              <input
                name="referredBy"
                placeholder="Enter Referral Code"
                value={formData.referredBy}
                onChange={handleChange}
                className={input("referredBy")}
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-pink-500 text-white py-5 rounded-2xl text-xl font-bold shadow-xl hover:scale-[1.02] transition duration-300"
            >
              Submit Registration
            </button>

          </form>
        </div>
      </div>
    </>
  );
}