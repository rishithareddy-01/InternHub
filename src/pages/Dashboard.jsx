import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Student Dashboard</h1>

      <h3>Welcome to InternHub</h3>

      <Link to="/internships">
        <button>View Internships</button>
      </Link>
    </div>
  );
}

export default Dashboard;