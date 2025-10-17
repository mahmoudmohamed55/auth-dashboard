import { useContext, useEffect, useState } from "react";

import axios from "axios";
import { User } from "../context/Context";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
function Products() {
  let context = useContext(User);
  let token = context.user.token;
  console.log(context);

  let [products, setProducts] = useState([]);
  const [runEffect, setRunEffect] = useState(0);
  console.log(Products);
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/product/show", {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        setProducts(res.data);
      });
  }, [runEffect]);
  function deleteProduct(id) {
    axios
      .delete(`http://127.0.0.1:8000/api/product/delete/${id}`, {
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
              <th>Image</th>
              <th>Title</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product.id}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="image"
                  />
                </td>
                <td>{product.title}</td>
                <td>{product.description}</td>
                <td>
                  <Link to={`${product.id}`}>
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
                        position: "center",
                        showCancelButton: true,
                        cancelButtonText: "Cancel",
                        confirmButtonColor: "#3085d6",
                        cancelButtonColor: "#d33",
                        confirmButtonText: "Yes, delete it!",
                      }).then((result) => {
                        if (result.isConfirmed) {
                          deleteProduct(product.id);
                          Swal.fire(
                            "Deleted!",
                            "Your Product has been deleted.",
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
export default Products;
