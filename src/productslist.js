import { useEffect, useState } from "react";
import { Card, Button } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "https://fakestoreapi.com/products")
        setProducts(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {products.map(p => (
        <Card key={p.id} cover={<img src={p.image} />}>
          <h4>{p.title}</h4>
          <p>{p.price}$</p>
          <Button onClick={() => navigate(`/products/${p.id}`)}>Detail</Button>
          <Button danger onClick={() => deleteProduct(p.id)}>Delete</Button>
        </Card>
      ))}
    </div>
  );
};

export default Products;
