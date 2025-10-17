import { useContext, useEffect, useState } from "react";
import Header from "../Components/Header";
import { User } from "../context/Context";
import axios from "axios";
import { Link } from "react-router-dom";


function Home() {

  let context = useContext(User);
  let token = context.user.token;
  console.log(token);
  let [products, setProducts] = useState([]);
  useEffect(() => {
    const res = axios
      .get("http://127.0.0.1:8000/api/product/show", {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        setProducts(res.data);
      });
  }, []);
  return (
    <>
      <Header />
      <div className="container">
        <div className="products-grid">
          {products.map((product) => {
            return (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.title} />
                <div className="card-content ">
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <Link to={`product/${product.id}`} className="info-btn">Details</Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default Home;
