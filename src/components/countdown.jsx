import { useState, useEffect } from 'react'


const sampleEvent = [
  {
    "Summary": "Project XYZ Weekly Meeting",
    "Date Start": "2026-12-14T17:00:00Z",
    "Date End": "2026-12-15T04:00:00Z",
    "UID": "uid1@example.com",
    "Location": "Conference Room 1A",
    "Description": "Meeting to discuss project XYZ.",
    "Date Stamp": "1997-07-14T17:00:00Z",
    "Organizer": "john.doe@example.com",
    "Attendee": "MAILTO:jane.doe@example.com",
    "Categories": "Meeting",
    "Class": "PUBLIC",
    "Duration": "PT11H",
    "Exception Date": "1997-07-16T17:00:00Z, 1997-07-17T17:00:00Z",
    "Recurrence Date": "1997-07-21, 1997-07-22",
    "Status": "CONFIRMED",
    "Transparency": "OPAQUE",
    "Sequence": "3",
    "Created": "1997-07-14T12:00:00Z",
    "Last Modified": "1997-07-15T08:00:00Z",
    "Geographic Position": "48.85299;2.36885",
    "Time Zone ID": "Europe/Paris"
  }
]

const dueDate = new Date("2026-12-22T23:59:59")

 const getTimeLeft = () =>  {
        const totalTimeLeft = dueDate - new Date();
        const days = Math.floor(totalTimeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((totalTimeLeft / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((totalTimeLeft / (1000 * 60)) % 60);
        const seconds = Math.floor((totalTimeLeft / 1000) % 60);
        return {days, hours, minutes, seconds };
 };
    
    



const Countdown = () => {
    const [allAssignments, setAllAssignments] = useState([]);
    const [assignment, setAssignment] = useState("");
    const [course, setCourse] = useState("")
    const [dueDate, setDueDate] = useState("");
    const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());



    useEffect (() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeLeft());   
        }, 1000);
        return() => {
            clearInterval(timer);
        }
    }, [])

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

    
    
    