import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class11Mathematics() {


    const [menuOpen, setMenuOpen] = useState(false);
    const [showAwards, setShowAwards] = useState(false);

    const navigate = useNavigate();
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, []);

    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const role = localStorage.getItem("role");
    const user = JSON.parse(localStorage.getItem("user")) || {};



    const goToLogin = () => navigate("/login");
    const goToSignup = () => navigate("/signup");
    const goToAbout = () => navigate("/about");
    const goToScholarship = () => navigate("/scholarship");
    const goToHome = () => navigate("/");
    const goToOlympiads = () => navigate("/olympiads");



    const syllabusData = [


        {
            subject: "Mathematics",

            color: "from-blue-500 to-cyan-600",
            lightBg: "from-blue-50 to-cyan-50",
            border: "border-blue-200",
            text: "text-blue-700",


            content: [


                {
                    title: "1. Sets and Functions",

                    topics: [
                        "Sets, subsets, power sets",
                        "Venn diagrams",
                        "Relations and types of relations",
                        "Functions and their properties",
                        "Composite and inverse functions"
                    ]

                },



                {
                    title: "2. Complex Numbers",

                    topics: [
                        "Complex plane",
                        "Argand diagram",
                        "Modulus and argument",
                        "Polar form",
                        "De Moivre's theorem",
                        "Roots of complex numbers"
                    ]

                },



                {
                    title: "3. Quadratic Equations",

                    topics: [
                        "Nature of roots",
                        "Discriminant analysis",
                        "Location of roots",
                        "Symmetric functions of roots",
                        "Transformation of equations"
                    ]

                },



                {
                    title: "4. Sequences and Series",

                    topics: [
                        "AP, GP, HP",
                        "Special series",
                        "Sigma notation",
                        "Recurrence relations",
                        "Mathematical induction"
                    ]

                },



                {
                    title: "5. Permutations and Combinations",

                    topics: [
                        "Fundamental counting principle",
                        "Circular permutations",
                        "Restricted arrangements",
                        "Combinations with conditions",
                        "Binomial theorem applications"
                    ]

                },



                {
                    title: "6. Binomial Theorem",

                    topics: [
                        "General expansion",
                        "Middle term",
                        "Greatest coefficient",
                        "Binomial identities",
                        "Multinomial concepts"
                    ]

                },



                {
                    title: "7. Probability",

                    topics: [
                        "Classical probability",
                        "Conditional probability",
                        "Bayes theorem",
                        "Independent events",
                        "Random experiments"
                    ]

                },



                {
                    title: "8. Coordinate Geometry",

                    topics: [

                        "Straight Line",

                        "Slope concepts",
                        "Family of lines",
                        "Distance formulas",
                        "Angle between lines",

                        "Circle",

                        "Standard equation",
                        "Tangents",
                        "Chord properties",
                        "Family of circles",

                        "Conic Sections",

                        "Parabola",
                        "Ellipse",
                        "Hyperbola",
                        "Tangents and normals",
                        "Parametric representation"

                    ]

                },



                {
                    title: "9. Trigonometry",

                    topics: [
                        "Trigonometric identities",
                        "Compound angles",
                        "Multiple angles",
                        "Inverse trigonometric functions",
                        "Trigonometric equations"
                    ]

                },



                {
                    title: "10. Vectors",

                    topics: [
                        "Vector algebra",
                        "Dot product",
                        "Cross product",
                        "Applications in geometry"
                    ]

                },



                {
                    title: "11. Statistics",

                    topics: [
                        "Measures of central tendency",
                        "Dispersion",
                        "Standard deviation",
                        "Probability distributions"
                    ]

                }


            ]

        }

    ];

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-600 via-cyan-600 to-indigo-600">


            {/* NAVBAR */}

            <nav className="bg-white/70 backdrop-blur-lg shadow-md sticky top-0 z-[999]">


                <div className="flex justify-between items-center px-6 md:px-10 py-4">


                    <div
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={goToHome}
                    >

                        <img
                            src={logo}
                            alt="Bhayat Logo"
                            className="h-12 w-auto object-contain scale-[3] origin-left"
                        />

                    </div>




                    <div className="hidden md:flex items-center gap-6 font-semibold">


                        <a
                            onClick={goToHome}
                            className="cursor-pointer hover:text-blue-600"
                        >
                            Home
                        </a>



                        <a
                            onClick={goToAbout}
                            className="cursor-pointer hover:text-blue-600"
                        >
                            About
                        </a>




                        <div className="relative">


                            <button
                                onClick={() => setShowAwards(!showAwards)}
                                className="hover:text-blue-600"
                            >
                                Awards
                            </button>



                            {
                                showAwards &&

                                <div className="absolute top-10 left-0 bg-white shadow-lg rounded-lg p-3 w-52">


                                    <button
                                        onClick={() => navigate("/Student_Award")}
                                        className="block py-2 hover:text-blue-600"
                                    >
                                        Student Awards
                                    </button>



                                    <button
                                        onClick={() => navigate("/School_Award")}
                                        className="block py-2 hover:text-blue-600"
                                    >
                                        School Awards
                                    </button>



                                </div>

                            }


                        </div>





                        <a
                            onClick={goToOlympiads}
                            className="cursor-pointer hover:text-blue-600"
                        >
                            Olympiads
                        </a>




                        <a
                            onClick={goToScholarship}
                            className="cursor-pointer hover:text-blue-600"
                        >
                            Scholarship
                        </a>







                        {
                            isLoggedIn ?


                                <div className="flex items-center gap-3">


                                    <span>
                                        👤 {user.name || role}
                                    </span>



                                    <button

                                        onClick={() => {

                                            if (role === "student") navigate("/Student_Dashboard");
                                            if (role === "coordinator") navigate("/Coordinator_Dashboard");
                                            if (role === "volunteer") navigate("/Volunteer_Dashboard");
                                            if (role === "school") navigate("/School_Dashboard");

                                        }}

                                        className="border border-blue-600 text-blue-600 px-4 py-2 rounded-full"
                                    >
                                        Dashboard
                                    </button>




                                    <button

                                        onClick={() => {

                                            localStorage.clear();
                                            navigate("/login");

                                        }}

                                        className="border border-red-600 text-red-600 px-4 py-2 rounded-full"
                                    >
                                        Logout
                                    </button>


                                </div>



                                :


                                <div className="flex gap-3">


                                    <button
                                        onClick={goToLogin}
                                        className="border border-blue-600 text-blue-600 px-4 py-2 rounded-full"
                                    >
                                        Login
                                    </button>




                                    <button
                                        onClick={goToSignup}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-full"
                                    >
                                        Sign Up
                                    </button>


                                </div>


                        }


                    </div>





                    <button

                        className="md:hidden text-3xl"

                        onClick={() => setMenuOpen(!menuOpen)}

                    >
                        ☰
                    </button>


                </div>


            </nav>






            {/* CONTENT */}


            <div className="py-12 px-4 md:px-8">



                <div className="text-center text-white mb-10">


                    <h1 className="text-4xl md:text-5xl font-bold">
                        CLASS XI - MATHEMATICS
                    </h1>



                    <p className="mt-3 text-lg">
                        National Olympiad Mathematics Syllabus
                    </p>


                </div>







                <div className="max-w-6xl mx-auto">


                    {

                        syllabusData.map((item, index) => (


                            <div

                                key={index}

                                className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden mb-6"

                            >



                                <div className="p-5 border-b">


                                    <span

                                        className={`bg-gradient-to-r ${item.color} text-white px-5 py-2 rounded-full font-bold`}

                                    >

                                        {item.subject}

                                    </span>


                                </div>






                                <div className="p-6 space-y-5">



                                    {


                                        item.content.map((chapter, i) => (



                                            <div

                                                key={i}

                                                className={`bg-gradient-to-r ${item.lightBg} border ${item.border} rounded-xl p-5`}

                                            >




                                                <h2

                                                    className={`${item.text} text-xl font-bold mb-3`}

                                                >

                                                    {chapter.title}

                                                </h2>






                                                <ul className="space-y-2">



                                                    {


                                                        chapter.topics.map((topic, idx) => (



                                                            <li

                                                                key={idx}

                                                                className="flex gap-2 text-gray-700"

                                                            >


                                                                <span className="text-blue-600">
                                                                    •
                                                                </span>



                                                                <span>
                                                                    {topic}
                                                                </span>



                                                            </li>



                                                        ))


                                                    }



                                                </ul>





                                            </div>



                                        ))


                                    }



                                </div>




                            </div>



                        ))


                    }



                </div>




            </div>






            <footer className="text-center text-white py-6">

                © 2026 BHAYAT. All Rights Reserved.

            </footer>




        </div>


    );


}


export default Class11Mathematics;