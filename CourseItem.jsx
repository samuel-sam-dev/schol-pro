import React, { useState } from "react";

function CourseItem() {
  const [courses, setCourses] = useState({
    "Machine Learning": [
      "Introduction of ML",
      "Difference between Machine Learning and Deep Learning",
    ],
    "React.js": ["Introduction of React.js", "How components work"],
    Python: ["Introduction of Python", "Using if conditions and operators"],
    DevOps: ["Introduction of DevOps", "Collaboration in projects with teams"],
  });

  const [newSubject, setNewSubject] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("Machine Learning");

  const handleAddSubject = () => {
    if (!newSubject.trim()) return;

    setCourses((prev) => ({
      ...prev,
      [selectedCourse]: [...prev[selectedCourse], newSubject],
    }));

    setNewSubject("");
  };

  return (
    <div className=" ms-60 mt-18 flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-blue-100">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-2xl p-10">
        <h3 className="text-3xl font-bold text-blue-700 text-center mb-8">
          📘 Our Course Options in the Trade of SOD
        </h3>

        {/* Add new subject section */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-center">
        
        </div>

        {/* Display courses */}
        <div className="grid gap-8 md:grid-cols-2">
          {Object.entries(courses).map(([course, subjects], index) => (
            <div
              key={index}
              className="border-l-4 pl-4 shadow-md rounded-lg p-4 bg-gray-50 hover:shadow-lg transition"
              style={{
                borderColor:
                  index === 0
                    ? "#3b82f6" // blue
                    : index === 1
                    ? "#22c55e" // green
                    : index === 2
                    ? "#eab308" // yellow
                    : "#ef4444", // red
              }}
            >
              <h4 className="text-xl font-semibold text-gray-800 mb-3">
                {course}
              </h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {subjects.map((sub, idx) => (
                  <li key={idx}>{sub}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CourseItem;
