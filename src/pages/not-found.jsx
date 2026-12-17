import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404 - Page not found</h1>
      <p>Sorry, we couldn't find that page.</p>
      <p>Go back to <Link to="/">login</Link> or <Link to="/home">home</Link> </p>
    </div>
  );
}

export default NotFound;
