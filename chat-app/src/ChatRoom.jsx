import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";
import Message from "./Message";

function ChatRoom({ user }) {
  const [room, setRoom] = useState("General");
  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState("");
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // Load rooms
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "rooms"),
      (snapshot) => {
        const roomList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRooms(roomList);
      }
    );

    return unsubscribe;
  }, []);

  // Load messages
  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMessages(data.filter((msg) => msg.room === room));
    });

    return unsubscribe;
  }, [room]);

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    await addDoc(collection(db, "messages"), {
      text,
      room,
      uid: user.uid,
      name: user.displayName,
      createdAt: serverTimestamp(),
    });

    setText("");
  };

  // Create room
  const createRoom = async () => {
    if (!newRoom.trim()) return;

    const exists = rooms.some(
      (r) =>
        r.name.toLowerCase() ===
        newRoom.trim().toLowerCase()
    );

    if (exists) {
      alert("Room already exists");
      return;
    }

    await addDoc(collection(db, "rooms"), {
      name: newRoom.trim(),
    });

    setRoom(newRoom.trim());
    setNewRoom("");
  };

  return (
    <>
      <div style={{ marginBottom: "15px" }}>
        <input
          placeholder="New room"
          value={newRoom}
          onChange={(e) => setNewRoom(e.target.value)}
        />

        <button onClick={createRoom}>
          Create Room
        </button>
      </div>

      <div className="rooms">
        {rooms.map((r) => (
          <button
            key={r.id}
            onClick={() => setRoom(r.name)}
          >
            {r.name}
          </button>
        ))}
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
          onChange={(e) => setText(e.target.value)}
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