import React from "react";
import LoginStatus from "./components/LoginStatus";
import LoginStatusIf from "./components/LoginStatusIf";

function App() {
  return (
    <div>
      <h1>Conditional Rendering Assignment</h1>

      <LoginStatus />

      <hr />

      <LoginStatusIf />
    </div>
  );
}

export default App;
