import axios from "axios";
import jsPDF from "jspdf";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import admitImg from "../assets/Admit.png";
import logo from "../assets/logo.png";

function AdmitCard() {

    const { id } = useParams();

    const [student, setStudent] = useState(null);
    const [exams, setExams] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");
    const [selectedExam, setSelectedExam] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!id) return;

        const fetchData = async () => {

            try {

                const res = await axios.get(
                    `${import.meta.env.VITE_API_URL}/get-admit-card-subjects/${id}`
                );

                console.log(res.data);

                setStudent(res.data.student);

                // student ke subjects
                setExams(
                    (res.data.student?.subject || []).map((s) => ({
                        subject: s
                    }))
                );

            } catch (err) {

                console.log(err);

                if (err.response) {
                    alert(err.response.data.error);
                }

            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, [id]);


    const handleSubjectChange = async (subject) => {

        setSelectedSubject(subject);

        try {

            const [examRes, studentRes] = await Promise.all([
                axios.get(
                    `${import.meta.env.VITE_API_URL}/get-admit-card/${id}/${subject}`
                ),
                axios.get(
                    `${import.meta.env.VITE_API_URL}/get-admit-card-subjects/${id}`
                )
            ]);

            setSelectedExam(examRes.data.exam);
            setStudent(studentRes.data.student);

            console.log("Student:", studentRes.data.student);
            console.log("Photo:", studentRes.data.student?.photo);

        } catch (err) {

            console.log(err);

        }
    };

    const toBase64 = async (url) => {

        const res = await fetch(url);
        const blob = await res.blob();

        return new Promise((resolve) => {

            const reader = new FileReader();

            reader.onloadend = () => resolve(reader.result);

            reader.readAsDataURL(blob);

        });
    };

    const downloadPDF = async () => {

        if (!selectedExam) return;

        const pdf = new jsPDF("landscape", "mm", "a4");

        const admitBase64 = await toBase64(admitImg);
        const logoBase64 = await toBase64(logo);

        let photoBase64 = null;

        if (student?.photo) {

            try {
                photoBase64 = await toBase64(
                    `${import.meta.env.VITE_API_URL}${student.photo}`
                );
            } catch {
                console.log("Photo Load Failed");
            }
        }

        pdf.rect(5, 5, 287, 200);

        pdf.setFillColor(230, 230, 230);
        pdf.rect(5, 5, 70, 200, "F");

        pdf.addImage(admitBase64, "PNG", 10, 10, 60, 60);

        pdf.setFontSize(14);
        pdf.text("ADMIT CARD", 20, 80);

        pdf.addImage(logoBase64, "PNG", 15, 90, 50, 30);

        let y = 30;

        pdf.setFontSize(12);

        pdf.text(`StudentId: ${student?.StudentId || "-"}`, 90, y); y += 10;
        pdf.text(`Name: ${student?.student_name || "-"}`, 90, y); y += 10;
        pdf.text(`DOB: ${student?.dob || "-"}`, 90, y); y += 10;
        pdf.text(`Class: ${student?.class || "-"}`, 90, y); y += 10;

        pdf.text(`Subject: ${selectedExam?.subject || "-"}`, 90, y); y += 10;

        pdf.text(`Date: ${selectedExam?.examDate || "-"}`, 90, y); y += 10;
        pdf.text(`Time: ${selectedExam?.examTime || "-"}`, 90, y); y += 10;
        pdf.text(`Reporting: ${selectedExam?.reportingTime || "-"}`, 90, y); y += 10;
        pdf.text(`ExamMode: ${selectedExam?.examMode || "-"}`, 90, y); y += 10;
        pdf.text(`ExamCode: ${selectedExam?.examCode || "-"}`, 90, y); y += 10;
        pdf.text(`EndTime: ${selectedExam?.endTime || "-"}`, 90, y); y += 10;
        

        if (photoBase64) {

            pdf.addImage(
                photoBase64,
                "JPEG",
                230,
                20,
                40,
                50
            );

        } else {

            pdf.rect(230, 20, 40, 50);
            pdf.text("Photo", 240, 50);

        }

        pdf.setFontSize(8);
        pdf.text("Passport size photograph", 225, 75);

        pdf.setFontSize(10);

        pdf.text("Signature", 40, 180);
        pdf.line(30, 185, 90, 185);

        pdf.setFontSize(9);
        pdf.text(student?.student_name || "", 40, 192);

        pdf.text("Pawan Negi", 120, 180);
        pdf.text("Program Director", 120, 185);

        pdf.text("Suraj Rawat", 220, 180);
        pdf.text("General Secretary", 220, 185);

        pdf.text(
            "Carry this admit card to exam centre",
            100,
            195
        );

        pdf.save(
            `${selectedExam.subject}_Admit_Card.pdf`
        );
    };

    if (loading) {

        return (
            <div className="p-10 text-center">
                Loading...
            </div>
        );
    }

    if (!student || !exams || exams.length === 0) {

        return (
            <div className="p-10 text-center text-red-500">
                Unable to load admit card
            </div>
        );
    }



    return (



        <div className="flex flex-col items-center p-10">

            {/* SUBJECT SELECT */}

            <div className="w-[800px] mb-6">

                <label className="font-bold block mb-2">
                    Select Subject
                </label>

                <select
                    value={selectedSubject}
                    onChange={(e) =>
                        handleSubjectChange(e.target.value)
                    }
                    className="border p-3 rounded-lg w-full"
                >

                    <option value="">
                        Select Subject
                    </option>

                    {exams.map((exam, index) => (
                        <option
                            key={index}
                            value={exam.subject}
                        >
                            {exam.subject}
                        </option>
                    ))}

                </select>

            </div>

            {/* ADMIT CARD */}

            {selectedExam && (
                <div className="w-[800px] border shadow-lg p-6 bg-white">

                    <div className="flex">

                        <div className="w-[150px] bg-gray-200 p-2 text-center">

                            <img
                                src={admitImg}
                                alt=""
                                className="w-full"
                            />

                            <p className="mt-2 font-bold">
                                ADMIT CARD
                            </p>

                            <img
                                src={logo}
                                alt=""
                                className="mt-4 w-full"
                            />

                        </div>

                        <div className="flex-1 px-6">

                            <h1 className="text-2xl font-bold text-center mb-6">
                                ADMIT CARD
                            </h1>

                            <div className="grid grid-cols-2 gap-4">

                                <InfoBox
                                    title="Student ID"
                                    value={student.StudentId}
                                    icon="🆔"
                                />

                                <InfoBox
                                    title="Name"
                                    value={student.student_name}
                                    icon="👤"
                                />

                                <InfoBox
                                    title="DOB"
                                    value={student.dob}
                                    icon="🎂"
                                />

                                <InfoBox
                                    title="Class"
                                    value={student.class}
                                    icon="🏫"
                                />

                                <InfoBox
                                    title="Subject"
                                    value={selectedExam.subject}
                                    icon="📘"
                                />

                                <InfoBox
                                    title="Exam Date"
                                    value={selectedExam.examDate}
                                    icon="📅"
                                />

                                <InfoBox
                                    title="Reporting Time"
                                    value={selectedExam.reportingTime}
                                    icon="⏳"
                                />

                                <InfoBox
                                    title="Exam Time"
                                    value={selectedExam.examTime}
                                    icon="⏰"
                                />

                                <InfoBox
                                    title="Exam Mode"
                                    value={selectedExam.examMode}
                                    icon="💻"
                                />

                                <InfoBox
                                    title="End Time"
                                    value={selectedExam.endTime}
                                    icon="⏰"
                                />

                                <InfoBox
                                    title="Exam Code"
                                    value={selectedExam.examCode}
                                    icon="#️⃣"
                                />

                            </div>

                        </div>

                        <div className="w-[150px] text-center">

                            {student?.photo ? (
                                <img
                                    src={`${import.meta.env.VITE_API_URL}${student.photo}`}
                                    alt="Student"
                                    className="w-[120px] h-[150px] object-cover mx-auto"
                                />
                            ) : (
                                <div className="w-[120px] h-[150px] border mx-auto flex items-center justify-center">
                                    Photo
                                </div>
                            )}


                            <p className="text-xs mt-2">
                                Passport size photograph
                            </p>

                        </div>

                    </div>

                    <div className="flex justify-between mt-10 text-sm">

                        <div className="text-center">

                            <div className="w-[120px] h-[40px] flex items-end justify-center">
                                <span
                                    className="text-xl italic"
                                    style={{
                                        fontFamily: "cursive",
                                    }}
                                >
                                    {student?.student_name}
                                </span>
                            </div>

                            <div className="w-[120px] border-t mt-1"></div>

                            <p className="text-xs mt-1">
                                Student Signature
                            </p>

                        </div>

                        <div className="text-center">

                            <p>Pawan Negi</p>

                            <p className="w-[120px] border-t mt-2">
                                Program Director
                            </p>

                        </div>

                        <div className="text-center">

                            <p>Suraj Rawat</p>

                            <p className="w-[120px] border-t mt-2">
                                General Secretary
                            </p>

                        </div>

                    </div>

                    <button
                        onClick={downloadPDF}
                        className="mt-6 px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg"
                    >
                        Download Admit Card
                    </button>

                </div>
            )}

        </div>
    );
}

function InfoBox({ title, value, icon }) {

    return (

        <div className="flex items-center gap-3 bg-gray-100 p-4 rounded-xl shadow-sm">

            <div>{icon}</div>

            <div>

                <p className="text-sm text-gray-500">
                    {title}
                </p>

                <p className="font-semibold">
                    {value}
                </p>

            </div>

        </div>

    );
}

export default AdmitCard;