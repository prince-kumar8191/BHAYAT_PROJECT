import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class12Physics() {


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
subject:"Physics",

color:"from-violet-500 to-indigo-600",
lightBg:"from-violet-50 to-indigo-50",
border:"border-violet-200",
text:"text-violet-700",



content:[


{
title:"1. Electric Charges and Fields",

topics:[
"Electric Charge",
"Properties of Charge",
"Coulomb's Law",
"Superposition Principle",
"Electric Field",
"Electric Field Lines",
"Electric Dipole",
"Electric Dipole in Uniform Electric Field",
"Electric Flux",
"Gauss's Law",
"Applications of Gauss's Law",
"Infinite Line Charge",
"Infinite Plane Sheet",
"Spherical Shell"
]
},



{
title:"2. Electrostatic Potential and Capacitance",

topics:[
"Electric Potential",
"Potential Difference",
"Potential due to Point Charge",
"Equipotential Surfaces",
"Potential Energy of Charges",
"Capacitors",
"Parallel Plate Capacitor",
"Dielectrics",
"Combination of Capacitors",
"Energy Stored in Capacitor"
]
},



{
title:"3. Current Electricity",

topics:[
"Electric Current",
"Drift Velocity",
"Mobility",
"Ohm's Law",
"Resistance",
"Resistivity",
"Conductivity",
"Temperature Dependence of Resistance",
"Series and Parallel Combination",
"Kirchhoff's Laws",
"Wheatstone Bridge",
"Meter Bridge",
"Potentiometer",
"Electrical Power"
]
},



{
title:"4. Moving Charges and Magnetism",

topics:[
"Magnetic Field",
"Biot-Savart Law",
"Ampere's Circuital Law",
"Magnetic Field due to Straight Wire",
"Magnetic Field due to Circular Loop",
"Magnetic Field due to Solenoid",
"Lorentz Force",
"Motion of Charged Particle",
"Cyclotron",
"Force Between Parallel Conductors",
"Galvanometer"
]
},



{
title:"5. Magnetism and Matter",

topics:[
"Bar Magnet",
"Magnetic Dipole",
"Earth's Magnetism",
"Magnetic Elements",
"Dia-, Para-, and Ferromagnetism",
"Magnetic Susceptibility",
"Hysteresis"
]
},



{
title:"6. Electromagnetic Induction",

topics:[
"Magnetic Flux",
"Faraday's Laws",
"Lenz's Law",
"Motional EMF",
"Self Induction",
"Mutual Induction",
"Eddy Currents",
"Inductors",
"Energy Stored in Inductor"
]
},



{
title:"7. Alternating Current",

topics:[
"Alternating Current",
"RMS and Peak Values",
"AC Through Resistor",
"AC Through Inductor",
"AC Through Capacitor",
"LCR Circuits",
"Resonance",
"Power Factor",
"Transformers"
]
},



{
title:"8. Electromagnetic Waves",

topics:[
"Maxwell's Theory",
"Displacement Current",
"Electromagnetic Wave Characteristics",
"EM Spectrum",
"Radio Waves",
"Microwaves",
"Infrared",
"Visible Light",
"Ultraviolet",
"X-rays",
"Gamma Rays"
]
},



{
title:"9. Ray Optics and Optical Instruments",

topics:[
"Reflection of Light",
"Refraction of Light",
"Total Internal Reflection",
"Prism",
"Lens Formula",
"Lens Maker's Formula",
"Combination of Lenses",
"Optical Instruments",
"Microscope",
"Telescope",
"Optical Aberrations (Olympiad Level)"
]
},



{
title:"10. Wave Optics",

topics:[
"Huygens Principle",
"Interference of Light",
"Young's Double Slit Experiment",
"Diffraction",
"Polarization",
"Resolving Power"
]
},



{
title:"11. Dual Nature of Radiation and Matter",

topics:[
"Photoelectric Effect",
"Einstein's Photoelectric Equation",
"de Broglie Hypothesis",
"Matter Waves",
"Wave-Particle Duality",
"Davisson-Germer Experiment"
]
},



{
title:"12. Atoms",

topics:[
"Thomson Model",
"Rutherford Model",
"Bohr Model",
"Hydrogen Spectrum",
"Energy Levels",
"Spectral Series",
"Excitation and Ionization"
]
},



{
title:"13. Nuclei",

topics:[
"Atomic Nucleus",
"Nuclear Radius",
"Mass Defect",
"Binding Energy",
"Radioactivity",
"Decay Law",
"Half-Life",
"Nuclear Fission",
"Nuclear Fusion"
]
},



{
title:"14. Semiconductor Electronics",

topics:[
"Conductors",
"Insulators",
"Semiconductors",
"Intrinsic Semiconductors",
"Extrinsic Semiconductors",
"p-type and n-type",
"PN Junction",
"Diode Characteristics",
"Rectifiers",
"Zener Diode"
]
}



]

}


];


return (

<div className="min-h-screen bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-700">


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
className="cursor-pointer hover:text-violet-600"
>
Home
</a>



<a
onClick={goToAbout}
className="cursor-pointer hover:text-violet-600"
>
About
</a>




<div className="relative">


<button
onClick={()=>setShowAwards(!showAwards)}
className="hover:text-violet-600"
>
Awards
</button>



{
showAwards &&

<div className="absolute top-10 left-0 bg-white shadow-lg rounded-lg p-3 w-52">


<button
onClick={()=>navigate("/Student_Award")}
className="block py-2 hover:text-violet-600"
>
Student Awards
</button>



<button
onClick={()=>navigate("/School_Award")}
className="block py-2 hover:text-violet-600"
>
School Awards
</button>


</div>

}


</div>






<a
onClick={goToOlympiads}
className="cursor-pointer hover:text-violet-600"
>
Olympiads
</a>




<a
onClick={goToScholarship}
className="cursor-pointer hover:text-violet-600"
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

className="border border-violet-600 text-violet-600 px-4 py-2 rounded-full"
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
className="border border-violet-600 text-violet-600 px-4 py-2 rounded-full"
>
Login
</button>




<button
onClick={goToSignup}
className="bg-violet-600 text-white px-4 py-2 rounded-full"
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








{/* PAGE CONTENT */}



<div className="py-12 px-4 md:px-8">


<div className="text-center text-white mb-10">


<h1 className="text-4xl md:text-5xl font-bold">
CLASS XII - PHYSICS
</h1>


<p className="mt-3 text-lg">
National Olympiad Physics Syllabus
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



<span className="text-violet-600">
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


export default Class12Physics;