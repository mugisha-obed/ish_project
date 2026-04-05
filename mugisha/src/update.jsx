import axios from "axios";
import { useState } from "react";

function UpdateUser() {
  const [id, setId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleUpdate = () => {
    if (!id || !username || !password) {
      alert("Please fill all fields");
      return;
    }

    axios.put(`http://localhost:2000/update/${id}`, {
      username: username,
      password: password
    })
    .then(res => {
      alert(res.data);
    })
    .catch(err => {
      console.log(err);
    });
  };

  return (
    <div>
      <h2>Update User</h2>

      <input
        id="id"
        name="id"
        placeholder="ID"
        onChange={(e) => setId(e.target.value)}
      /><br/>

      <input
        id="username"
        name="username"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      /><br/>

      <input
        id="password"
        name="password"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br/>

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default UpdateUser;