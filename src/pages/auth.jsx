import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword} from "firebase/auth";
import { auth } from "../firebase";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';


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
      <div className="auth-page">
        <div className="nav">
        <Navbar className="bg-body-tertiary w-100">
        <Container fluid>
          <Navbar.Brand className="text-wrap">
            <img
              alt=""
              src="icon.svg"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            Assignment Countdown and Tracker
          </Navbar.Brand>
        </Container>
      </Navbar>
      </div>
      <div className="auth-container">
      <div className='auth'>
        <Tabs
      id="auth"
      activeKey={key}
      onSelect={(k) => setKey(k)}
      className="mb-3"
      justify
    >
    
     <Tab eventKey="login" title="Log In">
        <Form>
          <h1>Log in</h1>
      <FloatingLabel
        controlId="floatingInput"
        label="Email address"
        className="mb-3">
          <Form.Control value={email} type="email" placeholder="name@example.com" name="email"
            onChange={(e) => setEmail(e.target.value)} />
            </FloatingLabel>
            <FloatingLabel  controlId="floatingPassword" label="Password">
          <Form.Control type="password" placeholder="Password"  value={password} name="password"
            onChange={(e) => setPassword(e.target.value)} />
            </FloatingLabel>
            <div className="d-grid gap-2  mt-3">
          <Button variant="primary" size="md" type="submit" onClick={loginUser}>Log in</Button>
          </div>
          </Form>
        </Tab>
        <Tab eventKey="signup" title="Sign Up">
        <Form>
          <h1>Sign up</h1>
          <FloatingLabel
        controlId="floatingInput"
        label="Email address"
        className="mb-3">
          <Form.Control type="email" placeholder="name@example.com"
           value={email}  name="email"
            onChange={(e) => setEmail(e.target.value)} />
          </FloatingLabel>
          <FloatingLabel  controlId="floatingPassword" label="Password">
          <Form.Control type="password" placeholder="Password" htmlFor="password"
          value={password}  name="password" aria-describedby="passwordHelpBlock"
          onChange={(e) => setPassword(e.target.value)} />
          <div className="password-text">
          <Form.Text id="passwordHelpBlock" muted>
          Passwords must be a minimum of 6 characters.
          </Form.Text>
          </div>
          </FloatingLabel>
          <div className="d-grid gap-2 mt-3">
          <Button variant="primary" size="md" type="submit" onClick={signUpUser}>Sign up</Button>
          </div>
        </Form>
        </Tab>
        </Tabs>
        {errorMessage && <p className="error">{errorMessage}</p>}
      </div>
      </div>
      </div>
    );
  }

export default AuthForm;
