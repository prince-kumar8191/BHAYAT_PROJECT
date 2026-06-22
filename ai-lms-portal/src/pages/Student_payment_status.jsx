import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentsList() {

    const [students, setStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);

    const school_code = localStorage.getItem("school_code");
    const navigate = useNavigate();

    const [showPayment, setShowPayment] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("");
    const [form, setForm] = useState({
        upi: "",

        // BANK
        account: "",
        ifsc: "",
        holder: "",
        bank_name: "",

        // CHEQUE
        cheque: "",

        // DEMAND DRAFT
        draft: ""
    });

    useEffect(() => {
        fetchStudents();
    }, []);

    // ✅ FETCH STUDENTS
    const fetchStudents = async () => {

        try {

            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/school/all-students`,
                {
                    school_code
                }
            );

            setStudents(res.data.students || []);

        } catch (err) {

            console.log(err);
        }
    };

    // ✅ SINGLE SELECT
    const handleSelectStudent = (email) => {

        if (selectedStudents.includes(email)) {

            setSelectedStudents(
                selectedStudents.filter(
                    (e) => e !== email
                )
            );

        } else {

            setSelectedStudents([
                ...selectedStudents,
                email
            ]);
        }
    };

    // ✅ SELECT ALL
    const handleSelectAll = () => {

        const unpaidStudents = students.filter(
            (s) =>
                s.payment_status !== "success"
        );

        if (
            selectedStudents.length === unpaidStudents.length
        ) {

            setSelectedStudents([]);

        } else {

            const allEmails = unpaidStudents.map(
                (s) => s.email
            );

            setSelectedStudents(allEmails);
        }
    };

    // ✅ ALLOW STUDENTS
    const handlePayAll = async () => {

        try {

            if (
                selectedStudents.length === 0
            ) {

                alert(
                    "❌ Please select students"
                );

                return;
            }

            // ✅ CHECKBOX SELECT KARNE KE BAAD PENDING
            const updatedStudents = students.map((s) => {

                if (
                    selectedStudents.includes(
                        s.email
                    )
                ) {

                    return {
                        ...s,
                        payment_status: "pending"
                    };
                }

                return {
                    ...s,
                    payment_status:
                        s.payment_status || ""
                };
            });

            setStudents(updatedStudents);

            // ✅ PAYMENT BOX SHOW
            setShowPayment(true);

        } catch (err) {

            console.log(
                err.response?.data ||
                err.message
            );
        }
    };

    // ✅ FORM CHANGE
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]:
                e.target.value
        });
    };

    // ✅ SUBMIT PAYMENT
    const submitPayment = async () => {

        try {

            if (!paymentMethod) {

                alert(
                    "❌ Please select payment method"
                );

                return;
            }

            // ✅ SELECTED STUDENTS
            const selectedData =
                students.filter((s) =>
                    selectedStudents.includes(
                        s.email
                    )
                );

            // ✅ UPDATE PAYMENT
            await axios.post(
                `${import.meta.env.VITE_API_URL}/school/update-all-payment`,
                {
                    school_code,
                    students: selectedData
                }
            );

            // ✅ SAVE METHOD
            await axios.post(
                `${import.meta.env.VITE_API_URL}/school/save-payment-method`,
                {
                    school_code,
                    students: selectedData,
                    payment_method:
                        paymentMethod,
                    payment_details: form
                }
            );

            alert(
                "✅ Payment Submitted Successfully"
            );

            // ✅ RESET
            setSelectedStudents([]);
            setShowPayment(false);
            setPaymentMethod("");
            setForm({});

            navigate("/Admin_stu_payment");

        } catch (err) {

            console.log(
                "ERROR:",
                err.response?.data ||
                err.message
            );
        }
    };

    return (

        <div style={container}>

            <h1 style={heading}>
                📚 All Students (Class Wise)
            </h1>

            {/* ✅ SUMMARY */}
            <div style={summaryBox}>

                <h3>
                    👨‍🎓 Selected Students:
                    {" "}
                    {selectedStudents.length}
                </h3>

                {/* <h5>
                    💰 Total Registration Amount:
                    ₹
                    {selectedStudents.length * 299}
                </h5> */}

                <h5>
                    💰 Total Registration Amount: ₹
                    {
                        students
                            .filter((s) => selectedStudents.includes(s.email))
                            .reduce((total, s) => {
                                const subjectCount = Array.isArray(s.subject)
                                    ? s.subject.length
                                    : 1;

                                return total + subjectCount * 299;
                            }, 0)
                    }
                </h5>

            </div>

            {/* ✅ TABLE */}
            <div style={tableWrapper}>

                <table style={table}>

                    <thead>

                        <tr>

                            <th style={th}>
                                Sr No
                            </th>

                            <th style={th}>
                                Name
                            </th>

                            <th style={th}>
                                Class
                            </th>

                            <th style={th}>
                                Email
                            </th>

                            <th style={th}>
                                Phone
                            </th>

                            <th style={th}>
                                Subject
                            </th>

                            <th style={th}>
                                Date
                            </th>

                            <th style={th}>
                                Status
                            </th>

                            <th style={th}>

                                <input
                                    type="checkbox"
                                    checked={
                                        students.filter(
                                            (s) =>
                                                s.payment_status !== "success"
                                        ).length > 0 &&
                                        selectedStudents.length ===
                                        students.filter(
                                            (s) =>
                                                s.payment_status !== "success"
                                        ).length
                                    }
                                    onChange={handleSelectAll}
                                />

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {students.length > 0 ? (

                            students.map((s, i) => (

                                <tr
                                    key={i}
                                >

                                    <td style={td}>
                                        {i + 1}
                                    </td>

                                    <td style={td}>
                                        {s.name}
                                    </td>

                                    <td style={td}>
                                        {s.class}
                                    </td>

                                    <td style={td}>
                                        {s.email}
                                    </td>

                                    

                                    <td style={td}>
                                        {s.phone}
                                    </td>

                                    {/* <td style={td}>
                                        {s.subject}
                                    </td> */}

                                    <td style={td}>
                                        {Array.isArray(s.subject)
                                            ? s.subject.join(", ")
                                            : s.subject}
                                    </td>

                                    <td style={td}>

                                        {s.created_at
                                            ? new Intl.DateTimeFormat(
                                                "en-GB",
                                                {
                                                    day: "2-digit",
                                                    month: "2-digit",
                                                    year: "numeric"
                                                }
                                            ).format(
                                                new Date(
                                                    s.created_at
                                                )
                                            )
                                            : "N/A"}

                                    </td>

                                    {/* ✅ STATUS */}
                                    <td style={td}>

                                        <span
                                            style={{
                                                color:
                                                    s.payment_status === "success"
                                                        ? "#22c55e"
                                                        : s.payment_status === "pending"
                                                            ? "#f59e0b"
                                                            : "#ef4444",

                                                fontWeight: "bold"
                                            }}
                                        >
                                            {
                                                s.payment_status === "success"
                                                    ? "success"
                                                    : s.payment_status === "pending"
                                                        ? "pending"
                                                        : "not paid"
                                            }
                                        </span>

                                    </td>

                                  

                                    {/* ✅ CHECKBOX */}
                                    <td style={td}>

                                        {s.payment_status !== "success" ? (

                                            <input
                                                type="checkbox"
                                                checked={selectedStudents.includes(
                                                    s.email
                                                )}
                                                onChange={() =>
                                                    handleSelectStudent(
                                                        s.email
                                                    )
                                                }
                                            />

                                        ) : (

                                            "✅"
                                        )}

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="9"
                                    style={noData}
                                >
                                    🚫 No Students Found
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            {/* ✅ BUTTON */}
            {students.length > 0 && (

                <button
                    onClick={handlePayAll}
                    style={payAllBtn}
                >
                    💳 Allow Selected Students
                    (
                    {selectedStudents.length}
                    )
                </button>

            )}

            {/* ✅ PAYMENT BOX */}
            {showPayment && (

                <div style={paymentBox}>

                    <h2
                        style={{
                            marginBottom: "10px"
                        }}
                    >
                        💳 Payment Details
                    </h2>

                    {/* ✅ PAYMENT METHOD */}
                    <select
                        value={paymentMethod}
                        onChange={(e) =>
                            setPaymentMethod(
                                e.target.value
                            )
                        }
                        style={select}
                    >

                        <option value="">
                            Select Payment Method
                        </option>

                        <option value="upi">
                            UPI ID
                        </option>

                        <option value="scanner">
                            UPI Scanner
                        </option>

                        <option value="cash">
                            Cash Payment
                        </option>

                        <option value="bank">
                            Bank Transfer
                        </option>

                        <option value="cheque">
                            Cheque
                        </option>

                        <option value="draft">
                            Demand Draft
                        </option>

                    </select>

                    {/* ✅ UPI */}
                    {paymentMethod === "upi" && (

                        <input
                            name="upi"
                            placeholder="Enter UPI ID"
                            onChange={handleChange}
                            style={input}
                        />

                    )}

                    {/* ✅ BANK */}
                    {paymentMethod === "bank" && (

                        <>

                            <input
                                name="account"
                                placeholder="Account Number"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="ifsc"
                                placeholder="IFSC Code"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="holder"
                                placeholder="Account Holder Name"
                                onChange={handleChange}
                                style={input}
                            />

                        </>

                    )}


                    {/* ✅ CHEQUE */}
                    {paymentMethod === "cheque" && (

                        <>

                            <input
                                name="cheque"
                                placeholder="Cheque Number"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="bank_name"
                                placeholder="Bank Name"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="holder"
                                placeholder="Account Holder Name"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="ifsc"
                                placeholder="IFSC Code"
                                onChange={handleChange}
                                style={input}
                            />

                        </>

                    )}

                    {/* ✅ DEMAND DRAFT */}
                    {paymentMethod === "draft" && (

                        <>

                            <input
                                name="draft"
                                placeholder="Demand Draft Number"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="account"
                                placeholder="Account Number"
                                onChange={handleChange}
                                style={input}
                            />

                            <input
                                name="holder"
                                placeholder="Account Holder Name"
                                onChange={handleChange}
                                style={input}
                            />

                        </>

                    )}

                    {/* ✅ CASH */}
                    {paymentMethod === "cash" && (

                        <p
                            style={{
                                marginTop: "10px",
                                color: "#94a3b8"
                            }}
                        >
                            Cash will be collected manually.
                        </p>

                    )}

                    {/* ✅ SUBMIT */}
                    <button
                        onClick={submitPayment}
                        style={submitBtn}
                    >
                        ✅ Submit Payment
                    </button>

                </div>

            )}

        </div>
    );
}

/* ================= STYLES ================= */

const container = {
    padding: "20px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white",
    textAlign: "center",
    overflowX: "hidden"
};

const heading = {
    marginBottom: "20px",
    fontSize: "clamp(20px, 5vw, 28px)"
};

const summaryBox = {
    background: "#1e293b",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
    border: "1px solid #334155"
};

const tableWrapper = {
    width: "100%",
    overflowX: "auto",
    WebkitOverflowScrolling: "touch"
};

const table = {
    width: "100%",
    minWidth: "900px",
    borderCollapse: "collapse",
    background: "#1e293b",
    borderRadius: "10px",
    overflow: "hidden"
};

const th = {
    padding: "14px",
    background: "#020617",
    color: "white",
    borderBottom: "1px solid #334155",
    fontSize: "14px",
    whiteSpace: "nowrap"
};

const td = {
    padding: "12px",
    color: "white",
    borderBottom: "1px solid #334155",
    fontSize: "14px",
    whiteSpace: "nowrap"
};

const payAllBtn = {
    marginTop: "20px",
    padding: "12px 25px",
    background: "orange",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    width: "100%",
    maxWidth: "320px"
};

const paymentBox = {
    marginTop: "25px",
    padding: "25px",
    background: "#1e293b",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "400px",
    marginInline: "auto",
    boxSizing: "border-box"
};

const select = {
    padding: "10px",
    borderRadius: "10px",
    width: "100%",
    marginTop: "10px",
    boxSizing: "border-box",
    background: "white",
    color: "black"
};

const input = {
    padding: "10px",
    marginTop: "10px",
    borderRadius: "10px",
    border: "none",
    width: "100%",
    boxSizing: "border-box"
};

const submitBtn = {
    marginTop: "15px",
    padding: "12px",
    background: "green",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
    color: "white"
};

const noData = {
    padding: "20px",
    color: "#94a3b8",
    fontWeight: "bold"
};