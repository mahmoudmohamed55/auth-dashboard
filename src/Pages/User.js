import { useContext, useEffect, useState } from "react";
import img from "../imgs/avatar.png";
import { faEdit, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { Link, Outlet } from "react-router-dom";
import { User } from "../context/Context";
import Swal from "sweetalert2";
function Users() {
  let context = useContext(User);
  let token = context.user.token;
  console.log(context);

  let [users, setUsers] = useState([]);
  const [runEffect, setRunEffect] = useState(0);
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/user/show", {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        setUsers(res.data);
      });
  }, [runEffect]);
  function deleteUser(id) {
    axios
      .delete(`http://127.0.0.1:8000/api/user/delete/${id}`, {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        setRunEffect((prev) => prev + 1);
      });
  }

  return (
    <div className="container">
      <h1 className="table-title">Users</h1>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>
                  <img src={img} alt={user.name} className="avatar" />
                </td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <Link to={`${user.id}`}>
                    <button className="btn-action edit" title="Edit">
                      <FontAwesomeIcon icon={faEdit} />
                    </button>
                  </Link>
                  <button
                    onClick={() => {
                      Swal.fire({
                        title: "Are you sure?",
                        text: "You won't be able to revert this!",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#3085d6",
                        cancelButtonColor: "#d33",
                        confirmButtonText: "Yes, delete it!",
                      }).then((result) => {
                        if (result.isConfirmed) {
                          deleteUser(user.id);
                          Swal.fire(
                            "Deleted!",
                            "Your file has been deleted.",
                            "success"
                          );
                        }
                      });
                    }}
                    className="btn-action delete"
                    title="Delete"
                  >
                    <FontAwesomeIcon icon={faTrashAlt} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Users;
