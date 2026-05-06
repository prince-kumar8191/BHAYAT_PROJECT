import { useState } from "react";

export default function PyqDownloadPage() {
    const [search, setSearch] = useState("");

    const pyqData = {
        6: {
            Maths: ["class-6-maths-1.pdf", "class-6-maths-2.pdf", "class-6-maths-3.pdf", "class-6-maths-4.pdf", "class-6-maths-5.pdf",],
            Science: ["class-6-science-1.pdf", "class-6-science-2.pdf", "class-6-science-3.pdf", "class-6-science-4.pdf", "class-6-science-5.pdf",],
        },
        7: {
            Maths: ["class-7-maths-1.pdf", "class-7-maths-2.pdf", "class-7-maths-3.pdf", "class-7-maths-4.pdf", "class-7-maths-5.pdf",],
            Science: ["class-7-science-1.pdf", "class-7-science-2.pdf", "class-7-science-3.pdf", "class-7-science-4.pdf", "class-7-science-5.pdf",],
        },

        8: {
            Maths: ["class-8-maths-1.pdf", "class-8-maths-2.pdf", "class-8-maths-3.pdf", "class-8-maths-4.pdf", "class-8-maths-5.pdf",],
            Science: ["class-8-science-1.pdf", "class-8-science-2.pdf", "class-8-science-3.pdf", "class-8-science-4.pdf", "class-8-science-5.pdf",],
            English: ["class-8-english-1.pdf", "class-8-english-2.pdf", "class-8-english-3.pdf", "class-8-english-4.pdf", "class-8-english-5.pdf",],
        },
        9: {
            Maths: ["class-9-maths-1.pdf"],
            Science: ["class-9-science-1.pdf"],
        },
        10: {
            English: ["class-10-english-1.pdf", "class-10-english-2.pdf", "class-10-english-3.pdf", "class-10-english-4.pdf", "class-10-english-5.pdf","class-10-english-6.pdf","class-10-english-7.pdf","class-10-english-8.pdf",],
            Maths: ["class-10-maths-1.pdf", "class-10-maths-2.pdf", "class-10-maths-3.pdf", "class-10-maths-4.pdf", "class-10-maths-5.pdf"],
            Science: ["class-10-science-1.pdf", "class-10-science-2.pdf", "class-10-science-3.pdf","class-10-science-4.pdf", "class-10-science-5.pdf", "class-10-science-6.pdf", "class-10-science-7.pdf", "class-10-science-8.pdf",],
        },
        11: {
            Physics: ["class-11-physics-1.pdf","class-11-physics-2.pdf","class-11-physics-3.pdf","class-11-physics-4.pdf","class-11-physics-5.pdf","class-11-physics-6.pdf",
                "class-11-physics-7.pdf","class-11-physics-8.pdf","class-11-physics-9.pdf","class-11-physics-10.pdf","class-11-physics-11.pdf","class-11-physics-12.pdf",],
            Chemistry: ["class-11-chemistry-1.pdf","class-11-chemistry-2.pdf","class-11-chemistry-3.pdf","class-11-chemistry-4.pdf","class-11-chemistry-5.pdf","class-11-chemistry-6.pdf",],
            Maths: ["class-11-maths-1.pdf","class-11-maths-2.pdf","class-11-maths-3.pdf","class-11-maths-4.pdf","class-11-maths-5.pdf","class-11-maths-6.pdf","class-11-maths-1.pdf",],
            Account: ["class-11-account-1.pdf","class-11-account-2.pdf","class-11-account-3.pdf","class-11-account-4.pdf",],
        },
        12: {
            Physics: ["class-12-physics-1.pdf", "class-12-physics-2.pdf", "class-12-physics-3.pdf", "class-12-physics-4.pdf", "class-12-physics-5.pdf"
                , "class-12-physics-6.pdf", "class-12-physics-7.pdf"],
            Chemistry: ["class-12-chemistry-1.pdf", "class-12-chemistry-2.pdf", "class-12-chemistry-3.pdf", "class-12-chemistry-4.pdf", "class-12-chemistry-5.pdf", "class-12-chemistry-6.pdf",
                "class-12-chemistry-7.pdf", "class-12-chemistry-8.pdf", "class-12-chemistry-9.pdf", "class-12-chemistry-10.pdf"],
            Maths: ["class-12-Maths-1.pdf", "class-12-Maths-2.pdf", "class-12-Maths-3.pdf", "class-12-Maths-4.pdf", "class-12-Maths-5.pdf", "class-12-Maths-6.pdf", "class-12-Maths-7.pdf",
                "class-12-Maths-8.pdf","class-12-Maths-9.pdf","class-12-Maths-10.pdf","class-12-Maths-11.pdf","class-12-Maths-12.pdf","class-12-Maths-13.pdf",
                "class-12-Maths-14.pdf","class-12-Maths-15.pdf","class-12-Maths-16.pdf",
            ],
            Biology: ["class-12-biology-1.pdf"],
        },
    };

    const openPDF = (file) => {
        window.open(`/pdfs/${file}`, "_blank");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 p-6">

            {/* HEADER */}
            <div className="text-center mb-10">
                <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    PYQ Download Center
                </h1>
                <p className="text-gray-600 mt-2">
                    Browse & open previous year papers
                </p>
            </div>

            {/* SEARCH */}
            <div className="max-w-xl mx-auto mb-12">
                <input
                    type="text"
                    placeholder="🔍 Search subject..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value.toLowerCase())}
                    className="w-full px-6 py-3 rounded-full border shadow-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                />
            </div>

            {/* CLASS CARDS */}
            <div className="grid gap-8 max-w-6xl mx-auto">

                {Object.keys(pyqData).map((cls) => {
                    const subjects = Object.keys(pyqData[cls]).filter((sub) =>
                        sub.toLowerCase().includes(search)
                    );

                    if (subjects.length === 0) return null;

                    return (
                        <div
                            key={cls}
                            className="backdrop-blur-lg bg-white/70 border border-white/40 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition"
                        >
                            {/* CLASS HEADER */}
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-3xl font-bold text-indigo-700">
                                    🎓 Class {cls}
                                </h2>

                                <span className="bg-indigo-500 text-white px-4 py-1 text-sm rounded-full shadow">
                                    Papers
                                </span>
                            </div>

                            {/* SUBJECT GRID */}
                            <div className="grid md:grid-cols-2 gap-6">

                                {subjects.map((sub) => (
                                    <div
                                        key={sub}
                                        className="bg-white rounded-2xl p-4 shadow hover:shadow-lg transition"
                                    >
                                        <h3 className="text-lg font-semibold text-gray-700 mb-4">
                                            📘 {sub}
                                        </h3>

                                        <div className="flex flex-wrap gap-2">
                                            {pyqData[cls][sub].map((file, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => openPDF(file)}
                                                    className="px-3 py-2 text-sm bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg shadow hover:scale-105 hover:shadow-md transition"
                                                >
                                                    ⬇️ Set {index + 1}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    );
                })}

            </div>
        </div>
    );
}