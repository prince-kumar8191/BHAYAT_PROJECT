

import React, { useState } from "react";
import axios from "axios";

export default function SkillExamDetails() {

    const [schoolId, setSchoolId] = useState("");
    const [subject, setSubject] = useState("");
    const [examData, setExamData] = useState(null);
    const [loading, setLoading] = useState(false);

    const subjects = ["Mathematics", "Science"];

    const fetchExam = async () => {

        if (!schoolId || !subject) {
            alert("Please enter School ID and select subject");
            return;
        }

        setLoading(true);

        try {

            const payload = {
                schoolId,
                subject
            };

            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/getskill-exam`,
                payload
            );

            setExamData(res.data);

        } catch (err) {

            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "No exam found"
            );

            setExamData(null);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-gray-200 p-6 flex justify-center items-center">

            <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-xl">

                <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
                    📘 Skill Exam Details
                </h1>

                {/* SCHOOL ID */}
                <div className="mb-4">
                    <label className="block mb-1 font-semibold">
                        Enter School ID
                    </label>

                    <input
                        type="text"
                        placeholder="Enter School ID"
                        value={schoolId}
                        onChange={(e) => setSchoolId(e.target.value)}
                        className="border p-3 w-full rounded-lg"
                    />
                </div>

                {/* SUBJECT */}
                <div className="mb-6">
                    <label className="block mb-1 font-semibold">
                        Select Subject
                    </label>

                    <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="border p-3 w-full rounded-lg"
                    >
                        <option value="">Select Subject</option>

                        {subjects.map((sub, i) => (
                            <option key={i} value={sub}>
                                {sub}
                            </option>
                        ))}
                    </select>
                </div>

                {/* BUTTON */}
                <button
                    onClick={fetchExam}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full p-3 rounded-lg font-bold transition"
                >
                    {loading ? "Loading..." : "Fetch Exam Details"}
                </button>

                {/* EXAM DETAILS */}
                {examData && (
                    <div className="mt-8 border rounded-2xl p-6 bg-gray-50 shadow-md">

                        <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
                            ✅ Exam Information
                        </h2>

                        <div className="space-y-3 text-lg">

                            <p>
                                <strong>School ID:</strong> {examData.schoolId}
                            </p>

                            <p>
                                <strong>Subject:</strong> {examData.subject}
                            </p>

                            <p>
                                <strong>Exam Code:</strong> {examData.examCode}
                            </p>

                            <p>
                                <strong>Exam Date:</strong> {examData.examDate}
                            </p>

                            <p>
                                <strong>Exam Mode:</strong> {examData.examMode}
                            </p>

                            <p>
                                <strong>Exam Time:</strong> {examData.examTime}
                            </p>

                            <p>
                                <strong>Reporting Time:</strong> {examData.reportingTime}
                            </p>

                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}