export default function CreditPointsPage() {
    const sections = [
        {
            title: "1. Students Credit",
            subtitle:
                "Volunteers who refer students will receive credit points or referral incentive.",
            tables: [
                {
                    headers: ["Paid Fee", "Students Referred", "Credit per Student Referral"],
                    rows: [
                        ["299", "1 – 10 students", "₹10 per student"],
                        ["299", "11 – 50 students", "₹12 per student"],
                        ["299", "51+ students", "₹15 per student"],
                    ],
                },
                {
                    headers: ["Paid Fee", "Students Referred", "Credit per Student Referral"],
                    rows: [
                        ["0", "1 – 10 students", "₹5 per student"],
                        
                    ],
                },
            ],
        },
        {
            title: "1. Volunteer Credit",
            subtitle:
                "Volunteers who refer students will receive credit points or referral incentive.",
            tables: [
                {
                    headers: ["Students Referred", "Credit per Student"],
                    rows: [
                        ["1 – 10 students", "₹30 per student"],
                        ["11 – 50 students", "₹40 per student"],
                        ["51+ students", "₹50 per student"],
                    ],
                },
            ],
        },
        {
            title: "2. Coordinator Credits",
            subtitle:
                "School coordinators receive higher incentives because they manage students.",
            tables: [
                {
                    headers: ["Students Registered", "Credit per Student"],
                    rows: [
                        ["1 – 20 students", "₹40 per student"],
                        ["21 – 50 students", "₹50 per student"],
                        ["51 – 100 students", "₹60 per student"],
                        ["101+ students", "₹70 per student"],
                    ],
                },
            ],
        },
        
    ];

    return (
        <div className="min-h-screen bg-black text-white px-4 py-10">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
                        Credit Points System
                    </h1>
                    <p className="text-gray-400 mt-4 text-lg">
                        Referral rewards and incentive structure
                    </p>
                </div>

                <div className="space-y-12">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl"
                        >
                            <h2 className="text-3xl font-bold mb-3 text-white">
                                {section.title}
                            </h2>

                            <p className="text-gray-300 mb-6 text-sm md:text-base">
                                {section.subtitle}
                            </p>

                            <div className="space-y-8">
                                {section.tables.map((table, tableIndex) => (
                                    <div
                                        key={tableIndex}
                                        className="overflow-x-auto rounded-2xl border border-white/10"
                                    >
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-gradient-to-r from-blue-600 to-pink-600 text-white">
                                                    {table.headers.map((header, headerIndex) => (
                                                        <th
                                                            key={headerIndex}
                                                            className="px-6 py-4 font-semibold text-sm md:text-base"
                                                        >
                                                            {header}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {table.rows.map((row, rowIndex) => (
                                                    <tr
                                                        key={rowIndex}
                                                        className="border-t border-white/10 hover:bg-white/5 transition-all duration-300"
                                                    >
                                                        {row.map((cell, cellIndex) => (
                                                            <td
                                                                key={cellIndex}
                                                                className="px-6 py-4 text-gray-200 text-sm md:text-base"
                                                            >
                                                                {cell}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12 text-gray-400 text-sm">
                    POWERED BY BHAYAT REFERRAL SYSTEM
                </div>
            </div>
        </div>
    );
}
