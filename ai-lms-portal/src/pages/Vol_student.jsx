import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUserClock,
  FaPhone,
  FaEnvelope,
  FaSearch,
  FaUserGraduate,
} from "react-icons/fa";

export default function VolunteerPendingStudents() {

  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");

  const referralCode = localStorage.getItem("referralCode");

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {

    const filtered = students.filter((student) => {

      const searchText = search.toLowerCase();

      return (
        student.name?.toLowerCase().includes(searchText) ||
        student.email?.toLowerCase().includes(searchText) ||
        student.StudentId?.toLowerCase().includes(searchText)
      );

    });

    setFilteredStudents(filtered);

  }, [search, students]);

  const fetchStudents = async () => {

    try {

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/volunteer-pending-students/${referralCode}`
      );

      setStudents(res.data.students);
      setFilteredStudents(res.data.students);
      setTotal(res.data.total_students);

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-pink-100 p-4 md:p-8">

      {/* HEADER */}
      <div className="bg-white rounded-3xl shadow-xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-5">

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-orange-600">
            Pending Students
          </h1>

          <p className="text-gray-600 mt-2">
            Students who signed up but have not completed registration/payment.
          </p>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-5 rounded-2xl shadow-lg text-center">

          <div className="flex items-center justify-center gap-3">
            <FaUserClock size={28} />
            <h2 className="text-2xl font-bold">
              {total}
            </h2>
          </div>

          <p className="mt-1 text-sm">
            Pending Students
          </p>

        </div>

      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-2xl shadow-lg p-4 mb-8">

        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">

          <FaSearch className="text-gray-500 mr-3" />

          <input
            type="text"
            placeholder="Search by Name, Email or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none w-full text-gray-700"
          />

        </div>

      </div>

      {/* STUDENTS */}
      {
        filteredStudents.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

            <h2 className="text-2xl font-bold text-gray-700">
              No Pending Students
            </h2>

            <p className="text-gray-500 mt-3">
              All referred students have completed registration.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredStudents.map((student) => (

              <div
                key={student._id}
                className="bg-white rounded-3xl shadow-xl p-6 hover:scale-105 transition duration-300 border border-gray-100"
              >

                {/* TOP */}
                <div className="flex items-center gap-4 mb-5">

                  <div className="bg-orange-100 text-orange-600 p-4 rounded-2xl">
                    <FaUserGraduate size={28} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {student.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                      {student.StudentId}
                    </p>
                  </div>

                </div>

                {/* DETAILS */}
                <div className="space-y-4 text-gray-700">

                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-purple-600" />
                    <span className="break-all">
                      {student.email}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaPhone className="text-green-600" />
                    <span>
                      {student.phone || student.student_phone || "N/A"}
                    </span>
                  </div>

                </div>

                {/* STATUS */}
                <div className="mt-6 flex justify-between items-center">

                  <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                    Signup Completed
                  </span>

                  <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                    Registration Pending
                  </span>

                </div>

              </div>

            ))}

          </div>

        )
      }

    </div>

  );
}