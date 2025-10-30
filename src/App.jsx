import "./App.css";
import User from "./User";

const userPromise = fetch("http://localhost:3000/user").then((res) =>
  res.json()
);
function App() {
  return (
    <>
      <h1>Simple-Crud</h1>
      <User userPromise={userPromise}></User>
    </>
  );
}

export default App;
