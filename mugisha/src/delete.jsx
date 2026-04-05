import axios from "axios";
import { useState } from "react";

function DeleteUser() {

    
  const [id, setId] = useState("");

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`http://localhost:2000/delete/${id}`);
      alert(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Delete User</h2>
      <input
        type="number"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <br /><br />
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default DeleteUser;