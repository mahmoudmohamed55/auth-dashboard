import { useContext, useState } from "react";
import axios from "axios";
import Header from "../Components/Header";
import { User } from "../context/Context";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import Swal from "sweetalert2";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState("");

  let user = useContext(User);
  const navigate = useNavigate();
  let cookie = new Cookies();
  async function submit(e) {
    e.preventDefault();
    setAccept(true);

    let flag = true;
    if (password.length < 8) {
      flag = false;
    } else {
      flag = true;
    }

    if (flag) {
      try {
        let res = await axios.post(
          "http://127.0.0.1:8000/api/login",
          {
            email: email,
            password: password,
          },
          {
            headers: {
              Accept: "application/json",
            },
          }
        );
        
        let userDetails = res.data.data.user;
        let token = res.data.data.token;
        cookie.set("Bearer", token);
        navigate("/dashboard");
        user.setUser({ userDetails, token });
        Swal.fire({
          icon: "success",
          title:`Welcome Back ${userDetails.name}`,
          position: "top",
          showConfirmButton: false,
          timer: 1500,
        })
      } catch (error) {
        if (error.response.status === 401) {
          setEmailError("Invalid email or password");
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
          <h1>Login</h1>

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
          {emailError && <p className="password-note">{emailError}</p>}
          <button type="submit">Login</button>
        </form>
      </div>
    </>
  );
}

export default Login;
