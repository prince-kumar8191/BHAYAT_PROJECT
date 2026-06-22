import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class11Chemistry(){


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



const syllabusData=[


{
subject:"Chemistry",

color:"from-pink-500 to-rose-600",
lightBg:"from-pink-50 to-rose-50",
border:"border-pink-200",
text:"text-pink-700",


content:[


{
title:"1. Some Basic Concepts of Chemistry",

topics:[

"Nature of Matter",
"Laws of Chemical Combination",
"Dalton's Atomic Theory",
"Atomic and Molecular Mass",
"Mole Concept",
"Molar Mass",
"Percentage Composition",
"Empirical Formula",
"Molecular Formula",
"Stoichiometry",
"Limiting Reagent",
"Concentration Terms",
"Olympiad Numerical Problems"

]

},



{
title:"2. Structure of Atom",

topics:[

"Discovery of Electron, Proton and Neutron",
"Atomic Models",
"Bohr's Atomic Theory",
"Electromagnetic Radiation",
"Photoelectric Effect",
"Dual Nature of Matter",
"de Broglie Equation",
"Heisenberg Uncertainty Principle",
"Quantum Numbers",
"Atomic Orbitals",
"Electronic Configuration",
"Aufbau Principle",
"Pauli Exclusion Principle",
"Hund's Rule",
"Stability of Half-filled and Fully-filled Orbitals"

]

},



{
title:"3. Classification of Elements and Periodicity",

topics:[

"Modern Periodic Table",
"Periodic Trends",
"Atomic Radius",
"Ionic Radius",
"Ionization Enthalpy",
"Electron Gain Enthalpy",
"Electronegativity",
"Metallic and Non-Metallic Character",
"Anomalous Properties",
"Diagonal Relationship"

]

},



{
title:"4. Chemical Bonding and Molecular Structure",

topics:[

"Kossel-Lewis Theory",
"Ionic Bond",
"Covalent Bond",
"Coordinate Bond",
"Octet Rule",
"Lewis Structures",
"Resonance",
"Formal Charge",
"VSEPR Theory",
"Hybridization",
"Molecular Geometry",
"Molecular Orbital Theory (MOT)",
"Bond Parameters",
"Hydrogen Bonding",
"Dipole Moment"

]

},



{
title:"5. States of Matter",

topics:[

"Gaseous State",
"Gas Laws",
"Ideal Gas Equation",
"Kinetic Theory of Gases",
"Real Gases",
"Van der Waals Equation",
"Liquefaction of Gases",
"Liquid State",
"Surface Tension",
"Viscosity",
"Vapour Pressure"

]

},



{
title:"6. Thermodynamics",

topics:[

"System and Surroundings",
"Types of Systems",
"State Functions",
"Internal Energy",
"Enthalpy",
"Heat Capacity",
"Hess's Law",
"First Law of Thermodynamics",
"Spontaneous Processes",
"Entropy",
"Gibbs Free Energy",
"Thermochemistry",
"Calorimetry"

]

},

{
title:"7. Equilibrium",

topics:[

"Dynamic Equilibrium",
"Law of Mass Action",
"Equilibrium Constant",
"Le Chatelier's Principle",
"Homogeneous Equilibrium",
"Heterogeneous Equilibrium",
"Ionic Equilibrium",
"Acids and Bases",
"pH and pOH",
"Buffer Solutions",
"Hydrolysis",
"Solubility Product (Ksp)",
"Common Ion Effect"

]

},



{
title:"8. Redox Reactions",

topics:[

"Oxidation and Reduction",
"Oxidation Number",
"Oxidizing and Reducing Agents",
"Balancing Redox Equations",
"Ion-Electron Method",
"Redox Titrations",
"Electrode Processes"

]

},



{
title:"9. Hydrogen",

topics:[

"Position of Hydrogen",
"Isotopes of Hydrogen",
"Preparation and Properties",
"Hydrides",
"Water",
"Hydrogen Peroxide",
"Heavy Water"

]

},



{
title:"10. s-Block Elements",

topics:[

"Alkali Metals",
"Alkaline Earth Metals",
"Important Compounds",
"Anomalous Behaviour",
"Biological Importance",
"Industrial Applications"

]

},



{
title:"11. p-Block Elements (Group 13 & 14)",

topics:[

"Boron Family",
"Carbon Family",
"Important Compounds",
"Trends in Properties",
"Borax",
"Boric Acid",
"Carbon Compounds",
"Silicon Compounds"

]

},



{
title:"12. Organic Chemistry – Basic Principles and Techniques",

topics:[

"Classification of Organic Compounds",
"IUPAC Nomenclature",
"Structural Isomerism",
"Stereoisomerism (Introduction)",
"Electronic Effects",
"Inductive Effect",
"Resonance Effect",
"Hyperconjugation",
"Reaction Intermediates",
"Carbocation",
"Carbanion",
"Free Radical",
"Organic Reaction Mechanisms",
"Purification Techniques",
"Qualitative Analysis",
"Quantitative Analysis"

]

},



{
title:"13. Hydrocarbons",

topics:[

"Alkanes",
"Alkenes",
"Alkynes",
"Aromatic Hydrocarbons",
"Preparation Methods",
"Physical Properties",
"Chemical Reactions",
"Electrophilic Substitution",
"Addition Reactions",
"Markovnikov Rule",
"Anti-Markovnikov Rule",
"Aromaticity"

]

},



{
title:"14. Environmental Chemistry",

topics:[

"Environmental Pollution",
"Air Pollution",
"Water Pollution",
"Soil Pollution",
"Green Chemistry",
"Atmospheric Chemistry",
"Ozone Layer Depletion",
"Greenhouse Effect"

]

},


]

}

];



return (

<div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-red-600">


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
CLASS XI - CHEMISTRY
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


export default Class11Chemistry;