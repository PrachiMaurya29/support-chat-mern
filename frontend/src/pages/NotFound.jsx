// This page is shown when the user visits a URL that doesn't exist

import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="page-container not-found-page">
      <h1>404</h1>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
