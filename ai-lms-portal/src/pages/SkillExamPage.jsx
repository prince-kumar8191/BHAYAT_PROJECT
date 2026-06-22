



import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";
import * as faceapi from "@vladmandic/face-api";
import axios from "axios";
import { useEffect, useRef, useState } from "react";

export default function SkilExamPage() {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);


    const [warnings, setWarnings] = useState(0);
    const [screenshotCount, setScreenshotCount] = useState(0);
    const [time, setTime] = useState(1800);
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [popup, setPopup] = useState(null);
    const [objectModel, setObjectModel] = useState(null);
    const lastWarningTime = useRef(0);
    const movementStart = useRef(null);

    const maxWarnings = 5;



    const fetchQuestions = async () => {
        try {
            const examCode = localStorage.getItem("examCode");

            console.log("ExamCode 👉", examCode);

            if (!examCode) {
                alert("Exam Code not found");
                return;
            }

            const res = await fetch(`${import.meta.env.VITE_API_URL}/get-questions/${examCode}`);
            const data = await res.json();

            console.log("API Data 👉", data);

            if (!data || data.length === 0) {
                alert("No questions found for this examCode");
                return;
            }



            setQuestions(data);

        } catch (err) {
            console.log("Error 👉", err);
        }
    };

    const examCode = localStorage.getItem("examCode");
    console.log("ExamCode 👉", examCode);


    useEffect(() => {

        let faceInterval;
        let objectInterval;

        const init = async () => {

            // 🔥 1. CAMERA START + WAIT
            await startCamera();

            // 🔥 2. FACE MODEL LOAD
            await loadFaceModel();

            // 🔥 3. OBJECT MODEL LOAD
            const model = await cocoSsd.load();
            setObjectModel(model);

            // 🔥 4. DETECTION START
            faceInterval = setInterval(detectFace, 3000);
            objectInterval = setInterval(detectObjects, 5000);
        };

        // 🔥 INIT CALL
        init();

        // 🔥 OTHER FEATURES (parallel chal sakte hain)
        detectTabSwitch();
        startTimer();
        startFullscreen();
        disableScreenshot();
        disableRightClick();
        disableCopyPaste();
        disableReload();
        disableBack();
        disableDevTools();
        disablePrint();
        fetchQuestions();

        // 🔥 CLEANUP
        return () => {
            if (faceInterval) clearInterval(faceInterval);
            if (objectInterval) clearInterval(objectInterval);
        };

    }, []);
    //------------Objects-----------
    const detectObjects = async () => {

        if (!objectModel || !videoRef.current) return;

        const predictions = await objectModel.detect(videoRef.current);

        predictions.forEach((p) => {
            if (p.class === "cell phone") {
                giveWarning("Mobile phone detected 📱🚨");
            }
        });
    };

    // ================= WARNINGS =================

    const giveWarning = (msg) => {

        const now = new Date().getTime();
        if (now - lastWarningTime.current < 3000) return;

        lastWarningTime.current = now;

        setPopup(msg);

        fetch(`${import.meta.env.VITE_API_URL}/log-warning`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                student: "studentId",
                message: msg
            })
        });

        setWarnings(prev => {
            const newCount = prev + 1;

            if (newCount >= maxWarnings) {
                setPopup("Exam auto submitted 🚨");
                submitExam();
            }

            return newCount;
        });

        setTimeout(() => setPopup(null), 3000);
    };
    // ================= CAMERA =================

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            });

            videoRef.current.srcObject = stream;

            // 🔥 WAIT FOR VIDEO READY
            await new Promise((resolve) => {
                videoRef.current.onloadedmetadata = () => {
                    videoRef.current.play();
                    resolve();
                };
            });

            console.log("✅ Camera ready");

        } catch (err) {
            console.error("Camera error 👉", err);
        }
    };

    // ================= SCREENSHOT =================

    const captureScreenshot = (msg = "") => {

        const canvas = canvasRef.current;
        const video = videoRef.current;

        if (!video) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);

        const image = canvas.toDataURL("image/png");

        // 🔥 COUNT INCREASE
        setScreenshotCount(prev => {
            const newCount = prev + 1;

            // 🔥 10 screenshot = auto submit
            if (newCount >= 10) {
                giveWarning("Too many violations 🚨 Auto Submit");
                submitExam();
            }

            return newCount;
        });

        // 🔥 SHOW POPUP
        setPopup(msg || "Screenshot captured 📸");

        fetch(`${import.meta.env.VITE_API_URL}/upload-screenshot`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                image,
                student: "studentId",
                reason: msg
            })
        });

    };
    // ================= SCREENSHOT BLOCK =================

    const disableScreenshot = () => {

        // PRINT SCREEN KEY BLOCK
        document.addEventListener("keyup", (e) => {

            if (e.key === "PrintScreen") {

                giveWarning("Screenshot attempt detected");

                navigator.clipboard.writeText("");

            }

        });

        // SCREEN CAPTURE BLOCK
        navigator.mediaDevices.getDisplayMedia = () => {
            giveWarning("Screen recording attempt detected");
            return Promise.reject("Screen capture blocked");
        };

    };


    // ================= FACE DETECTION =================

    const loadFaceModel = async () => {
        try {
            console.log("🔄 Loading models...");

            const MODEL_URL = "/models"; // 🔥 IMPORTANT (NO BASE_URL)

            await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
            console.log("✅ Tiny model loaded");

            await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
            console.log("✅ Expression model loaded");

        } catch (err) {
            console.error("❌ MODEL LOAD ERROR 👉", err);
        }
    };

    const detectFace = async () => {

        if (!videoRef.current || videoRef.current.readyState !== 4) {
            console.log("Video not ready");
            return;
        }

        try {

            const detections = await faceapi
                .detectAllFaces(
                    videoRef.current,
                    new faceapi.TinyFaceDetectorOptions({
                        inputSize: 320,
                        scoreThreshold: 0.5
                    })
                )
                .withFaceExpressions();

            console.log("Detections 👉", detections);

            // ❌ FACE NOT FOUND
            if (!detections || detections.length === 0) {
                giveWarning("Face not visible 🚨");
                captureScreenshot("Face not visible");
                return;
            }

            // ❌ MULTIPLE FACE
            if (detections.length > 1) {
                giveWarning("Multiple faces detected 🚨");
                captureScreenshot("Multiple faces");
            }

            const box = detections[0].detection.box;
            const centerX = box.x + box.width / 2;
            const videoWidth = videoRef.current.videoWidth;

            const lookingAway =
                centerX < videoWidth * 0.3 ||
                centerX > videoWidth * 0.7;

            // ❌ LOOKING AWAY
            if (lookingAway) {

                if (!movementStart.current) {
                    movementStart.current = Date.now();
                }

                if (Date.now() - movementStart.current > 3000) {
                    giveWarning("Looking away 👀");
                    captureScreenshot("Looking away");
                    movementStart.current = null;
                }

            } else {
                movementStart.current = null;
            }

        } catch (err) {
            console.log("Face error 👉", err);
        }
    };
    // ================= TIMER =================

    const startTimer = () => {

        setInterval(() => {

            setTime(prev => {

                if (prev <= 1) {
                    alert("Time Up");
                    submitExam();
                    return 0;
                }

                return prev - 1;

            });

        }, 1000);

    };

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;


    // ================= COPY PASTE BLOCK =================

    const disableCopyPaste = () => {

        document.addEventListener("copy", (e) => e.preventDefault());
        document.addEventListener("cut", (e) => e.preventDefault());
        document.addEventListener("paste", (e) => e.preventDefault());

    };


    // ================= RIGHT CLICK BLOCK =================

    const disableRightClick = () => {

        document.addEventListener("contextmenu", (e) => {
            e.preventDefault();
        });

    };


    // ================= FULLSCREEN =================

    const startFullscreen = () => {

        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        }

    };


    // ================= RELOAD BLOCK =================

    const disableReload = () => {

        document.addEventListener("keydown", function (e) {

            // F5
            if (e.key === "F5") {
                e.preventDefault();
                giveWarning("Page reload attempt detected");
            }

            // CTRL + R
            if (e.ctrlKey && e.key === "r") {
                e.preventDefault();
                giveWarning("Page reload attempt detected");
            }

        });

    };



    // ================= BACK BUTTON BLOCK =================

    const disableBack = () => {

        window.history.pushState(null, "", window.location.href);

        window.onpopstate = function () {

            window.history.pushState(null, "", window.location.href);

            giveWarning("Back button not allowed during exam");

        };

    };


    // ================= DEVTOOLS BLOCK =================

    const disableDevTools = () => {

        document.addEventListener("keydown", function (e) {

            // F12
            if (e.key === "F12") {
                e.preventDefault();
                giveWarning("Developer tools not allowed");
            }

            // CTRL + SHIFT + I
            if (e.ctrlKey && e.shiftKey && e.key === "I") {
                e.preventDefault();
                giveWarning("Developer tools not allowed");
            }

            // CTRL + SHIFT + J
            if (e.ctrlKey && e.shiftKey && e.key === "J") {
                e.preventDefault();
                giveWarning("Developer tools not allowed");
            }

            // CTRL + U
            if (e.ctrlKey && e.key === "u") {
                e.preventDefault();
                giveWarning("View source not allowed");
            }

        });

    };


    // ================= TAB SWITCH =================
    const detectTabSwitch = () => {

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {
                giveWarning("Tab switch detected 🚨");
            }

        });

    };
    // ================= PRINT BLOCK =================

    const disablePrint = () => {

        document.addEventListener("keydown", function (e) {

            if (e.ctrlKey && e.key === "p") {
                e.preventDefault();
                giveWarning("Printing not allowed during exam");
            }

        });

    };
    // ================= SUBMIT EXAM =================

    const submitExam = async () => {

        const stream = videoRef.current?.srcObject;

        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }

        if (document.fullscreenElement) {
            document.exitFullscreen();
        }

        try {
            const studentId = localStorage.getItem("studentId");
            const examCode = localStorage.getItem("examCode");
            const name = localStorage.getItem("studentName")

            // ✅ correctAnswers banana
            const correctAnswers = {};

            questions.forEach((q, index) => {
                correctAnswers[index] = q.correctAnswer;
            });
            console.log("CORRECT ANSWERS 👉", correctAnswers);
            await axios.post(`${import.meta.env.VITE_API_URL}/submit-skill-exam`, {
                studentId,
                examCode,
                name,
                answers
            });
            window.location.href = "/Submit";

        } catch (err) {
            console.error("Submit Error:", err);
            alert("Exam submit failed!");
        }
    };




    // ================= MCQ =================

    const selectOption = (opt) => {

        setAnswers({
            ...answers,
            [current]: opt
        });

    };

    const q = questions[current] || {};


    return (

        <div className="flex h-screen bg-gray-100">

            {/* CAMERA PANEL */}

            <div className="w-1/4 bg-white p-4 shadow">

                <h2 className="font-bold mb-2">Camera</h2>

                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="rounded border"
                />

                <p className="mt-3 text-red-600">
                    Warnings: {warnings}/{maxWarnings}
                </p>

                <p className="text-blue-600 mt-2">
                    Screenshots: {screenshotCount}/20
                </p>

                <p className="font-bold mt-2">
                    ⏱ {minutes}:{seconds < 10 ? "0" : ""}{seconds}
                </p>

            </div>


            {/* QUESTION AREA */}

            <div className="w-3/4 p-8">

                <div className="bg-white p-6 rounded shadow">

                    <h2 className="text-lg font-bold mb-3">
                        Question {current + 1}
                    </h2>

                    <p className="mb-4">
                        {questions.length === 0 ? "Loading..." : q.question}
                    </p>

                    <div className="space-y-2">

                        {q.options?.map((opt, i) => {

                            const label = ["A", "B", "C", "D"][i];

                            return (
                                <label key={i} className="block border p-2 rounded">

                                    <input
                                        type="radio"
                                        name="option"
                                        checked={answers[current] === label}
                                        onChange={() => selectOption(label)}
                                        className="mr-2"
                                    />

                                    {label}. {opt}

                                </label>
                            );

                        })}

                    </div>


                    {/* NAVIGATION */}

                    <div className="flex justify-between mt-6">

                        <button
                            onClick={() => setCurrent(current - 1)}
                            disabled={current === 0}
                            className="bg-gray-500 text-white px-4 py-2 rounded"
                        >
                            Previous
                        </button>

                        <button
                            onClick={() => setCurrent(current + 1)}
                            disabled={current === questions.length - 1}
                            className="bg-indigo-600 text-white px-4 py-2 rounded"
                        >
                            Next
                        </button>

                    </div>


                    {/* SUBMIT BUTTON */}

                    <div className="flex justify-center mt-6">

                        <button
                            onClick={() => setShowSubmitPopup(true)}
                            className="bg-red-600 text-white px-6 py-3 rounded"
                        >
                            Submit Exam
                        </button>

                    </div>

                </div>


                {/* QUESTION PALETTE */}

                <div className="mt-6 grid grid-cols-10 gap-2">

                    {questions.map((_, i) => (

                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`p-2 rounded text-white
                ${answers[i] ? "bg-green-500" : "bg-gray-400"}`}
                        >
                            {i + 1}
                        </button>

                    ))}

                </div>

            </div>


            {/* SUBMIT POPUP */}


            {showSubmitPopup && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white p-6 rounded-xl shadow-xl w-[360px] text-center">

                        <h2 className="text-xl font-semibold text-gray-800 mb-2">
                            Confirm Submission
                        </h2>

                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Are you sure you want to submit the exam?
                            <br />
                            <span className="text-red-500 font-medium">
                                Changes cannot be made after submission.
                            </span>
                        </p>

                        <div className="flex justify-center gap-4">

                            <button
                                onClick={() => setShowSubmitPopup(false)}
                                className="px-5 py-2 rounded-lg bg-gray-400 hover:bg-gray-500 text-white transition"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={submitExam}
                                className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                            >
                                Submit
                            </button>

                        </div>

                    </div>

                </div>
            )}

            <div>
                <canvas ref={canvasRef} style={{ display: "none" }} />

                {popup && (
                    <div className="fixed top-5 right-5 bg-red-600 text-white px-5 py-3 rounded-lg shadow-lg z-50">
                        ⚠️ {popup}
                    </div>
                )}

            </div>

        </div>

    );

}

