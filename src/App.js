import React from "react";
import { UserProvider } from "./context/UserContext";
import UsersPage from "./pages/UsersPage";

const App = () => {
  return (
    <UserProvider>
      <UsersPage />
    </UserProvider>
  );
};

export default App;