import { useState, useRef, useEffect } from "react";

export default function OTPBox({
  length = 6,
  autoVerify,
  disabled = false,
  isWrong = false,
  correctOtp = "",
  setStats,
  timerControl
}) {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const [times, setTimes] = useState(Array(length).fill(null));
  const [correctIndices, setCorrectIndices] = useState(Array(length).fill(false));
  const [correctCount, setCorrectCount] = useState(0);
  const inputs = useRef([]);
  const startTime = useRef(null);

  useEffect(() => {
    startTime.current = performance.now();
  }, []);

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value) {
      const elapsed = performance.now() - startTime.current;
      const newTimes = [...times];
      newTimes[index] = elapsed / 1000;
      setTimes(newTimes);
    }

    if (value && index < length - 1) inputs.current[index + 1].focus();

    if (newOtp.every((v) => v !== "")) {
      verifyOtp(newOtp);
      if (newOtp.length == 6) {
        setStats(times);
        autoVerify(newOtp)
      }
    }
  };

  const verifyOtp = (enteredOtpArr) => {
    const enteredOtp = enteredOtpArr.join("");
    const newCorrectIndices = enteredOtpArr.map(
      (digit, i) => correctOtp[i] === digit
    );
    setCorrectIndices(newCorrectIndices);
    const correctDigits = newCorrectIndices.filter(Boolean).length;
    setCorrectCount(correctDigits);

    console.log("Time taken for each digit (ms):", times);
    console.log("Digits correct:", correctDigits);
    autoVerify(enteredOtp);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputs.current[index - 1].focus();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        {otp.map((value, i) => {
          let baseClass =
            "w-20 h-22 text-center text-5xl border-4 rounded-xl focus:outline-none focus:border-blue-500 p-4 placeholder:text-gray-500 ";
          let colorClass = "text-white border-gray-300 ";

          if (isWrong) colorClass = "disabled:bg-red-400 disabled:border-red-600 ";
          if (disabled && correctIndices[i])
            colorClass = "text-green-400 border-green-400 ";

          return (
            <input
              key={i}
              type="text"
              maxLength="1"
              value={value}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              ref={(el) => (inputs.current[i] = el)}
              placeholder="0"
              disabled={disabled}
              className={baseClass + colorClass}
            />
          );
        })}
      </div>

      {disabled && (
        <div className="text-xl text-green-400 font-semibold">
          {correctCount} / {length} digits correct
        </div>
      )}
    </div>
  );
}

// Example usage:
// <OTPBox
//   correctOtp="123456"
//   autoVerify={(otp) => console.log("Entered OTP:", otp)}
//   disabled={true}
// />
