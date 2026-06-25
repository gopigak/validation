import { useState } from "react";

const Login = () => {
  const [name, setName] = useState("");
  const [passw, setPassw] = useState("");
  const [cpassw, setCpassw] = useState("");
  const [message, setMessage] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = {};

    // Name Validation
    if (name.trim().length <= 3) {
      errors.name = "Name must be greater than 3 characters";
    }

    // Password Validation
    if (passw.length < 6) {
      errors.passw = "Password must contain at least 6 characters";
    }

    // Confirm Password Validation
    if (passw !== cpassw) {
      errors.cpassw = "Passwords do not match";
    }

    // If errors exist
    if (Object.keys(errors).length > 0) {
      setMessage(errors);
      return;
    }

    alert("Form Submitted Successfully!");

    // Reset Form
    setName("");
    setPassw("");
    setCpassw("");
    setMessage({});
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-2xl w-96"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login Form
        </h2>

        {/* Name */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Enter Your Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {message.name && (
            <p className="text-red-500 text-sm mt-1">{message.name}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <input
            type="password"
            placeholder="Enter Your Password"
            value={passw}
            onChange={(e) => setPassw(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {message.passw && (
            <p className="text-red-500 text-sm mt-1">{message.passw}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <input
            type="password"
            placeholder="Confirm Password"
            value={cpassw}
            onChange={(e) => setCpassw(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {message.cpassw && (
            <p className="text-red-500 text-sm mt-1">{message.cpassw}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Login;