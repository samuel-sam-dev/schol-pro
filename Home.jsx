import { useState } from "react";

function Home() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(name);
  };

  return (
    
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg text-center ms-60">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 text-lg font-medium mb-2 text-left">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full p-3 text-base border border-gray-40 rounded-md bg-gray-50 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-black text-lg font-semibold rounded-md hover:bg-blue-700 transition duration-300"
          >
            Show Greeting
          </button>
        </form>

        {submittedName && (
          <div className="mt-6 text-xl font-semibold text-gray-800">
            wellcome , <span className="text-blue-600">{submittedName}</span>!
          </div>
        )}
      </div>
  
  );
}

export default Home;
