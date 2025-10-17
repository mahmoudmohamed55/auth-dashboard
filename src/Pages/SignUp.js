import axios from "axios";
import { useContext, useState } from "react";
import { User } from "../context/Context";
import Header from "../Components/Header";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import Swal from "sweetalert2";
function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState("");
  let user = useContext(User);
  console.log(user);
  const navigate = useNavigate();
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  async function submit(e) {
    e.preventDefault();
    setAccept(true);
    let cookie = new Cookies();
    let flag = true;
    if (
      name === "" ||
      password.length < 8 ||
      repeatPassword !== password ||
      email === "" ||
      !emailPattern.test(email)
    ) {
      flag = false;
    } else {
      flag = true;
    }

    if (flag) {
      try {
        let res = await axios.post(
          `http://127.0.0.1:8000/api/register`,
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
        console.log(res.data);
        let userDetails = res.data.data.user;
        let token = res.data.data.token;
        cookie.set("Bearer", token);
        console.log(cookie.get("Bearer"));
        navigate("/dashboard");
        user.setUser({ userDetails, token });
        Swal.fire({
          position: `top`,
          icon: "success",
          title: `Welcome ${userDetails.name}`,
          showConfirmButton: false,
          timer: 1500,
        });
      } catch (error) {
        if (error.response.status === 422) {
          setEmailError("Email has already been taken or validation failed");
          console.log("Validation error:", error.response.data);
        }
      }
    }
  }
  return (
    <>
      <Header />
      <div className="signUp">
        <form onSubmit={submit}>
          <h1>Sign Up</h1>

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
              if (!emailPattern.test(e.target.value)) {
                setEmailError("Invalid email format");
              } else {
                setEmailError("");
              }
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

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </>
  );
}
export default SignUp;
