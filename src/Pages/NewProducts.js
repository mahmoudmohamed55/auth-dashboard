import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "../context/Context";
import Swal from "sweetalert2";
function NewProducts() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [accept, setAccept] = useState(false);
  const [error, setError] = useState("");

  const nav = useNavigate();
  const context = useContext(User);
  const token = context.user.token;

  async function submit(e) {

    e.preventDefault();
    setAccept(true);
    if(!image){
      setError("Image is required");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image", image);

      const res = await axios.post(
        "http://127.0.0.1:8000/api/product/create",
        formData,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      nav("/dashboard/products");
      Swal.fire({
        title: "Product Added Successfully",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      console.log("Error: ", err.response ? err.response.data : err.message);
      setError(err.response ? err.response.data : err.message);
      setAccept(true);
    }
  }

  return (
    <>
      <div className="update-user">
        <div className="signUp">
          <form onSubmit={submit}>
            <h1>New Product</h1>

            <label htmlFor="name">Title</label>
            <input
              type="text"
              id="name"
              placeholder="Enter product title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          {title === "" && accept && (
            <p className="password-note">Title is required.</p>
          )}
            <label htmlFor="email">Description</label>
            <input
              type="text"
              id="email"
              placeholder="Product Description"
              value={description}
              
              onChange={(e) => setDescription(e.target.value)}
            />
          {description === "" && accept && (
            <p className="password-note">description is required.</p>
          )}
            <label htmlFor="image">Image</label>
            <input
              type="file"
              id="image"
              onChange={(e) => setImage(e.target.files[0])}
            />
          {!image && accept && (
            <p className="password-note">{error}</p>
          )}
            <button type="submit" >
             Create Product
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default NewProducts;
