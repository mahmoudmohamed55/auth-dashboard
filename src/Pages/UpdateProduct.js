import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { User } from "../context/Context";
import Swal from "sweetalert2";
function UpdateProduct() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [accept, setAccept] = useState(false);

  const nav = useNavigate();
  const context = useContext(User);
  const token = context.user.token;
  let prams = useParams();
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/product/showbyid/${prams.id}`, {
        headers: {
          Authorization: "Bearer " + token,
          Accept: "application/json",
        },
      })
      .then((res) => {
        setTitle(res.data[0].title);
        setDescription(res.data[0].description);
      });
  }, []);
  async function submit(e) {
    e.preventDefault();
    setAccept(true);

    // Validate if the image is selected
    if (!image) {
      console.log("Image is required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image", image);

      const res = await axios.post(
        `http://127.0.0.1:8000/api/product/update/${prams.id}`,
        formData,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );
      nav("/dashboard/products");
      Swal.fire({
        icon: "success",
        title: "Product Updated Successfully",
      });
    } catch (err) {
      console.log("Error: ", err.response ? err.response.data : err.message);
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
              <p className="password-note">Description is required.</p>
            )}
            <label htmlFor="image">Image</label>
            <input
              type="file"
              id="image"
              onChange={(e) => setImage(e.target.files[0])}
            />
            {!image && accept && (
              <p className="password-note">Image is required.</p>
            )}
            <button type="submit" >
              Update Product
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default UpdateProduct;
