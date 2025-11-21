import React, { useState } from "react";

export default function LoginStatusIf() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName] = useState("Prakhar");

  const renderMessage = () => {
    if (isLoggedIn) {
      return <p>Welcome, {userName}</p>;
    } else {
      return <p>Please login</p>;
    }
  };

  return (
    <div>
      <h2>Login Status (If Logic)</h2>

      {renderMessage()}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}
