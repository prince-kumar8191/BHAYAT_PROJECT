import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const OMRSheet = () => {
    const { studentId } = useParams();

    const questions = Array.from({ length: 100 }, (_, i) => i + 1);
    const options = ["A", "B", "C", "D"];

    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!studentId || typeof studentId !== "string") {
            console.log("Invalid studentId:", studentId);
            return;
        }

        console.log("FINAL ID:", studentId); // ✅ debug

        axios
            .get(`${import.meta.env.VITE_API_URL}/get-omr/${studentId}`)
            .then((res) => {
                console.log("API DATA:", res.data);

                if (res.data.message) {
                    setError(res.data.message);
                } else {
                    setData(res.data);
                }
            })
            .catch((err) => {
                console.log("API ERROR:", err);
                setError("Failed to load OMR");
            });
    }, [studentId]);

    // 🔴 Error show
    if (error) {
        return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
    }

    // ⏳ Loading
    if (!data) {
        return <p style={{ textAlign: "center" }}>Loading OMR...</p>;
    }

    const student = data.student || {};
    const result = data.result || {};
    const questionsData = data.questions || [];


    // ✅ answers array
    const answers = Array.isArray(result.answers) ? result.answers : [];

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>BHAYAT</h1>
            <h3 style={{ textAlign: "center", marginBottom: 10 }}>
                OMR SHEET
            </h3>

            {/* ✅ Student Info */}
            <div style={styles.row}>
                <input
                    style={styles.input}
                    value={student.StudentId || "N/A"}
                    readOnly
                />
                <input
                    style={styles.input}
                    value={student.student_name || "N/A"}
                    readOnly
                />
                <input
                    style={styles.input}
                    value={student.class || "N/A"}
                    readOnly
                />
                <input
                    style={styles.input}
                    value={student.roll_no || "N/A"}
                    readOnly
                />
            </div>

            <div style={styles.row}>
                <input
                    style={styles.input}
                    value={result.examCode || "N/A"}
                    readOnly
                />
                <input
                    style={styles.input}
                    value={student.subject || "N/A"}
                    readOnly
                />
            </div>

            {/* ✅ OMR GRID */}


            <div style={styles.grid}>
                {questionsData.map((qData, index) => {
                    const selectedAnswer = answers[index];
                    const options = qData.options || [];
                    const labels = ["A", "B", "C", "D"];

                    return (
                        <div key={index} style={styles.questionRow}>
                            <span style={styles.qno}>{index + 1}</span>

                            {options.map((opt, i) => {
                                const isSelected = selectedAnswer === opt;

                                return (
                                    <div
                                        key={i}
                                        style={{
                                            ...styles.bubble,
                                            backgroundColor: isSelected ? pink : "transparent",
                                            color: isSelected ? "#fff" : pink,
                                            fontWeight: isSelected ? "bold" : "normal"
                                        }}
                                    >
                                        {labels[i]}
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default OMRSheet;

const pink = "#d81b60";

const styles = {
    container: {
        width: "900px",
        margin: "auto",
        padding: "20px",
        border: `2px solid ${pink}`,
        fontFamily: "Arial",
        backgroundColor: "#fff"
    },

    title: {
        textAlign: "center",
        color: pink,
        fontWeight: "bold",
    },

    row: {
        display: "flex",
        gap: "10px",
        marginBottom: "10px",
    },

    input: {
        flex: 1,
        padding: "6px",
        border: `1px solid ${pink}`,
        outline: "none",
        backgroundColor: "#f9f9f9"
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "10px",
        marginTop: "20px",
    },

    questionRow: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        borderBottom: `1px dashed ${pink}`,
        paddingBottom: "4px",
    },

    qno: {
        width: "25px",
        fontSize: "12px",
    },

    bubble: {
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        border: `1.5px solid ${pink}`,
        fontSize: "10px",
        textAlign: "center",
        lineHeight: "20px",
    },
};

