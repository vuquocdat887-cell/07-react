// pages/Users.jsx
import { useEffect, useState } from "react";
import { Table, Button } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Users = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        console.log(res);
        setUsers(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUsers();
  }, []);

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone", dataIndex: "phone" },
    { title: "Website", dataIndex: "website" },
    {
      title: "Action",
      render: (_, record) => (
        <>
          <Button onClick={() => navigate(`/users/${record.id}`)}>View</Button>
          <Button danger onClick={() => deleteUser(record.id)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return <Table rowKey="id" columns={columns} dataSource={users} />;
};

export default Users;
