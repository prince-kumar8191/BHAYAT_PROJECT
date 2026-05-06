import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import image from "../image/Bhayat.png";
import { toPng } from "html-to-image";


function MembershipID() {
    const [profile, setProfile] = useState({});
    const cardRef = useRef();

    useEffect(() => {
    const membershipId = localStorage.getItem("membershipId");
    
    if (!membershipId) {
        console.error("No membershipId found in localStorage");
        return;
    }

    axios
        .get(`${import.meta.env.VITE_API_URL}/api/membership/${membershipId}`)
        .then((res) => {
            console.log("API Response:", res.data); // 👈 check this
            setProfile(res.data);
        })
        .catch((err) => {
            console.error("API Error:", err);
        });

}, []);

const waitForImages = async (element) => {
    const images = element.querySelectorAll("img");

    await Promise.all(
        Array.from(images).map(
            (img) =>
                new Promise((resolve) => {
                    if (img.complete && img.naturalWidth !== 0) {
                        resolve();
                    } else {
                        img.onload = resolve;
                        img.onerror = () => {
                            img.src = "/default-user.png";
                            resolve();
                        };
                    }
                })
        )
    );
};

const toBase64 = async (url) => {
    const response = await fetch(url);
    const blob = await response.blob();

    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(blob);
    });
};
const downloadID = async () => {
    try {
        if (!cardRef.current) return;

        const element = cardRef.current;

        // ⭐ wait for images
        await waitForImages(element);

        // ⭐ convert all images to base64 (CORS fix)
        const images = element.querySelectorAll("img");

        for (let img of images) {
            try {
                if (!img.src.startsWith("data:")) {
                    const base64 = await toBase64(img.src);
                    img.src = base64;
                }
            } catch {
                img.src = "/default-user.png";
            }
        }

        const dataUrl = await toPng(element, {
            cacheBust: true,
            pixelRatio: 3,
        });

        const pdf = new jsPDF("p", "mm", "a4");

        const img = new Image();
        img.src = dataUrl;

        img.onload = () => {
            const width = 190;
            const height = (img.height * width) / img.width;

            pdf.addImage(dataUrl, "PNG", 10, 10, width, height);
            pdf.save("Membership_ID.pdf");
        };

    } catch (error) {
        console.error("FINAL ERROR:", error);
    }
};
    const joinDate = profile.joinDate ? new Date(profile.joinDate) : new Date();
    const expiryDate = new Date(joinDate);
    expiryDate.setFullYear(joinDate.getFullYear() + 1);

    return (
        <div className="flex flex-col items-center mt-10">

            <div
                ref={cardRef}
                className="flex gap-6 p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-2xl"
            >

                {/* FRONT CARD */}
                <div className="w-64 bg-white rounded-2xl shadow-lg p-5 text-center relative overflow-hidden">

                    {/* Logo */}
                    <img
                        src={image}
                        alt="Bhayat Logo"
                        className="w-16 h-16 absolute top-2 left-2 object-contain"
                    />

                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-200 rounded-full opacity-30"></div>

                    <h2 className="text-2xl font-extrabold text-blue-700 mb-2 mt-10 ml-6">
                        BHAYAT NGO
                    </h2>

                    {/* Profile Photo */}
                    <img
                        src={profile.photo || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                        alt="profile"
                        className="w-28 h-28 rounded-full mx-auto mt-6 border-4 border-blue-300 object-cover"
                    />

                    <h3 className="text-lg font-semibold mt-4">
                        {profile.name || "Name"}
                    </h3>

                    <p className="text-gray-500 mb-4">
                        {profile.designation || "Member"}
                    </p>

                    {/* Details */}
                    <div className="text-left text-sm space-y-1 mt-2">
                        <p><b>Bhayat ID :</b> {profile.bhayatId || "N/A"}</p> {/* NEW FIELD */}
                        <p><b>Member ID :</b> {profile.membershipId || "N/A"}</p>
                        <p><b>Mobile:</b> {profile.phone || "N/A"}</p>
                        <p><b>Email:</b> {profile.email || "N/A"}</p>
                        <p><b>Blood Group:</b> {profile.blood_group || "N/A"}</p>
                    </div>

                </div>

                {/* BACK CARD */}
                <div className="w-64 bg-white rounded-2xl shadow-lg p-5 relative overflow-hidden">

                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-300 rounded-full opacity-30"></div>

                    <h2 className="text-xl font-bold text-blue-700 text-center">
                        Membership Details
                    </h2>

                    <div className="mt-6 text-sm space-y-2">
                        <p><b>Joining Date:</b> {joinDate.toLocaleDateString()}</p>
                        <p><b>Validity:</b> {expiryDate.toLocaleDateString()}</p>
                    </div>

                    <div className="mt-14 text-center">
                        <p className="italic text-gray-500">Authorized Sign</p>
                    </div>

                    <div className="mt-14 text-center">
                        <p className="italic text-gray-500">Contact Us</p>
                        <p>9711301699 , 9250697640</p>
                        <p>support@bhayat.org</p>
                    </div>

                    <div className="mt-10 text-xs text-gray-600">
                        <p>• This card is property of Bhayat Foundation</p>
                        <p>
                            • If found please return to organisation
                            D-322/8 Phase IV Aya Nagar Ext New Delhi 110057
                        </p>
                        <p>• Card must be carried during duty</p>
                    </div>

                </div>

            </div>

            <button
                onClick={downloadID}
                className="mt-8 bg-blue-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-700 transition"
            >
                Download ID Card
            </button>

        </div>
    );
}

export default MembershipID;