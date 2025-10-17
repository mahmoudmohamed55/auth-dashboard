import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Forms from "../Components/Form";
import { User } from "../context/Context";
import Swal from "sweetalert2";
function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState("");
  let prams = useParams();
  // useEffect(() => {
  //   fetch(`http://127.0.0.1:8000/api/user/showbyid/${prams.id}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data);
  //       setName(data[0].name);
  //       setEmail(data[0].email);
  //     });
  // }, []);
  let navigate = useNavigate();
  let user = useContext(User);
  let token = user.user.token;
  console.log(user);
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
          `http://127.0.0.1:8000/api/user/create` ,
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
          position: "center",
          icon: "success",
          title: "User Created Successfully",
          showConfirmButton: false,
          timer: 1500,
        });
      } catch (error) {
       console.log(error);

      }
    }
  }

  return (
 <>
<div className="update-user">
<div className="signUp">
    <form onSubmit={submit}>
      <h1>New User</h1>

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

      <button type="submit">Create User</button>
    </form>
  </div>
</div>
 </>
  );
}
export default AddUser;
