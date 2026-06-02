import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <Link to="/">Login</Link> |{" "}
      <Link to="/register">Register</Link> |{" "}
      <Link to="/dashboard">Student</Link> |{" "}
      <Link to="/internships">Internships</Link> |{" "}
      <Link to="/recruiter">Recruiter</Link> |{" "}
      <Link to="/admin">Admin</Link>
    </div>
  );
}

export default Navbar;