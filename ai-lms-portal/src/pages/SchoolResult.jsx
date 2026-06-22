import React, { useState } from "react";
import axios from "axios";
import {
    Search,
    GraduationCap,
    Trophy,
    User,
    School,
    FileText,
} from "lucide-react";

const SkillResultPage = () => {
    const [examCode, setExamCode] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchResults = async () => {
        if (!examCode) {
            setError("Please enter exam code");
            return;
        }

        try {
            setLoading(true);
            setError("");

            // Backend API Call
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/skill-results/${examCode}`
            );
            
            setResults(response.data || []);
        }
            
        catch (err) {
            console.error(err);
            setError("No results found for this exam code");
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white shadow-xl rounded-3xl p-8 mb-8 border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-indigo-600 p-4 rounded-2xl text-white">
                            <GraduationCap size={34} />
                        </div>

                        <div>
                            <h1 className="text-4xl font-bold text-gray-800">
                                Skill Exam Results
                            </h1>
                            <p className="text-gray-500 mt-1">
                                Search students results using exam code
                            </p>
                        </div>
                    </div>

                    {/* Search Box */}
                    <div className="mt-8 flex flex-col md:flex-row gap-4">
                        <input
                            type="text"
                            placeholder="Enter Exam Code"
                            value={examCode}
                            onChange={(e) => setExamCode(e.target.value)}
                            className="flex-1 px-5 py-4 rounded-2xl border border-gray-300 outline-none focus:ring-4 focus:ring-indigo-300 text-lg"
                        />

                        <button
                            onClick={fetchResults}
                            className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 text-white px-8 py-4 rounded-2xl flex items-center justify-center gap-2 font-semibold shadow-lg"
                        >
                            <Search size={20} />
                            Search Result
                        </button>
                    </div>

                    {error && (
                        <div className="mt-4 bg-red-100 text-red-700 px-4 py-3 rounded-xl font-medium">
                            {error}
                        </div>
                    )}
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-14 h-14 border-4 border-indigo-300 border-t-indigo-700 rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Results */}
                {!loading && results.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {results.map((student, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                            >
                                {/* Top */}
                                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-white/20 p-3 rounded-xl">
                                            <User size={28} />
                                        </div>

                                        <div>
                                            <h2 className="text-2xl font-bold">
                                                {student.name}
                                            </h2>
                                            <p className="text-indigo-100 text-sm mt-1">
                                                ID: {student.studentId}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="p-6 space-y-4">
                                    

                                    <div className="flex items-center gap-3 text-gray-700">
                                        <FileText className="text-blue-600" size={20} />
                                        <span>
                                            Code: <b>{student.examCode}</b>
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 text-gray-700">
                                        <Trophy className="text-yellow-500" size={20} />
                                        <span>
                                            Score: <b>{student.score}</b>
                                        </span>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                                        <div>
                                            <p className="text-sm text-gray-500">Status</p>

                                            <span
                                                className={`px-4 py-1 rounded-full text-sm font-semibold ${student.status === "Pass"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {student.status}
                                            </span>
                                        </div>

                                    
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty */}
                {!loading && results.length === 0 && !error && (
                    <div className="bg-white rounded-3xl shadow-lg p-16 text-center text-gray-500">
                        <GraduationCap size={60} className="mx-auto mb-4 text-indigo-400" />
                        <h2 className="text-2xl font-bold text-gray-700 mb-2">
                            No Results Loaded
                        </h2>
                        <p>
                            Enter exam code above to view all students results.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SkillResultPage;
