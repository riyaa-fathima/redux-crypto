import { useEffect, useState } from "react";
import "./App.css";
import Crypto from "./pages/Crypto/Crypto";
import Login from "./pages/login/login";

function App() {
  const [login, setLogin] = useState(false);
  const [email, setEmail] = useState("");
  useEffect(() => {
    const logged = localStorage.getItem("login");
    const storedEmail = localStorage.getItem("email");

    if (logged === "true") {
      setLogin(true);
      setEmail(storedEmail);
    }
  }, []);

  return (
    <>
      {login ? (
        <Crypto setLogin={setLogin} email={email} />
      ) : (
        <Login setLogin={setLogin} setEmail={setEmail} />
      )}
    </>
  );
}

export default App;
<Crypto />;
