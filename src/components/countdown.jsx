import { useState, useEffect } from 'react'

// Modified : All functions kept same, added AI code to return null and say assignment
// is over due
 function getTimeLeft(dueDate) {
        
	const totalTimeLeft = new Date(dueDate).getTime() - new Date();

	if (totalTimeLeft <= 0) {
		return null; 
	} else {
        const days = Math.floor(totalTimeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((totalTimeLeft / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((totalTimeLeft / (1000 * 60)) % 60);

		return {days, hours, minutes};
	}
 };


function Countdown({ dueDate }) {

  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(dueDate));

    useEffect (() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft(dueDate));   
        }, 1000);
        return() => {
            clearInterval(timer);
        }
    }, [dueDate])

	if (!dueDate) return null;
  	if (!timeLeft) return <span>Overdue</span>; 
    
	return (
		<div className='countdown'>
			<div className='content'>
				{Object.entries(timeLeft).map((el) => {
					const label = el[0];
					const value = el[1];
					return (
						<div className='box' key={label}>
							<div className='value'>
								<span>{value}</span>
							</div>
							<span className='label'> {label} </span>
						</div>
					);
				})}
			</div>
		</div>
	);
};
export default Countdown;

    
    
    