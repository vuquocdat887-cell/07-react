import { Button } from "antd";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("logged");
    navigate("/login");
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <Button onClick={logout}>Logout</Button>
      <Button
        onClick={() => {
          navigate("/users");
        }}
      >
        Users
      </Button>
      <Button
        onClick={() => {
          navigate("/products");
        }}
      >
        Products
      </Button>

    </div>
  );
};

export default Dashboard;
