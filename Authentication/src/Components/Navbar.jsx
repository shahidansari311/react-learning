import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { loginWithRedirect } = useAuth0();
  const { logout } = useAuth0();
  return (
    <nav className="h-16 bg-orange-400 flex items-center justify-around text-xl font-bold">
      <Link to="/">Home</Link>
      <div>

        <button onClick={() => loginWithRedirect()}>Log In</button>
        {/* <Link to="/login" className="px-4">Login</Link> */}
        <Link to="/register" className="px-4">Register</Link>
        <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
      Log Out
    </button>
      </div>
    </nav>
  );
};

export default Navbar;
