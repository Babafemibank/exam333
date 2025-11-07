import { Link } from "react-router-dom";

function Landing() {
  return (
    <div style={{ textAlign: "center", marginTop: "5rem" }}>
      <div className="nav">
<h2>Baba<span>Femi</span></h2>
<div className="link">
<Link to="/signup" className="links">Register</Link>
<Link to="/login" className="links">Login</Link></div>
      </div>
     
     <div className="section">
        <p>Sign up or log in to continue</p>
      <Link to="/signup">Register</Link> | <Link to="/login">Login</Link>
        </div> 
    </div>
  );
}

export default Landing;