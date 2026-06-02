import { Link } from "react-router-dom";

function Login() {
  return (
    <div>
      <h1>InternHub</h1>
      <h2>Login</h2>

      <input type="email" placeholder="Enter Email" />
      <br /><br />

      <input type="password" placeholder="Enter Password" />
      <br /><br />

      <Link to="/dashboard">
        <button>Login</button>
      </Link>

      <br /><br />

      <Link to="/register">
        Don't have an account? Register
      </Link>
    </div>
  );
}

export default Login;