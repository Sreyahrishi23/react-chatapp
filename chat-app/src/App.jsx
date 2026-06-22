import { useState } from "react";
import {
  signInWithPopup,
  signOut
} from "firebase/auth";

import { auth, provider } from "./firebase";
import ChatRoom from "./ChatRoom";

function App() {
  const [user, setUser] = useState(null);

  const login = async () => {
    const result = await signInWithPopup(auth, provider);
    setUser(result.user);
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="app">
      <h1>💬 Firebase Chat App</h1>

      {!user ? (
        <button onClick={login}>
          Sign in with Google
        </button>
      ) : (
        <>
          <div className="topbar">
            <h3>{user.displayName}</h3>

            <button onClick={logout}>
              Sign Out
            </button>
          </div>

          <ChatRoom user={user} />
        </>
      )}
    </div>
  );
}

export default App;