import { useState, useEffect } from 'react'
import './App.css'
import Countdown from "./components/countdown";
import ICAL from "ical.js";



async function getAssignments() {

  //const [assignment, getAssignments] = useState([]);

  

  const key = import.meta.env.VITE_KEY
  const url = import.meta.env.VITE_URL
  const params = new URLSearchParams({
  key: key,
  url: url,
});

//useEffect()
const response = await fetch('https://corsproxy.io/?' + params);
if (!response.ok) throw new Error('HTTP ' + response.status + ': ' + await response.text());
const data = await response.text();
const jcalData = ICAL.parse(data);
console.log(data);
console.log(jcalData);

const comp = new ICAL.Component(jcalData);
const vevent = comp.getAllSubcomponents("vevent");
console.log(vevent);
}

getAssignments()

function App() {


  return (
    <div>
      <div className='site-header'>
        Assignment Tracker and Countdown 
    <div/>
    <div></div>
      <p>assignment name</p>
    <Countdown />
        <div>
     <p> assignment name </p>     
    <Countdown />
    </div>
    </div>
    </div>
  )
}

export default App
