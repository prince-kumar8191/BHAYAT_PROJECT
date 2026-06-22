import React from "react";
import { useNavigate } from "react-router-dom";

export default function MockResult() {

    const navigate = useNavigate();

    const result = JSON.parse(localStorage.getItem("mockResult"));

    if (!result) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-2xl font-bold text-red-500">
                    No Result Found
                </h2>
            </div>
        );
    }

    const { score, total, percentage } = result;

    const status =
        percentage >= 80
            ? "Excellent 🎯"
            : percentage >= 50
                ? "Good 👍"
                : "Needs Improvement 📚";

    const statusColor =
        percentage >= 80
            ? "text-green-600"
            : percentage >= 50
                ? "text-yellow-500"
                : "text-red-500";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-200 p-4">

            <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">

                {/* Trophy */}
                <div className="flex justify-center">
                    <div className="w-24 h-24 rounded-full bg-yellow-100 flex items-center justify-center text-5xl shadow">
                        🏆
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-center mt-4 text-gray-800">
                    Mock Test Result
                </h1>

                <p className="text-center text-gray-500 mt-1">
                    Congratulations! Your test has been submitted successfully.
                </p>

                {/* Percentage Circle */}
                <div className="flex justify-center mt-8">
                    <div className="w-36 h-36 rounded-full border-[10px] border-indigo-500 flex items-center justify-center shadow-lg">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold">
                                {percentage}%
                            </h2>
                            <p className="text-sm text-gray-500">
                                Score
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-2 gap-4">

                    <div className="bg-blue-50 rounded-xl p-4 text-center">
                        <p className="text-gray-500 text-sm">
                            Marks Obtained
                        </p>
                        <h2 className="text-2xl font-bold text-blue-600">
                            {score}
                        </h2>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4 text-center">
                        <p className="text-gray-500 text-sm">
                            Total Marks
                        </p>
                        <h2 className="text-2xl font-bold text-green-600">
                            {total}
                        </h2>
                    </div>

                </div>

                {/* Performance */}
                <div className="mt-6 text-center">

                    <span className={`text-xl font-bold ${statusColor}`}>
                        {status}
                    </span>

                </div>

                {/* Message */}
                <div className="mt-5 bg-gray-50 border rounded-xl p-4 text-center">
                    <p className="text-gray-600">
                        Keep practicing mock tests to improve your performance and boost your confidence.
                    </p>
                </div>

                {/* Button */}
                <button
                    onClick={() => navigate("/")}
                    className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"
                >
                    Back To Home
                </button>

            </div>

        </div>
    );
}