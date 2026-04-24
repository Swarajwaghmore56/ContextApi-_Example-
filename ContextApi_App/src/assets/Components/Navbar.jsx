import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
function Navbar() {
  const { user } = useContext(UserContext);

  return (
    <nav style={{ background: "#222", color: "white", padding: "10px" }}>
      <h2>Swaraj Waghmore</h2>
      <p>Welcome, {user}</p>
    </nav>
  );
}

export default Navbar;