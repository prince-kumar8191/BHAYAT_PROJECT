import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class12Biology() {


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
                    title: "1. Reproduction in Organisms",

                    topics: [
                        "Lifespan",
                        "Life Cycle Patterns",
                        "Asexual Reproduction",
                        "Binary Fission",
                        "Budding",
                        "Fragmentation",
                        "Spore Formation",
                        "Vegetative Propagation",
                        "Sexual Reproduction",
                        "Pre-fertilization Events",
                        "Fertilization",
                        "Post-fertilization Events"
                    ]

                },



                {
                    title: "2. Sexual Reproduction in Flowering Plants",

                    topics: [
                        "Structure of Flower",
                        "Microsporogenesis",
                        "Male Gametophyte",
                        "Megasporogenesis",
                        "Female Gametophyte",
                        "Pollination",
                        "Self-Pollination",
                        "Cross-Pollination",
                        "Pollinating Agents",
                        "Pollen-Pistil Interaction",
                        "Double Fertilization",
                        "Endosperm Development",
                        "Embryo Development",
                        "Seed Formation",
                        "Fruit Formation",
                        "Apomixis",
                        "Polyembryony"
                    ]

                },



                {
                    title: "3. Human Reproduction",

                    topics: [
                        "Male Reproductive System",
                        "Female Reproductive System",
                        "Gametogenesis",
                        "Spermatogenesis",
                        "Oogenesis",
                        "Menstrual Cycle",
                        "Fertilization",
                        "Implantation",
                        "Pregnancy",
                        "Placenta",
                        "Parturition",
                        "Lactation",
                        "Hormonal Regulation"
                    ]

                },



                {
                    title: "4. Reproductive Health",

                    topics: [
                        "Population Explosion",
                        "Birth Control Methods",
                        "Natural Methods",
                        "Barrier Methods",
                        "IUDs",
                        "Oral Contraceptives",
                        "Medical Termination of Pregnancy (MTP)",
                        "Sexually Transmitted Infections (STIs)",
                        "Infertility",
                        "Assisted Reproductive Technologies (ART)",
                        "IVF",
                        "ICSI",
                        "GIFT",
                        "ZIFT",
                        "Amniocentesis"
                    ]

                },



                {
                    title: "5. Principles of Inheritance and Variation",

                    topics: [
                        "Mendel's Laws",
                        "Monohybrid Cross",
                        "Dihybrid Cross",
                        "Test Cross",
                        "Incomplete Dominance",
                        "Codominance",
                        "Multiple Alleles",
                        "Blood Groups",
                        "Pleiotropy",
                        "Polygenic Inheritance",
                        "Linkage",
                        "Crossing Over",
                        "Sex Determination",
                        "Sex-Linked Inheritance",
                        "Pedigree Analysis",
                        "Chromosomal Disorders",
                        "Down Syndrome",
                        "Turner Syndrome",
                        "Klinefelter Syndrome"
                    ]

                },



                {
                    title: "6. Molecular Basis of Inheritance",

                    topics: [
                        "DNA Structure",
                        "RNA Structure",
                        "DNA Packaging",
                        "DNA Replication",
                        "Transcription",
                        "Genetic Code",
                        "Translation",
                        "Gene Expression",
                        "Operon Concept",
                        "Lac Operon",
                        "Human Genome Project",
                        "DNA Fingerprinting",
                        "Mutations"
                    ]

                },



                {
                    title: "7. Evolution",

                    topics: [
                        "Origin of Life",
                        "Theories of Evolution",
                        "Evidences of Evolution",
                        "Adaptive Radiation",
                        "Natural Selection",
                        "Hardy-Weinberg Principle",
                        "Genetic Drift",
                        "Gene Flow",
                        "Mutation",
                        "Speciation",
                        "Human Evolution"
                    ]

                },



                {
                    title: "8. Human Health and Disease",

                    topics: [
                        "Pathogens",
                        "Immunity",
                        "Innate Immunity",
                        "Acquired Immunity",
                        "Humoral Immunity",
                        "Cell-Mediated Immunity",
                        "Antibodies",
                        "Vaccination",
                        "AIDS",
                        "Cancer",
                        "Drug and Alcohol Abuse",
                        "Allergy",
                        "Autoimmune Disorders"
                    ]

                },



                {
                    title: "9. Strategies for Enhancement in Food Production",

                    topics: [
                        "Animal Husbandry",
                        "Dairy Farming",
                        "Poultry Farming",
                        "Fisheries",
                        "Apiculture",
                        "Plant Breeding",
                        "Tissue Culture",
                        "Single Cell Protein (SCP)",
                        "Biofortification"
                    ]

                },



                {
                    title: "10. Microbes in Human Welfare",

                    topics: [
                        "Microbes in Household Products",
                        "Fermentation",
                        "Antibiotics",
                        "Microbes in Sewage Treatment",
                        "Biogas Production",
                        "Biofertilizers",
                        "Biopesticides",
                        "Industrial Products from Microbes"
                    ]

                },



                {
                    title: "11. Biotechnology: Principles and Processes",

                    topics: [
                        "Genetic Engineering",
                        "Restriction Enzymes",
                        "Cloning Vectors",
                        "Plasmids",
                        "Recombinant DNA Technology",
                        "PCR",
                        "Gel Electrophoresis",
                        "Transformation",
                        "Bioreactors",
                        "Downstream Processing"
                    ]

                },



                {
                    title: "12. Biotechnology and Its Applications",

                    topics: [
                        "Genetically Modified Organisms (GMOs)",
                        "Bt Cotton",
                        "RNA Interference (RNAi)",
                        "Gene Therapy",
                        "Molecular Diagnosis",
                        "ELISA",
                        "Transgenic Animals",
                        "Biopatents",
                        "Bioethics"
                    ]

                },



                {
                    title: "13. Organisms and Populations",

                    topics: [
                        "Population Attributes",
                        "Population Growth",
                        "Exponential Growth",
                        "Logistic Growth",
                        "Population Interactions",
                        "Mutualism",
                        "Predation",
                        "Competition",
                        "Parasitism",
                        "Commensalism",
                        "Adaptations"
                    ]

                },



                {
                    title: "14. Ecosystem",

                    topics: [
                        "Ecosystem Structure",
                        "Components of Ecosystem",
                        "Food Chain",
                        "Food Web",
                        "Ecological Pyramids",
                        "Energy Flow",
                        "Ecological Succession",
                        "Nutrient Cycling",
                        "Carbon Cycle",
                        "Phosphorus Cycle"
                    ]

                },



                {
                    title: "15. Biodiversity and Conservation",

                    topics: [
                        "Levels of Biodiversity",
                        "Biodiversity Patterns",
                        "Species-Area Relationship",
                        "Biodiversity Loss"
                    ]

                },



                {
                    title: "16. Environmental Issues",

                    topics: [
                        "Air Pollution",
                        "Water Pollution",
                        "Eutrophication",
                        "Biomagnification",
                        "Solid Waste Management",
                        "Greenhouse Effect",
                        "Global Warming",
                        "Ozone Depletion",
                        "Acid Rain",
                        "Environmental Laws"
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
                        CLASS XII - BIOLOGY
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


export default Class12Biology;