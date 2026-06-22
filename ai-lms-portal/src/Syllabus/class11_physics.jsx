import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


function Class11Physics() {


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
subject:"Physics",

color:"from-violet-500 to-indigo-600",
lightBg:"from-violet-50 to-indigo-50",
border:"border-violet-200",
text:"text-violet-700",


content:[


{
title:"1. Physical World & Units and Measurements",

topics:[
"Nature of Physics",
"Fundamental Forces",
"SI Units",
"Dimensions and Dimensional Analysis",
"Significant Figures",
"Error Analysis",
"Accuracy and Precision",
"Measurement Techniques"
]

},



{
title:"2. Kinematics",

topics:[
"Motion in One Dimension",
"Distance and Displacement",
"Velocity and Acceleration",
"Graphs of Motion",
"Relative Motion",
"Projectile Motion",
"Motion in Two Dimensions",
"Uniform Circular Motion",
"Vector Algebra"
]

},



{
title:"3. Laws of Motion",

topics:[
"Newton's Laws of Motion",
"Free Body Diagrams",
"Inertia and Momentum",
"Impulse",
"Friction",
"Circular Motion",
"Banking of Roads",
"Connected Bodies and Pulley Systems"
]

},



{
title:"4. Work, Energy and Power",

topics:[
"Work Done by Constant and Variable Forces",
"Kinetic Energy",
"Potential Energy",
"Work-Energy Theorem",
"Conservation of Energy",
"Power",
"Conservative and Non-Conservative Forces",
"Elastic and Inelastic Collisions"
]

},



{
title:"5. System of Particles and Rotational Motion",

topics:[
"Centre of Mass",
"Momentum Conservation",
"Torque",
"Angular Momentum",
"Rotational Kinematics",
"Rotational Dynamics",
"Moment of Inertia",
"Radius of Gyration",
"Rolling Motion"
]

},



{
title:"6. Gravitation",

topics:[
"Newton's Law of Gravitation",
"Kepler's Laws",
"Gravitational Field",
"Gravitational Potential",
"Escape Velocity",
"Orbital Velocity",
"Satellite Motion"
]

},



{
title:"7. Mechanical Properties of Solids",

topics:[
"Stress and Strain",
"Hooke's Law",
"Young's Modulus",
"Bulk Modulus",
"Shear Modulus",
"Elastic Energy"
]

},



{
title:"8. Mechanical Properties of Fluids",

topics:[
"Pressure",
"Pascal's Law",
"Buoyancy",
"Archimedes Principle",
"Surface Tension",
"Viscosity",
"Streamline Flow",
"Bernoulli's Theorem"
]

},



{
title:"9. Thermal Properties of Matter",

topics:[
"Temperature Scales",
"Thermal Expansion",
"Specific Heat Capacity",
"Calorimetry",
"Latent Heat",
"Heat Transfer",
"Newton's Law of Cooling"
]

},



{
title:"10. Thermodynamics",

topics:[
"Thermal Equilibrium",
"Zeroth Law of Thermodynamics",
"Internal Energy",
"First Law of Thermodynamics",
"Second Law of Thermodynamics",
"Isothermal Process",
"Adiabatic Process",
"Heat Engines",
"Carnot Engine"
]

},



{
title:"11. Kinetic Theory of Gases",

topics:[
"Ideal Gas Equation",
"Gas Laws",
"Kinetic Theory Assumptions",
"Pressure of Gas",
"RMS Velocity",
"Degrees of Freedom",
"Equipartition of Energy",
"Mean Free Path"
]

},



{
title:"12. Oscillations",

topics:[
"Periodic Motion",
"Simple Harmonic Motion (SHM)",
"Spring-Mass System",
"Simple Pendulum",
"Energy in SHM",
"Damped Oscillations",
"Forced Oscillations",
"Resonance"
]

},



{
title:"13. Waves",

topics:[
"Wave Motion",
"Transverse and Longitudinal Waves",
"Wave Equation",
"Superposition Principle",
"Standing Waves",
"Organ Pipes",
"Beats",
"Doppler Effect",
"Sound Waves"
]

}


]

}

];
return (

<div className="min-h-screen bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600">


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





{/* CONTENT */}


<div className="py-12 px-4 md:px-8">


<div className="text-center text-white mb-10">


<h1 className="text-4xl md:text-5xl font-bold">
CLASS XI - PHYSICS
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


export default Class11Physics;