import React, { useEffect, useState } from "react";

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

export default function App() {
  const [length, setLength] = useState(12);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [strengthText, setStrengthText] = useState("-");
  const [showToast, setShowToast] = useState(false);

  function generatePassword() {
    let pool = "";
    if (includeUpper) pool += uppercaseChars;
    if (includeLower) pool += lowercaseChars;
    if (includeNumbers) pool += numberChars;
    if (includeSymbols) pool += symbolChars;

    if (!pool) {
      pool = lowercaseChars;
      setIncludeLower(true);
    }

    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += pool[Math.floor(Math.random() * pool.length)];
    }
    return pass;
  }

  function calculateStrength(pass) {
    let s = 0;

    s += Math.min(50, (pass.length / 30) * 50);

    let v = 0;
    if (/[A-Z]/.test(pass)) v += 12.5;
    if (/[a-z]/.test(pass)) v += 12.5;
    if (/[0-9]/.test(pass)) v += 12.5;
    if (/[^A-Za-z0-9]/.test(pass)) v += 12.5;

    s += v;

    return Math.min(100, s);
  }

  function updateStrength(pass) {
    const s = calculateStrength(pass);
    setStrength(s);

    if (s < 40) setStrengthText("Weak");
    else if (s < 70) setStrengthText("Medium");
    else if (s < 90) setStrengthText("Strong");
    else setStrengthText("Very Strong");
  }

  function refreshPassword() {
    const newPass = generatePassword();
    setPassword(newPass);
    updateStrength(newPass);
  }

  function copyPassword() {
    navigator.clipboard.writeText(password);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  }

  useEffect(() => {
    refreshPassword();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <h1 className="text-2xl font-bold flex items-center">
            <i className="fas fa-lock mr-3"></i> Password Generator
          </h1>
          <p className="text-blue-100 mt-2">
            Create strong, secure passwords instantly
          </p>
        </div>

        <div className="p-6">
          {/* Password display */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-gray-700 font-medium">Generated Password</label>
              <button
                onClick={copyPassword}
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                <i className="fas fa-copy mr-1"></i> Copy
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                readOnly
                value={password}
                className="w-full p-3 pr-10 border border-gray-300 rounded-lg bg-gray-50 font-mono text-lg"
              />
              <button
                onClick={refreshPassword}
                className="absolute right-3 top-3 text-blue-600 hover:text-blue-800"
              >
                <i className="fas fa-sync-alt"></i>
              </button>
            </div>

            {/* Strength Meter */}
            <div className="mt-2">
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>Password Strength:</span>
                <span>{strengthText}</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  style={{ width: `${strength}%` }}
                  className={`h-full transition-all duration-500 ${
                    strength < 40
                      ? "bg-red-500"
                      : strength < 70
                      ? "bg-yellow-500"
                      : strength < 90
                      ? "bg-blue-500"
                      : "bg-green-500"
                  }`}
                ></div>
              </div>
            </div>
          </div>

          {/* Length Slider */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-gray-700 font-medium">Password Length</label>
              <span className="text-blue-600 font-bold">{length}</span>
            </div>

            <input
              type="range"
              min="6"
              max="30"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Character Options */}
          <div className="mb-6">
            <p className="text-gray-700 font-medium mb-3">Include:</p>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={includeUpper}
                  onChange={() => setIncludeUpper(!includeUpper)}
                  className="mr-2 h-5 w-5 text-blue-600 rounded"
                />
                Uppercase (A-Z)
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={includeLower}
                  onChange={() => setIncludeLower(!includeLower)}
                  className="mr-2 h-5 w-5 text-blue-600 rounded"
                />
                Lowercase (a-z)
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={() => setIncludeNumbers(!includeNumbers)}
                  className="mr-2 h-5 w-5 text-blue-600 rounded"
                />
                Numbers (0-9)
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={() => setIncludeSymbols(!includeSymbols)}
                  className="mr-2 h-5 w-5 text-blue-600 rounded"
                />
                Symbols (!@#$)
              </label>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={refreshPassword}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md flex items-center justify-center"
          >
            <i className="fas fa-key mr-2"></i> Generate Password
          </button>
        </div>

        <div className="bg-gray-50 p-4 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>Generated passwords are not stored. Use responsibly.</p>
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white p-3 rounded-lg shadow-lg transition-all">
          <i className="fas fa-check-circle mr-2"></i> Password copied!
        </div>
      )}
    </div>
  );
}
