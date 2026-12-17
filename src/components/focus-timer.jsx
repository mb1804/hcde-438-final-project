import { useState, useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';

export default function FocusTimer() {

    const [minutes, setMinutes] = useState(25);
    const [seconds, setSeconds] = useState(0);
    const [displayMessage, setDisplayMessage] = useState(false);
    const [startTimer, setStartTimer] = useState(false);
    
    const handleStartTimer = () => {
        setStartTimer(!startTimer);
    };

    const handleResetTimer = () => {
        setStartTimer(false);
        setMinutes(25);
        setSeconds(0);
        setDisplayMessage(false);
    };


    useEffect(() => {
        if (startTimer) {
        let interval = setInterval(() => {

            if (seconds === 0 ) {
                if (minutes !== 0) {
                    setSeconds(59);
                    setMinutes(minutes-1)
                } else {
                    let minutes = displayMessage ? 24 : 4;
                    let seconds = 59;

                    setSeconds(seconds);
                    setMinutes(minutes);
                    setDisplayMessage(!displayMessage);   
                }
            } else {
                setSeconds(seconds - 1);
            }
        }, 1000); 
        return () => clearInterval(interval);
        }
    }, [seconds, startTimer]);

    const timerMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const timerSeconds = seconds < 10 ? `0${seconds}` : seconds;



return (
     <div className='focus-timer'>
        <div id="timer-message">
        {displayMessage && <div>Take a reak</div>}
    </div>
    <div className="timer">{timerMinutes}:{timerSeconds}</div>
    <Stack direction="horizontal" gap={3} className="justify-content-center">
     <Button variant="info" onClick={handleStartTimer}> {startTimer ? 'Pause' : 'Start'} </Button>
     <Button variant="info" onClick={handleResetTimer}>Reset</Button>
    </Stack>
</div>

 );
}
    