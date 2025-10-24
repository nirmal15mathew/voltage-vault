import { useEffect, useState } from "react"

export default function Timer({timerOff, setTimerOff}) {

    const [seconds, setSeconds] = useState(120);

    useEffect(() => {
        const interv = setInterval(() => {
                setSeconds(sec => {
                    if (sec > 0 && !timerOff) {
                        return sec - 1;
                    }
                    else {
                        setTimerOff(true)
                    }
                    return 0;
                })
        }, 1000)

        return () => clearInterval(interv);
    }, [timerOff])

    return <div className="text-gray-200 text-[15rem] p-4">
        {String(Math.floor(seconds / 60)).padStart(2, '0')} : {String((seconds % 60)).padStart(2, '0')}
    </div>
}