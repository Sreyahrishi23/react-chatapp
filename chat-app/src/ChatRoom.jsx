import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot
} from "firebase/firestore";

import { db } from "./firebase";
import Message from "./Message";

function ChatRoom({ user }) {
  const [room, setRoom] = useState("General");
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setMessages(
        data.filter((msg) => msg.room === room)
      );
    });

    return unsubscribe;
  }, [room]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    await addDoc(collection(db, "messages"), {
      text,
      room,
      uid: user.uid,
      name: user.displayName,
      createdAt: Date.now()
    });

    setText("");
  };

  return (
    <>
      <div className="rooms">
        <button onClick={() => setRoom("General")}>
          General
        </button>

        <button onClick={() => setRoom("React")}>
          React
        </button>

        <button onClick={() => setRoom("Firebase")}>
          Firebase
        </button>

        <button onClick={() => setRoom("Random")}>
          Random
        </button>
      </div>

      <h2>{room} Room</h2>

      <div className="messages">
        {messages.map((msg) => (
          <Message
            key={msg.id}
            message={msg}
            user={user}
          />
        ))}
      </div>

      <form
        className="send-form"
        onSubmit={sendMessage}
      >
        <input
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          placeholder="Type message..."
        />

        <button type="submit">
          Send
        </button>
      </form>
    </>
  );
}

export default ChatRoom;