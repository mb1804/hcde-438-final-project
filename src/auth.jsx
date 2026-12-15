import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword} from "firebase/auth";
import { auth } from "./firebase";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';


function AuthForm() {
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState(null);
    const [key, setKey] = useState('login');


    function loginUser(e) {
      e.preventDefault();
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          navigate("/home");
        })
        .catch((error) => {
          console.error(error.code, error.message);
          setErrorMessage(error.message);
        });
    }


    function signUpUser(e) {
      e.preventDefault();
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          navigate("/home");
        })
        .catch((error) => {
          console.error(error.code, error.message);
          setErrorMessage(error.message);
        });
    }    

    return (
      <div className='auth'>
        <Tabs
      id="auth"
      activeKey={key}
      onSelect={(k) => setKey(k)}
      className="mb-3"
    >
    
     <Tab eventKey="login" title="Log In">
        <form>
          <h1>Log in</h1>
          <label htmlFor="email">Email: </label>
          <input value={email} type="email" id="email" name="email"
            onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="password">Password: </label>
          <input value={password} type="password" id="password" name="password"
            onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" onClick={loginUser}>Log in</button>
          </form>
        </Tab>
        <Tab eventKey="signup" title="Sign Up">
        <form>
          <h1>Sign up</h1>
          <label htmlFor="email">Email: </label>
          <input value={email} type="email" id="email" name="email"
            onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="password">Password:</label>
          <input value={password} type="password" id="password" name="password"
            onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" onClick={signUpUser}>Sign up</button>
        </form>
        </Tab>
        </Tabs>
        {errorMessage && <p className="error">{errorMessage}</p>}
      </div>
    );
  }

export default AuthForm;
