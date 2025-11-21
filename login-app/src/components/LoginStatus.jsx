import React, { useState } from "react";

export default function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName] = useState("Dheriya");

  return (
    <div>
      <h2>Login Status (Ternary)</h2>

      <p>
        {isLoggedIn ? `Welcome, Master ${userName}` : "Please login"}
      </p>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}
