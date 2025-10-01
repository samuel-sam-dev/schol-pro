import React, { useState } from "react";
import Acc from "../componentcourse/acc";
import Buc from "../componentcourse/buc";
import Sod from "../componentcourse/sod";

function Courses() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");

  const handleAddSubject = () => {
    if (!newSubject.trim()) return;
    setSubjects([...subjects, newSubject.trim()]);
    setNewSubject("");
  };

  return (
    <>
      <div className="ms-70 shadow-2xl p-6 pe-35 pb-6 rounded-xl bg-white">
        <h3 className="text-2xl text-blue-800 font-bold mb-4">
          <u>Our options we have in school:</u>
        </h3>

        {/* Main fixed list */}
        <ol
          type="I"
          start="1"
          className="font-medium text-center space-y-2 text-gray-800"
        >
          <li>Machine learning</li>
          <li>Blockchain</li>
          <li>Quality Assurance</li>
          <li>React.js</li>
          <li>Python</li>
          <li>Dart</li>
          <li>DevOps</li>
          <li>NoSQL</li>
        </ol>

        {/* Input + Button for new subjects */}
        <div className="mt-6 flex gap-3 justify-center">
          <input
            type="text"
            placeholder="Type new subject..."
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            className="border rounded-lg px-4 py-2 flex-1 shadow-md focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAddSubject}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-lg transition"
          >
            Add
          </button>
        </div>

        {/* Display added subjects */}
        {subjects.length > 0 && (
          <div className="mt-6">
            <h4 className="text-lg font-semibold text-gray-700 text-center mb-2">
              ➕ Added Subjects:
            </h4>
            <ul className="list-disc list-inside text-gray-800 text-center space-y-1">
              {subjects.map((subject, index) => (
                <li key={index}>{subject}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default Courses;
