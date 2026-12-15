import { useState, useEffect } from 'react'
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from './firebase';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import GetAssignments, { fetchAssignments, mergeAssignments } from './assignments'

function Home() {
// Modified: kept consts such as user, error, assignments, url, key, navigate
// new consts added for other new functions
  const [key, setKey] = useState("home");
  const [url, setUrl] = useState(""); 
  const [savedUrl, setSavedUrl] = useState(""); 
  const [assignments, setAssignments] = useState([]);
  const [deletedUids, setDeletedUids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) setUser(u);
      else {
        setUser(null);
        navigate("/login");
      }
    });
    return unsubscribe;
  }, []);

// AI: loads assignments and url from database
  useEffect(() => {
    if (!user) return;

    async function load() {
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
          const data = snap.data();
          const saved = (data.assignments ?? []).map((a) => ({
            ...a,
            end: a.end?.toDate() ?? null,
          }));
          const deleted = data.deletedUids ?? [];

          setUrl(data.icsUrl ?? "");
          setSavedUrl(data.icsUrl ?? "");
          setAssignments(saved);
          setDeletedUids(deleted);
          setLoading(false);

          if (data.icsUrl) sync(data.icsUrl, saved, deleted);
          return;
        }
      } catch (e) {
        console.error("Error loading user data: ", e);
      }
      setLoading(false);
    }

    load();
  }, [user]);

  // AI: new function to keep all data after page refresh or logout
  async function persist(icsUrl, nextAssignments, nextDeleted) {
    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          icsUrl,
          assignments: nextAssignments.map((a) => ({
            uid: a.uid,
            summary: a.summary ?? "",
            end: a.end ?? null,
            completed: !!a.completed,
          })),
          deletedUids: nextDeleted,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (e) {
      console.error("Error saving: ", e);
    }
  }

  // AI: new function to sync and fetch any possible new assignments from url
  async function sync(icsUrl, currentAssignments, currentDeleted) {
    setSyncing(true);
    try {
      const fetched = await fetchAssignments(icsUrl);
      const merged = mergeAssignments(currentAssignments, fetched, currentDeleted);
      setAssignments(merged);
      await persist(icsUrl, merged, currentDeleted);
      setError("");
    } catch (e) {
      console.error("Sync failed: ", e);
      setError("Couldn't sync that URL. Showing saved assignments.");
    } finally {
      setSyncing(false);
    }
  }

// Modified : added sets, and sync
  function handleSubmit(event) {
    event.preventDefault();
    const input = url.trim();
    if (input === "") {
      setError("Please submit .ics URL");
      return;
    }
    setError("");

    if (input !== savedUrl) {

      setSavedUrl(input);
      setAssignments([]);
      setDeletedUids([]);
      sync(input, [], []);
    } else {
      
      sync(input, assignments, deletedUids);
    }
  }

  // AI: marks assignment as completed when checked
  function toggleCompleted(uid) {
    const next = assignments.map((a) =>
      a.uid === uid ? { ...a, completed: !a.completed } : a
    );
    setAssignments(next);
    persist(savedUrl, next, deletedUids);
  }

// AI: deletes assignment
  function deleteAssignment(uid) {
    const next = assignments.filter((a) => a.uid !== uid);
    const nextDeleted = [...new Set([...deletedUids, uid])];
    setAssignments(next);
    setDeletedUids(nextDeleted);
    persist(savedUrl, next, nextDeleted);
  }

// AI: resets everything and user must input url again
async function resetAll() {
  const confirmed = window.confirm(
    "This will delete your saved URL and all assignments, including completed ones. Continue?"
  );
  if (!confirmed) return;

  try {
    await deleteDoc(doc(db, "users", user.uid));

    setUrl("");
    setSavedUrl("");
    setAssignments([]);
    setDeletedUids([]);
    setError("");
    setKey("home");
  } catch (e) {
    console.error("Error resetting: ", e);
    setError("Couldn't reset your data. Please try again.");
  }
}



  function logOutUser() {
    signOut(auth).catch((error) => {
      console.error("Error logging out", error);
    });
  }

  // Modified: added loading
    if (loading && user) return <p>Loading...</p>;

// Modified: submit button, < GetAssignments />, added reset button
  return (
    <div>
      <Tabs
        id="home"
        activeKey={key}
        onSelect={(k) => setKey(k)}
        className="mb-3"
      >
        <Tab eventKey="home" title="Assignments">
          < GetAssignments assignments={assignments} onToggle={toggleCompleted} onDelete={deleteAssignment}
          /> 
          <form onSubmit={handleSubmit} className="add-form">
          <input
            id="new-task"
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError('');
            }}/>
          <button type="submit" disabled={syncing}>
              {syncing ? "Syncing..." : "Submit"}
            </button>
          </form>
          {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        </Tab>
        <Tab eventKey="focus" title="Focus">
          content
        </Tab>
        <Tab eventKey="settings" title="Settings">
          <button className="button" id="sign-out" onClick={logOutUser}> Sign out</button>
          <button className="button" id="reset" onClick={resetAll}> Reset </button>
        </Tab>
      </Tabs>
    </div>
  );
}

export default Home;