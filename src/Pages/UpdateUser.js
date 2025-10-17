import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { User } from "../context/Context";
import Swal from "sweetalert2";
function UpdateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState("");
  let prams = useParams();
  console.log(prams);

  let user = useContext(User);
  let token = user.user.token;
  console.log(user);
  let navigate = useNavigate();
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/user/showbyid/${prams.id}`, {
        headers: {
          Authorization: "Bearer " + token,
          Accept: "application/json",
        },
      })
      .then((res) => {
        setName(res.data[0].name);
        setEmail(res.data[0].email);
      });
  }, []);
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
          `http://127.0.0.1:8000/api/user/update/${prams.id}`,
          {
            name: name,
            email: email,
            password: password,
            password_confirmation: repeatPassword,
          },
          {
            headers: {
              Accept: "application/json",
              Authorization: "Bearer " + token,
            },
          }
        );
        navigate("/dashboard/users");
        Swal.fire({
          icon: "success",
          title: "User Updated Successfully",
        });
      } catch (error) {
        console.log(error);
      }
    }
  }

  return (
    <div className="update-user">
      <div className="signUp">
        <form onSubmit={submit}>
          <h1>UpdateUser</h1>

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

          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  );
}
export default UpdateUser;
