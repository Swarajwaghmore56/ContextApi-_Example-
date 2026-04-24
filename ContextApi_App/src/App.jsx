import { useState } from "react";
import { UserContext } from "./context/UserContext";

import Navbar from "./assets/Components/Navbar"
import Sidebar from "./assets/Components/Sidebar";
import Profile from "./assets/Components/Profile";

function App() {
  const [user, setUser] = useState("Swaraj");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Navbar />
      <Sidebar />
      <Profile />
    </UserContext.Provider>
  );
}

export default App;