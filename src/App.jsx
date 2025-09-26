import React from "react";

function App() {
  const [count, setCount] = React.useState(0);
  const [userName, setUserName] = React.useState("");
  const [userEmail, setUserEmail] = React.useState("");
  const [showUser, setShowUser] = React.useState("");

  // Increase
  const handleIncrease = () => {
    if (count > 9) {
      return;
    }
    setCount((preValue) => preValue + 1);
    console.log("From inside the handle, count function", count);
  };

  // Reset
  const handleReset = () => {
    setCount(0);
    console.log("From inside the handle, count function", count);
  };

  // Decrease
  const handleDecrease = () => {
    if (count < 1) {
      return;
    }
    setCount((preValue) => preValue - 1);
    console.log("From inside the handle, count function", count);
  };

  console.log("Outside", count);

  return (
    <div>
      {showUser === true ? (
        <div>
          <h1>Kussiy</h1>
        </div>
      ) : null}
      <button onClick={() => setShowUser((preValue) => !preValue)}>
        Toggle user
      </button>
      <h1>{count}</h1>
      {count >= 10 ? <p>Maximum capacity reached</p> : null}
      {count <= 0 ? <p>Minimum capacity reached</p> : null}
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleDecrease}>Decrease</button>
      <h2>Your name: {userName}</h2>

      {/* President confirmation */}
      {userName.trim().toLowerCase() === "tinubu" && (
        <div>
          <h2>Welcome President</h2>
          <p>President of Nigeria</p>
        </div>
      )}

      <input
        onChange={(event) => setUserName(event.target.value)}
        type="text"
        placeholder="Enter your name"
      ></input>

      <h2>Your email: {userEmail}</h2>
      <input
        onChange={(event) => setUserEmail(event.target.value)}
        type="email"
        placeholder="Enter your email address"
      ></input>
    </div>
  );
}

export default App;
