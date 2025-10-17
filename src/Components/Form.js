import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { User } from "../context/Context";

function Forms(props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState("");
  let user = useContext(User);
  console.log(user);
  useEffect(() => {
    setName(props.name);
    setEmail(props.email);
  }, [props.name, props.email]);
  async function submit(e) {
    e.preventDefault();
    setAccept(true);

    let flag = true;
    if (name === "" || password.length < 8 || repeatPassword !== password) {
      flag = false;
    } else {
      flag = true;
    }

    if (flag) {
      try {
        let res = await axios.post(
          `http://127.0.0.1:8000/api/${props.endPoint}`,
          {
            name: name,
            email: email,
            password: password,
            password_confirmation: repeatPassword,
          },
          {
            headers: {
              Accept: "application/json",
            },
          }
        );
        let userDetails = res.data.data.user;
        let token = res.data.data.token;

        user.setUser({ userDetails, token });
        if (res.status === 200) {
          props.hasLocalStorage && window.localStorage.setItem("email", email);
          window.location.pathname = props.redirect;
        }
      } catch (error) {
        if (error.response.status === 422) {
          setEmailError("Email has already been taken or validation failed");
          console.log("Validation error:", error.response.data);
        }
      }
    }
  }
  return (
    <div className="signUp">
      <form onSubmit={submit}>
        <h1>{props.title}</h1>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {name === "" && accept && (
          <p className="password-note">Username is required.</p>
        )}

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          required
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
          }}
        />
        {emailError && <p className="password-note">{emailError}</p>}

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {password.length < 8 && accept && (
          <p className="password-note">
            Password must be at least 8 characters long.
          </p>
        )}

        <label htmlFor="repeatPassword">Repeat Password</label>
        <input
          type="password"
          id="repeatPassword"
          placeholder="Repeat your password"
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
        />
        {repeatPassword !== password &&
          accept &&
          password.length >= 8 &&
          repeatPassword !== "" && (
            <p className="password-note">
              Repeat password must match the password.
            </p>
          )}

        <button type="submit">{props.button}</button>
      </form>
    </div>
  );
}
export default Forms;
