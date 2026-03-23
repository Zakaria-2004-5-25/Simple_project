import { useEffect, useState } from "react";
import io from "socket.io-client";
import "./App.css";

const socket = io.connect("http://localhost:3001");

function App() {
  const [message, setMessage] = useState("");

  function submitMessage() {
    socket.emit("send_message", { message });
    setMessage("");
  }

  function disconnectUser() {
    socket.disconnect();
  }

  useEffect(()=> {
    socket.on("receive_message", (data) => {
      alert(data.message);
    });
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={submitMessage}>Submit</button>
      <div>
        <button onClick={disconnectUser}>Disconnect</button>
      </div>
    </div>
  );
}

export default App;
