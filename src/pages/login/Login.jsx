import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import Cookies from "js-cookie";

function Login({ setLogin, setEmail }) {
  const [email, setEmailinput] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email: email, password: password });
    localStorage.setItem("login", "true");
    setEmail(email);
    Cookies.set("token", "123#daa", { expires: 7 });
    setLogin(true);
  };

  return (
    <>
      <Form
        onSubmit={handleSubmit}
        className="p-4 shadow-lg rounded bg-success w-500 mx-auto mt-5"
      >
        <h3 className="text-center mb-4 text-white">Login</h3>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label className="text-white">Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmailinput(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label className="text-white">Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button variant="light" type="submit" className="text-success">
          Login
        </Button>
      </Form>
    </>
  );
}

export default Login;
