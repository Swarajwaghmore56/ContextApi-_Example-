import { useContext } from "react";
import { UserContext } from "../../context/UserContext";

function Sidebar() {
  const { user } = useContext(UserContext);

  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <h2>Reactjs</h2>
      <p>User: {user}</p>
    </div>
  );
}

export default Sidebar;