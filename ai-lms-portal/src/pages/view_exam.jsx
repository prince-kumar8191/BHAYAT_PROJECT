import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ExamViewPage() {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/exams`);
            setExams(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-6">

            <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
                📘 Exam Schedule
            </h1>

            {loading ? (
                <p className="text-center text-gray-500">Loading exams...</p>
            ) : exams.length === 0 ? (
                <p className="text-center text-gray-500">No exams found</p>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {exams.map((exam) => (
                        <div
                            key={exam._id}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-5 border border-gray-100"
                        >

                            {/* Subject */}
                            <h2 className="text-xl font-bold text-blue-700">
                                {exam.subject}
                            </h2>
                            <h2 className="text-xl font-bold text-blue-700">
                                Class {exam.class}
                            </h2>                        

                            <div className="mt-3 space-y-2 text-gray-700">

                                <p>📅 Date: {exam.examDate}</p>

                                <p>⏰ Exam Time: {exam.examTime}</p>

                                <p>🕒 Reporting Time: {exam.reportingTime}</p>

                                <p>💻 Mode: {exam.examMode}</p>

                            </div>

                            {/* Badge */}
                            <div className="mt-4">
                                <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                                    Scheduled
                                </span>
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}