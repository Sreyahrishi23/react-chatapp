function Message({ message, user }) {
  const mine = user.uid === message.uid;

  return (
    <div
      className={
        mine
          ? "message mine"
          : "message"
      }
    >
      <strong>{message.name}</strong>

      <p>{message.text}</p>
    </div>
  );
}

export default Message;