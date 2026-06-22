import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class11Biology() {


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
            subject: "Biology",

            color: "from-green-500 to-emerald-600",
            lightBg: "from-green-50 to-emerald-50",
            border: "border-green-200",
            text: "text-green-700",


            content: [


                {
                    title: "1. The Living World",

                    topics: [
                        "Characteristics of Living Organisms",
                        "Biodiversity",
                        "Taxonomy and Systematics",
                        "Binomial Nomenclature",
                        "Taxonomic Hierarchy",
                        "Species Concept",
                        "Biological Collections",
                        "Modern Classification Systems"
                    ]

                },



                {
                    title: "2. Biological Classification",

                    topics: [
                        "Five Kingdom Classification",
                        "Three Domain System",
                        "Monera",
                        "Protista",
                        "Fungi",
                        "Viruses",
                        "Viroids",
                        "Lichens",
                        "Evolutionary Relationships"
                    ]

                },



                {
                    title: "3. Plant Kingdom",

                    topics: [
                        "Algae",
                        "Bryophytes",
                        "Pteridophytes",
                        "Gymnosperms",
                        "Plant Life Cycles",
                        "Alternation of Generations",
                        "Comparative Plant Classification",
                        "Evolution of Plants"
                    ]

                },



                {
                    title: "4. Animal Kingdom",

                    topics: [
                        "Basis of Animal Classification",
                        "Non-Chordates",
                        "Chordates",
                        "Symmetry and Coelom",
                        "Levels of Organisation",
                        "Animal Phyla Characteristics",
                        "Comparative Zoology"
                    ]

                },



                {
                    title: "5. Morphology of Flowering Plants",

                    topics: [
                        "Root System",
                        "Stem Modifications",
                        "Leaf Morphology",
                        "Inflorescence",
                        "Flower Structure",
                        "Fruits and Seeds",
                        "Floral Formula",
                        "Family Solanaceae",
                        "Family Fabaceae",
                        "Family Liliaceae"
                    ]

                },



                {
                    title: "6. Anatomy of Flowering Plants",

                    topics: [
                        "Plant Tissues",
                        "Meristematic Tissue",
                        "Permanent Tissue",
                        "Xylem and Phloem",
                        "Monocot and Dicot Anatomy",
                        "Secondary Growth",
                        "Tissue Systems"
                    ]

                },



                {
                    title: "7. Structural Organisation in Animals",

                    topics: [
                        "Animal Tissues",
                        "Epithelial Tissue",
                        "Connective Tissue",
                        "Muscular Tissue",
                        "Nervous Tissue",
                        "Frog Morphology",
                        "Frog Anatomy",
                        "Organ Systems"
                    ]

                },



                {
                    title: "8. Cell: The Unit of Life",

                    topics: [
                        "Cell Theory",
                        "Prokaryotic Cells",
                        "Eukaryotic Cells",
                        "Cell Membrane",
                        "Cell Wall",
                        "Nucleus",
                        "Endoplasmic Reticulum",
                        "Golgi Apparatus",
                        "Lysosomes",
                        "Ribosomes",
                        "Mitochondria",
                        "Plastids",
                        "Cytoskeleton",
                        "Cilia and Flagella"
                    ]

                },




                {
                    title: "9. Biomolecules",

                    topics: [
                        "Carbohydrates",
                        "Proteins",
                        "Lipids",
                        "Nucleic Acids",
                        "Enzymes",
                        "Vitamins",
                        "Biomolecular Structure",
                        "Enzyme Kinetics",
                        "Metabolism Basics"
                    ]

                },



                {
                    title: "10. Cell Cycle and Cell Division",

                    topics: [
                        "Cell Cycle Phases",
                        "Mitosis",
                        "Meiosis",
                        "Chromosome Behaviour",
                        "Cell Cycle Regulation",
                        "Significance of Cell Division"
                    ]

                },



                {
                    title: "11. Transport in Plants",

                    topics: [
                        "Water Transport",
                        "Mineral Transport",
                        "Diffusion",
                        "Osmosis",
                        "Plasmolysis",
                        "Transpiration",
                        "Ascent of Sap",
                        "Translocation of Food"
                    ]

                },



                {
                    title: "12. Mineral Nutrition",

                    topics: [
                        "Essential Elements",
                        "Deficiency Symptoms",
                        "Nitrogen Cycle",
                        "Biological Nitrogen Fixation",
                        "Hydroponics"
                    ]

                },



                {
                    title: "13. Photosynthesis in Higher Plants",

                    topics: [
                        "Photosynthetic Pigments",
                        "Light Reaction",
                        "Dark Reaction",
                        "Calvin Cycle",
                        "C3 Pathway",
                        "C4 Pathway",
                        "CAM Pathway",
                        "Photorespiration",
                        "Factors Affecting Photosynthesis"
                    ]

                },



                {
                    title: "14. Respiration in Plants",

                    topics: [
                        "Glycolysis",
                        "Krebs Cycle",
                        "Electron Transport Chain",
                        "Fermentation",
                        "Respiratory Quotient",
                        "Energy Yield"
                    ]

                },



                {
                    title: "15. Plant Growth and Development",

                    topics: [
                        "Growth Phases",
                        "Growth Curves",
                        "Plant Hormones",
                        "Auxins",
                        "Gibberellins",
                        "Cytokinins",
                        "Ethylene",
                        "ABA",
                        "Photoperiodism",
                        "Vernalization"
                    ]

                },



                {
                    title: "16. Digestion and Absorption",

                    topics: [
                        "Human Digestive System",
                        "Digestive Enzymes",
                        "Absorption Mechanism",
                        "Digestive Disorders"
                    ]

                },



                {
                    title: "17. Breathing and Exchange of Gases",

                    topics: [
                        "Respiratory System",
                        "Mechanism of Breathing",
                        "Gas Exchange",
                        "Oxygen Transport",
                        "Respiratory Disorders"
                    ]

                },



                {
                    title: "18. Body Fluids and Circulation",

                    topics: [
                        "Blood Composition",
                        "Blood Groups",
                        "Human Heart",
                        "Cardiac Cycle",
                        "ECG",
                        "Double Circulation",
                        "Blood Pressure"
                    ]

                },



                {
                    title: "19. Excretory Products and Elimination",

                    topics: [
                        "Human Excretory System",
                        "Nephron",
                        "Urine Formation",
                        "Kidney Function",
                        "Osmoregulation"
                    ]

                },



                {
                    title: "20. Locomotion and Movement",

                    topics: [
                        "Skeletal System",
                        "Joints",
                        "Muscle Contraction",
                        "Disorders of Muscular System"
                    ]

                },



                {
                    title: "21. Neural Control and Coordination",

                    topics: [
                        "Neuron Structure",
                        "Nerve Impulse",
                        "Central Nervous System",
                        "Peripheral Nervous System",
                        "Reflex Action",
                        "Sense Organs"
                    ]

                },



                {
                    title: "22. Chemical Coordination and Integration",

                    topics: [
                        "Endocrine Glands",
                        "Hormones",
                        "Mechanism of Hormonal Action",
                        "Feedback Regulation",
                        "Endocrine Disorders"
                    ]


                },

            ]
        }
    ]


    return (

        <div className="min-h-screen bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600">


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
                            className="cursor-pointer hover:text-green-600"
                        >
                            Home
                        </a>



                        <a
                            onClick={goToAbout}
                            className="cursor-pointer hover:text-green-600"
                        >
                            About
                        </a>




                        <div className="relative">


                            <button
                                onClick={() => setShowAwards(!showAwards)}
                                className="hover:text-green-600"
                            >
                                Awards
                            </button>



                            {
                                showAwards &&

                                <div className="absolute top-10 left-0 bg-white shadow-lg rounded-lg p-3 w-52">


                                    <button
                                        onClick={() => navigate("/Student_Award")}
                                        className="block py-2 hover:text-green-600"
                                    >
                                        Student Awards
                                    </button>


                                    <button
                                        onClick={() => navigate("/School_Award")}
                                        className="block py-2 hover:text-green-600"
                                    >
                                        School Awards
                                    </button>


                                </div>

                            }


                        </div>





                        <a
                            onClick={goToOlympiads}
                            className="cursor-pointer hover:text-green-600"
                        >
                            Olympiads
                        </a>




                        <a
                            onClick={goToScholarship}
                            className="cursor-pointer hover:text-green-600"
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

                                        className="border border-green-600 text-green-600 px-4 py-2 rounded-full"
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
                                        className="border border-green-600 text-green-600 px-4 py-2 rounded-full"
                                    >
                                        Login
                                    </button>




                                    <button
                                        onClick={goToSignup}
                                        className="bg-green-600 text-white px-4 py-2 rounded-full"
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
                        CLASS XI - BIOLOGY
                    </h1>


                    <p className="mt-3 text-lg">
                        National Olympiad Biology Syllabus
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


                                                                <span className="text-green-600">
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


export default Class11Biology;