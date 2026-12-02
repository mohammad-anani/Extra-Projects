import { createContext, useContext, useState } from "react";
import { updateUser } from "../data/asyncStorageData/User";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(false);

  async function setUser(newUser, updateStorage = true) {
    setUserState(newUser);
    if (updateStorage) await updateUser(newUser);
  }

  return (
    <UserContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
