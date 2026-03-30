import { useState, useRef } from "react";

const Register = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");

  // OTP state
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  // Password state
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const getStrength = () => {
    if (password.length > 10) return 100;
    if (password.length > 7) return 75;
    if (password.length > 4) return 50;
    if (password.length > 0) return 25;
    return 0;
  };

  const handleBack = () => {
  if (step === 6) {
    setStep(5);
  } else if (step === 5) {
    if (role === "student") setStep(3);
    else if (role === "professional") setStep(4);
  } else if (step === 4 || step === 3) {
    setStep(2);
  } else if (step === 2) {
    setStep(1);
  }
};

 const getStepLabel = () => {
  switch (step) {
    case 1: return "Step 1 of 5";
    case 2: return "Step 2 of 5";
    case 3:
    case 4: return "Step 3 of 5";
    case 5: return "Step 4 of 5";
    case 6: return "Step 5 of 5";
    default: return "";
  }
};

  const getProgress = () => {
  switch (step) {
    case 1: return "20%";
    case 2: return "40%";
    case 3:
    case 4: return "60%";
    case 5: return "80%";
    case 6: return "100%";
    default: return "0%";
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">

        {/* HEADER */}
        {step > 1 && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <button onClick={handleBack} className="text-lg">←</button>
              <span>{getStepLabel()}</span>
            </div>

            <div className="w-full h-1 bg-gray-200 rounded">
              <div
                className="h-1 bg-black rounded transition-all duration-300"
                style={{ width: getProgress() }}
              ></div>
            </div>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h2 className="text-2xl font-semibold mb-2">What’s your name?</h2>

            <input
              type="text"
              placeholder="Full Name"
              className="w-full mb-4 px-4 py-3 border rounded-lg"
            />

            <input
              type="text"
              placeholder="Department"
              className="w-full mb-6 px-4 py-3 border rounded-lg"
            />

            <button
              onClick={() => setStep(2)}
              className="w-full bg-black text-white py-3 rounded-lg"
            >
              Continue →
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h2 className="text-2xl font-semibold mb-2">Who are you?</h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div
                onClick={() => setRole("student")}
                className={`p-4 border rounded-xl cursor-pointer ${
                  role === "student" ? "border-blue-500 bg-blue-50" : ""
                }`}
              >
                🎓 Student
              </div>

              <div
                onClick={() => setRole("professional")}
                className={`p-4 border rounded-xl cursor-pointer ${
                  role === "professional" ? "border-blue-500 bg-blue-50" : ""
                }`}
              >
                💼 Professional
              </div>
            </div>

            <button
              onClick={() => setStep(role === "student" ? 3 : 4)}
              className="w-full bg-black text-white py-3 rounded-lg"
            >
              Continue →
            </button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <h2 className="text-2xl font-semibold mb-2">Student Details</h2>

            <input
              type="text"
              placeholder="University Name"
              className="w-full mb-4 px-4 py-3 border rounded-lg"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full mb-6 px-4 py-3 border rounded-lg"
            />

            <button
              onClick={() => setStep(5)}
              className="w-full bg-black text-white py-3 rounded-lg"
            >
              Continue →
            </button>
          </>
        )}

        {/* STEP 4 */}
{step === 4 && (
  <>
    <h2 className="text-2xl font-semibold mb-2">Professional Details</h2>

              {/* Work Email */}
              <input
                type="email"
                placeholder="Work Email"
                className="w-full mb-4 px-4 py-3 border rounded-lg"
              />

              {/* Department Dropdown */}
              <select
                className="w-full mb-6 px-4 py-3 border rounded-lg bg-white"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Department
                </option>
                <option value="transportation">
                  Transportation Engineering
                </option>
                <option value="structural">
                  Structural Engineering
                </option>
                <option value="civil">
                  Civil Engineering
                </option>
                <option value="environment">
                  Environmental Engineering
                </option>
              </select>

              {/* Continue Button */}
              <button
                onClick={() => setStep(5)}
                className="w-full bg-black text-white py-3 rounded-lg"
              >
                Continue →
              </button>
            </>
          )}

       {/* STEP 5 (ONLY OTP) */}
          {step === 5 && (
            <>
              <h2 className="text-2xl font-semibold mb-1">Verify your email</h2>
              <p className="text-gray-500 text-sm mb-6">
                Enter the 6-digit code sent to your email.
              </p>

              {/* OTP */}
              <div className="flex justify-between gap-2 mb-4">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digit}
                    ref={(el) => (inputsRef.current[index] = el)}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-12 h-12 text-center text-lg border rounded-xl focus:ring-2 focus:ring-black outline-none"
                  />
                ))}
              </div>

              {/*  RESEND TEXT (CENTERED) */}
              <p className="text-sm text-gray-400 text-center mb-4">
                Didn’t receive?{" "}
                <span className="text-blue-500 cursor-pointer hover:underline">
                  Resend code
                </span>
              </p>

              {/* VERIFY BUTTON */}
              <button
                onClick={() => setStep(6)}
                className="w-full bg-black text-white py-3 rounded-xl"
              >
                Verify →
              </button>
            </>
          )}

        {/* STEP 6 (PASSWORD) */}
        {step === 6 && (
          <>
            <h2 className="text-2xl font-semibold mb-1">
              Create a password
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Make it strong and memorable.
            </p>

            <div className="relative mb-3">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-black outline-none"
                placeholder="Enter password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                👁
              </button>
            </div>

            {/* Strength bar */}
            <div className="w-full h-1 bg-gray-200 rounded mb-6">
              <div
                className="h-1 bg-black rounded transition-all duration-300"
                style={{ width: `${getStrength()}%` }}
              ></div>
            </div>

            <button className="w-full bg-black text-white py-3 rounded-xl">
              Finish →
            </button>
          </>
        )}

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <a href="/" className="text-blue-500 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;