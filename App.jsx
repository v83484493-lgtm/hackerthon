import React from 'react'
import bg from './assets/bg.jpg'
import Container from './Container.jsx'
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [complaint, setComplaint] = useState("");
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fake verification function
  const handleVerify = () => {
    if (phone.length === 10) {
      alert("OTP Sent Successfully!");
      setVerified(true);
    } else {
      alert("Enter valid 10 digit phone number");
    }
  };

  const handleSubmit = () => {
    if (!name || !phone || !complaint) {
      alert("Please fill all fields");
      return;
    }

    if (!verified) {
      alert("Please verify phone number first");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert("Complaint Submitted Successfully!");

      // Reset form
      setName("");
      setPhone("");
      setComplaint("");
      setVerified(false);
    }, 2000);
  };

  return (
    <div>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-6 rounded-2xl shadow-lg w-[90%] md:w-[40%]">
        
        <h1 className="text-2xl font-bold text-center mb-4">
          Citizen Grievance System
        </h1>

        {/* Name */}
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full p-2 border rounded mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Phone + Verify */}
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            placeholder="Phone number"
            className="flex-1 p-2 border rounded"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button
            onClick={handleVerify}
            className={`px-3 rounded text-white ${
              verified ? "bg-green-500" : "bg-blue-500"
            }`}
          >
            {verified ? "Verified" : "Verify"}
          </button>
        </div>

        {/* Complaint */}
        <textarea
          placeholder="Write your complaint..."
          rows="4"
          className="w-full p-2 border rounded mb-3"
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
        ></textarea>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-2 rounded flex justify-center items-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            "Submit Complaint"
          )}
        </button>
      </div>
    </div>
    </div>
  );
}

export default App;

