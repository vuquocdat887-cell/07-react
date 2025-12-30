import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

    useEffect(() => {
      const fetchUsers = async () => {
        try {
          const res = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${id}`
          );
          console.log(res);
          setUser(res.data);
        } catch (error) {
          console.error(error);
        }
      };

      fetchUsers();
    }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.phone}</p>
    </div>
  );
};

export default UserDetail;
