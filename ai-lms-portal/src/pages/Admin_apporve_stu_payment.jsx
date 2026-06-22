import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminStudents() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/admin/all-students`
      );

      setStudents(res.data.students || []);

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ APPROVE SCHOOL PAYMENT
  const handleApproveSchool = async (school_code) => {
    try {

      await axios.post(
        `${import.meta.env.VITE_API_URL}/admin/approve-school`,
        { school_code }

      );

      alert("✅ Payment Approved");

      fetchStudents();

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ GROUP SCHOOL WISE
  const grouped = students.reduce((acc, curr) => {

    const key = curr.school_code;

    if (!acc[key]) {
      acc[key] = {
        school_name: curr.school_name,
        school_code: curr.school_code,
        address: curr.address,
        students: []
      };
    }

    acc[key].students.push(curr);

    return acc;

  }, {});

  return (
    <div style={container}>

      <h1 style={heading}>🏫 Admin Payment Dashboard</h1>

      {Object.values(grouped).map((school, idx) => {

        // ✅ TOTALS
        const totalStudents = school.students.length;
        const totalFees = school.students.reduce((total, s) => {
          const subjectCount = Array.isArray(s.subject)
            ? s.subject.length
            : 1;

          return total + subjectCount * 299;
        }, 0);

        return (

          <div key={idx} style={schoolBox}>

            {/* ✅ SCHOOL INFO */}
            <div style={schoolHeader}>

              <h2 style={schoolTitle}>
                🏫 {school.school_name}
              </h2>

              <p style={schoolInfo}>
                📌 School Code: {school.school_code}
              </p>

              <p style={schoolInfo}>
                📍 Address: {school.address}
              </p>

              {/* ✅ TOTAL STUDENTS */}
              <p style={schoolInfo}>
                👨‍🎓 Total Students: {totalStudents}
              </p>

              {/* ✅ TOTAL FEES */}
              <p style={schoolInfo}>
                💰 Total Fees: ₹{totalFees}
              </p>

              <div style={{ marginTop: "10px" }}>

                <p style={schoolInfo}>
                  💳 Method:
                  {" "}
                  {school.students[0]?.payment_method || "N/A"}
                </p>

                {school.students[0]?.payment_details?.upi && (
                  <p style={schoolInfo}>
                    🔹 UPI ID:
                    {" "}
                    {school.students[0].payment_details.upi}
                  </p>
                )}

                {school.students[0]?.payment_details?.holder && (
                  <p style={schoolInfo}>
                    👤 Holder Name:
                    {" "}
                    {school.students[0].payment_details.holder}
                  </p>
                )}

                {school.students[0]?.payment_details?.bank_name && (
                  <p style={schoolInfo}>
                    🏦 Bank Name:
                    {" "}
                    {school.students[0].payment_details.bank_name}
                  </p>
                )}

                {school.students[0]?.payment_details?.ifsc && (
                  <p style={schoolInfo}>
                    🧾 IFSC Code:
                    {" "}
                    {school.students[0].payment_details.ifsc}
                  </p>
                )}

                {school.students[0]?.payment_details?.cheque && (
                  <p style={schoolInfo}>
                    📄 Cheque Number:
                    {" "}
                    {school.students[0].payment_details.cheque}
                  </p>
                )}

                {school.students[0]?.payment_details?.account && (
                  <p style={schoolInfo}>
                    💰 Account Number:
                    {" "}
                    {school.students[0].payment_details.account}
                  </p>
                )}

                {school.students[0]?.payment_details?.draft && (
                  <p style={schoolInfo}>
                    📝 Draft Number:
                    {" "}
                    {school.students[0].payment_details.draft}
                  </p>
                )}

              </div>


              <button
                onClick={() => handleApproveSchool(school.school_code)}
                style={approveBtn}
              >
                ✅ Approve Payment
              </button>

            </div>

            {/* ✅ TABLE */}
            <div style={tableWrapper}>

              <table style={table}>

                <thead>

                  <tr>
                    <th style={th}>Sr No</th>
                    <th style={th}>Student Name</th>
                    <th style={th}>Class</th>
                    <th style={th}>Email</th>
                    <th style={th}>Phone</th>
                    <th style={th}>Subject</th>
                    <th style={th}>Date</th>

                    <th style={th}>Status</th>
                  </tr>

                </thead>

                <tbody>

                  {school.students.map((s, i) => (

                    <tr key={i}>

                      <td style={td}>{i + 1}</td>

                      <td style={td}>{s.name}</td>

                      <td style={td}>{s.class}</td>

                      <td style={td}>{s.email}</td>

                      <td style={td}>{s.phone}</td>

                      {/* <td style={td}>{s.subject}</td> */}
                      <td style={td}>
                        {Array.isArray(s.subject)
                          ? s.subject.join(", ")
                          : s.subject}
                      </td>

                      {/* ✅ DATE */}
                      <td style={td}>

                        {s.created_at
                          ? new Intl.DateTimeFormat("en-GB", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric"
                          }).format(new Date(s.created_at))
                          : "N/A"}


                      </td>

                      {/* <td style={td}>
                        {s.payment_method || "N/A"}
                      </td> */}



                      {/* ✅ STATUS */}
                      <td style={td}>

                        <span
                          style={{
                            color:
                              // s.payment_status === "pending"
                              //   ? "#f59e0b"
                              //   : s.payment_status === "approved"
                              //     ? "#22c55e"
                              //     : "#ef4444",
                              s.payment_status === "pending"
                                ? "#f59e0b"
                                : s.payment_status === "approved" ||
                                  s.payment_status === "success" ||
                                  s.payment_status === "successful"
                                  ? "#22c55e"
                                  : "#ef4444",
                            fontWeight: "bold"
                          }}
                        >
                          {s.payment_status || "N/A"}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        );

      })}

      {/* ✅ NO DATA */}
      {students.length === 0 && (
        <div style={noData}>
          🚫 No Students Found
        </div>
      )}

    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  padding: "30px",
  background: "#020617",
  minHeight: "100vh",
  color: "white"
};

const heading = {
  textAlign: "center",
  marginBottom: "25px",
  fontSize: "30px"
};

const schoolBox = {
  border: "1px solid #334155",
  borderRadius: "14px",
  padding: "20px",
  marginBottom: "25px",
  background: "#0f172a"
};

const schoolHeader = {
  marginBottom: "20px",
  borderBottom: "1px solid #334155",
  paddingBottom: "15px"
};

const schoolTitle = {
  fontSize: "24px",
  fontWeight: "bold",
  marginBottom: "8px"
};

const schoolInfo = {
  fontSize: "16px",
  color: "#cbd5e1",
  marginTop: "5px"
};

const approveBtn = {
  marginTop: "15px",
  padding: "10px 20px",
  background: "green",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  color: "white",
  fontWeight: "bold",
  fontSize: "15px"
};

const tableWrapper = {
  width: "100%",
  overflowX: "auto"
};

const table = {
  width: "100%",
  minWidth: "1000px",
  borderCollapse: "collapse",
  background: "#1e293b"
};

const th = {
  padding: "12px",
  background: "#020617",
  borderBottom: "1px solid #334155",
  color: "white",
  whiteSpace: "nowrap"
};

const td = {
  padding: "10px",
  textAlign: "center",
  borderBottom: "1px solid #334155",
  color: "white",
  whiteSpace: "nowrap"
};

const noData = {
  textAlign: "center",
  marginTop: "50px",
  color: "#94a3b8",
  fontSize: "18px"
};
