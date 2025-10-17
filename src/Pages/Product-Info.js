import { useParams } from "react-router-dom";
import Header from "../Components/Header";
import {  useContext, useEffect, useState } from "react";

import axios from "axios";
import { User } from "../context/Context";

function ProductInfo() {
  let context =useContext(User);
  const token = context.user.token;
  const  prams  = useParams();
  let [product, setProduct] = useState({});
  useEffect(() => {
axios.get(`http://127.0.0.1:8000/api/product/showbyid/${prams.id}`, {
  headers: {
    Authorization: "Bearer " + token,
  },
}).then((res) => {
  
  setProduct(res.data[0]);
})
  }, []);
  return (
    <>
    <Header />
    <h1 style={{textAlign:"center", color:"#007bff"}}>Product {prams.id}</h1>
    <div className="product-info" key={product.id}>
                <img src={product.image} alt={product.title} />
                <div className="card-content ">
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                </div>
              </div>
    </>
  )
}

export default ProductInfo;
