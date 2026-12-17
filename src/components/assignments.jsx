import ICAL from "ical.js";
import Countdown from './countdown';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Stack from 'react-bootstrap/Stack';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'




// AI : made a new fuction
export async function fetchAssignments(url) {

    const key = import.meta.env.VITE_KEY
    const params = new URLSearchParams({
        key: key,
        url: url,
        });


    const response = await fetch('https://corsproxy.io/?' + params);
    if (!response.ok) throw new Error('HTTP ' + response.status + ': ' + await response.text());
    
    const data = await response.text();
    const jcalData = ICAL.parse(data);
    const comp = new ICAL.Component(jcalData);
        return comp.getAllSubcomponents("vevent").map((vevent) => {
    // Modified : my original code for fetching slightly modified
        const event = new ICAL.Event(vevent);
          return {
            uid: event.uid,
            summary: event.summary,
            end: event.endDate?.toJSDate() ?? null,
          };
        });
    }

// AI : new function created for joining new data with old data
export function mergeAssignments(saved, fetched, deletedUids) {
  const deleted = new Set(deletedUids);
  const savedByUid = new Map(saved.map((a) => [a.uid, a]));

  const merged = new Map(savedByUid); 

  for (const event of fetched) {
    if (deleted.has(event.uid)) continue; 
    const existing = savedByUid.get(event.uid);
    merged.set(event.uid, {
      ...event,
      completed: existing?.completed ?? false, 
    });
  }

  return [...merged.values()].sort(
    (a, b) => (a.end?.getTime() ?? Infinity) - (b.end?.getTime() ?? Infinity)
  );
}




// Modified : modified render and added React Bootstrap components, 
// modifiy checkbox (added on change) and add delete button
// as well as adding cross out when completed  
function GetAssignments({ assignments, onToggle, onDelete }) {
  
    
return (
  <div className="assignment-container">
    <Stack gap={2}>
    {assignments.map((a) => (
    <Card body border="secondary" className="card w-74 mb-3" key={a.uid} >
    <Row className="align-items-center g-3">
    <Col xs={4} >
    <b style={{ textDecoration: a.completed ? "line-through" : "none" }}>
              {a.summary}
    </b>
    </Col>
    <Col className="text-center">
    {a.end && <p>Due: {a.end.toLocaleString()}</p>}
    </Col>
    <Col className="text-end">
    {a.completed ? <span>Completed</span> : <Countdown dueDate={a.end} />}
    </Col>
    <Col>
    <div className="d-flex align-items-center justify-content-md-end gap-4">
    <div className="vr" id="vr" />
    <Form.Check
            type="checkbox"
            id={`completed-${a.uid}`}
            checked={a.completed}
            onChange={() => onToggle(a.uid)}
            aria-label="completed"
              />

      <button
              className="delete" 
              onClick={() => onDelete(a.uid)}
              aria-label={`Delete ${a.summary}`}
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
        </div>
    </Col>
    </Row>
    </Card>
    ))}
    </Stack>
  </div>
);
}

export default GetAssignments;


