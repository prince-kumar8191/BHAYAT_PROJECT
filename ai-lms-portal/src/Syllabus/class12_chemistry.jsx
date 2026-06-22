import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class12Chemistry() {


const [menuOpen,setMenuOpen] = useState(false);
const [showAwards,setShowAwards] = useState(false);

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



const goToLogin = ()=>navigate("/login");
const goToSignup = ()=>navigate("/signup");
const goToAbout = ()=>navigate("/about");
const goToScholarship = ()=>navigate("/scholarship");
const goToHome = ()=>navigate("/");
const goToOlympiads = ()=>navigate("/olympiads");



const syllabusData = [


{
subject:"Chemistry",

color:"from-pink-500 to-rose-600",
lightBg:"from-pink-50 to-rose-50",
border:"border-pink-200",
text:"text-pink-700",



content:[


{
title:"1. Solutions",

topics:[
"Types of Solutions",
"Concentration Terms (Molarity, Molality, Mole Fraction)",
"Solubility",
"Vapour Pressure",
"Raoult's Law",
"Henry's Law",
"Ideal and Non-Ideal Solutions",
"Positive and Negative Deviations",
"Colligative Properties",
"Relative Lowering of Vapour Pressure",
"Elevation of Boiling Point",
"Depression of Freezing Point",
"Osmotic Pressure",
"Van't Hoff Factor",
"Association and Dissociation of Solutes"
]

},



{
title:"2. Electrochemistry",

topics:[
"Redox Reactions",
"Electrochemical Cells",
"Galvanic and Electrolytic Cells",
"Cell Notation",
"Standard Electrode Potential",
"EMF of Cell",
"Nernst Equation",
"Gibbs Energy and Cell Potential",
"Conductance",
"Molar and Equivalent Conductivity",
"Kohlrausch's Law",
"Electrolysis",
"Faraday's Laws",
"Batteries",
"Fuel Cells",
"Corrosion"
]

},



{
title:"3. Chemical Kinetics",

topics:[
"Rate of Reaction",
"Factors Affecting Rate",
"Rate Law",
"Order of Reaction",
"Molecularity",
"Integrated Rate Equations",
"First Order Reactions",
"Half-Life Period",
"Pseudo First Order Reactions",
"Arrhenius Equation",
"Activation Energy",
"Collision Theory",
"Catalysis"
]

},



{
title:"4. d- and f-Block Elements",

topics:[
"Electronic Configuration",
"General Characteristics",
"Oxidation States",
"Magnetic Properties",
"Colour of Compounds",
"Catalytic Properties",
"Alloy Formation",
"Interstitial Compounds",
"Lanthanides",
"Lanthanide Contraction",
"Actinides",
"Potassium Dichromate",
"Potassium Permanganate"
]

},



{
title:"5. Coordination Compounds",

topics:[
"Werner's Theory",
"Coordination Number",
"Ligands and Types",
"Nomenclature",
"Structural Isomerism",
"Geometrical Isomerism",
"Optical Isomerism",
"Valence Bond Theory (VBT)",
"Crystal Field Theory (CFT)",
"Crystal Field Splitting",
"High Spin and Low Spin Complexes",
"CFSE",
"Magnetic Properties",
"Chelation"
]

},



{
title:"6. Haloalkanes and Haloarenes",

topics:[
"Classification",
"Preparation Methods",
"Physical Properties",
"SN1 Mechanism",
"SN2 Mechanism",
"E1 Mechanism",
"E2 Mechanism",
"Racemization",
"Walden Inversion",
"Grignard Reagent",
"Wurtz Reaction",
"Finkelstein Reaction",
"Swarts Reaction",
"Sandmeyer Reaction",
"Elimination Reactions",
"Zaitsev Rule"
]

},



{
title:"7. Alcohols, Phenols and Ethers",

topics:[
"Classification",
"Preparation Methods",
"Physical Properties",
"Hydrogen Bonding",
"Acidity of Alcohols and Phenols",
"Lucas Test",
"Oxidation of Alcohols",
"Dehydration Reactions",
"Williamson Ether Synthesis",
"Cleavage of Ethers",
"Kolbe Reaction",
"Reimer-Tiemann Reaction",
"Electrophilic Substitution in Phenols"
]

},



{
title:"8. Aldehydes, Ketones and Carboxylic Acids",

topics:[
"Classification",
"Preparation Methods",
"Nucleophilic Addition Reactions",
"Aldol Condensation",
"Cannizzaro Reaction",
"Clemmensen Reduction",
"Wolff-Kishner Reduction",
"Haloform Reaction",
"Tollens Test",
"Fehling Test",
"Acidity of Carboxylic Acids",
"Decarboxylation",
"Perkin Reaction",
"Conversion Reactions"
]

},



{
title:"9. Amines - Nitrogen Containing Organic Compounds",

topics:[
"Classification",
"Preparation Methods",
"Basicity of Amines",
"Gabriel Phthalimide Synthesis",
"Hofmann Bromamide Reaction",
"Hinsberg Test",
"Carbylamine Test",
"Diazotization",
"Diazonium Salts",
"Sandmeyer Reaction",
"Coupling Reactions",
"Aromatic Amines"
]

},



{
title:"10. Biomolecules",

topics:[
"Carbohydrates",
"Glucose",
"Fructose",
"Sucrose",
"Starch",
"Cellulose",
"D/L Configuration",
"Mutarotation",
"Glycosidic Linkage",
"Proteins",
"Amino Acids",
"Peptide Bond",
"Protein Structure",
"Denaturation",
"Enzymes",
"Vitamins",
"Nucleic Acids",
"DNA",
"RNA",
"Nucleotides"
]

}


]

}


];


return (

<div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-purple-600">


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
className="cursor-pointer hover:text-pink-600"
>
Home
</a>



<a
onClick={goToAbout}
className="cursor-pointer hover:text-pink-600"
>
About
</a>



<div className="relative">


<button
onClick={()=>setShowAwards(!showAwards)}
className="hover:text-pink-600"
>
Awards
</button>



{
showAwards &&

<div className="absolute top-10 left-0 bg-white shadow-lg rounded-lg p-3 w-52">


<button
onClick={()=>navigate("/Student_Award")}
className="block py-2 hover:text-pink-600"
>
Student Awards
</button>


<button
onClick={()=>navigate("/School_Award")}
className="block py-2 hover:text-pink-600"
>
School Awards
</button>


</div>

}


</div>




<a
onClick={goToOlympiads}
className="cursor-pointer hover:text-pink-600"
>
Olympiads
</a>



<a
onClick={goToScholarship}
className="cursor-pointer hover:text-pink-600"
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
onClick={()=>{
if(role==="student") navigate("/Student_Dashboard");
if(role==="coordinator") navigate("/Coordinator_Dashboard");
if(role==="volunteer") navigate("/Volunteer_Dashboard");
if(role==="school") navigate("/School_Dashboard");
}}
className="border border-pink-600 text-pink-600 px-4 py-2 rounded-full"
>
Dashboard
</button>



<button
onClick={()=>{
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
className="border border-pink-600 text-pink-600 px-4 py-2 rounded-full"
>
Login
</button>



<button
onClick={goToSignup}
className="bg-pink-600 text-white px-4 py-2 rounded-full"
>
Sign Up
</button>


</div>


}



</div>




<button
className="md:hidden text-3xl"
onClick={()=>setMenuOpen(!menuOpen)}
>
☰
</button>


</div>


</nav>






{/* CONTENT */}



<div className="py-12 px-4 md:px-8">


<div className="text-center text-white mb-10">


<h1 className="text-4xl md:text-5xl font-bold">
CLASS XII - CHEMISTRY
</h1>


<p className="mt-3 text-lg">
National Olympiad Chemistry Syllabus
</p>


</div>






<div className="max-w-6xl mx-auto">


{
syllabusData.map((item,index)=>(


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
item.content.map((chapter,i)=>(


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
chapter.topics.map((topic,idx)=>(


<li
key={idx}
className="flex gap-2 text-gray-700"
>


<span className="text-pink-600">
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


export default Class12Chemistry;