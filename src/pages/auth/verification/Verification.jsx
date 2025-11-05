import React, { useState } from "react";
import './Verification.css'
export default function Verification() {
  const [code, setCode] = useState(["", "", "", ""]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleResend = () => {
    // Reset code
    setCode(["", "", "", ""]);
    // Add your resend logic here
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-4xl w-full h-[500px] bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/2 hidden md:block p-3 bg-sky-600 rounded-tr-4xl ">
          <img
            src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364215/login-img-4_xqcwit.webp"
            alt="Login Image"
            className="w-full h-full object-contain "
            style={{ filter: "drop-shadow(10px 10px 10px rgba(0,0,0,0.5))" }}
          />
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center overflow-auto">
          <div className="w-full max-w-sm mx-auto p-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Email Verification
              </h2>
              <p className="text-gray-600 mb-6">
                Enter the 4-digit verification code that was sent to your Email
                Id.
              </p>
            </div>

            <div className="flex justify-center gap-2 mb-6">
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength="1"
                  className="w-12 h-12 verification-input text-center text-xl font-semibold border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                />
              ))}
            </div>

            <button
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-4 rounded-lg mb-4"
              onClick={() => console.log("Verify code:", code.join(""))}
            >
              Verify Account
            </button>

            <div className="text-center">
              <button
                className="text-sky-600 hover:text-blue-700 text-sm font-medium"
                onClick={handleResend}
              >
                Didn't receive code? Resend
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
