import { useState } from 'react'
import confetti from "canvas-confetti";
import './App.css'
import Timer from './Timer';
import OTPBox from './OTPBox'
import Modal from './Modal';

function App() {
  const [timerOff, setTimerOff] = useState(false)
  const [wrongCode, setWrongCode] = useState(false)
  const [modalOpen, setModalOpen] = useState(false);
  const [stats, setStats] = useState([]);

  const els = stats.map((t, i) => <li>Time for challenge {i}: {t}</li>)
  const true_val = "353423"

  const handleCelebrate = () => {
    confetti({
      particleCount: 500,
      spread: 160,
      origin: { y: 0.6 },
    })
  };

  function verifyFun(val){
    setTimerOff(true);
    setModalOpen(true)
    if (val == true_val){
      handleCelebrate();
    }
    else {
      
    }
  }
  return (
    <div style={
      {
        backgroundImage: 'url(\'../public/6039257.jpg\')'
      }
    }>
    <div className="flex items-center justify-center h-screen flex-col z-10 opacity-95">
      <Timer timerOff={timerOff} setTimerOff={setTimerOff}></Timer>
      <div className="p-6 bg-gray-400 bg-opacity-25 rounded-2xl shadow-lg">
        <OTPBox autoVerify={(val) => verifyFun(val)} disabled={timerOff} isWrong={timerOff && wrongCode} setStats={(tms) => setStats(tms)} correctOtp={true_val} timerControl={(val) => {verifyFun(val)}}></OTPBox>
      </div>

      <Modal isOpen={modalOpen} onClose={() => {setModalOpen(false)}} title={"Stats"}>
        {els}
      </Modal>
    </div>
    </div>
  )
}

export default App
