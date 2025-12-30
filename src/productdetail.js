import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

   useEffect(() => {
     const fetchProducts = async () => {
       try {
         const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
         setProduct(res.data);
       } catch (error) {
         console.error(error);
       }
     };

     fetchProducts();
   }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <img src={product.image} width={200} />
      <h2>{product.title}</h2>
      <p>{product.price}$</p>
      <p>{product.category}</p>
    </div>
  );
};

export default ProductDetail;
