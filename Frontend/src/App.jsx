import "./App.css";
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import { MyContext } from "./MyContext.jsx";
import { useState } from "react";
import { v1 as uuidv1 } from "uuid";
import Login from "./Login.jsx";
import Register from "./Register.jsx";

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]);
  const [newChat, setnewChat] = useState(true);
  const [allthreads, setallthreads] = useState([]);

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("token") ? true : false
  );

  const [showRegister, setShowRegister] = useState(false);

  const providerValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    newChat,
    setnewChat,
    prevChats,
    setPrevChats,
    allthreads,
    setallthreads,
    isLoggedIn,
    setIsLoggedIn
  };

  if (!isLoggedIn) {
    return (
      <div className="authWrapper">
        {showRegister ? (
          <>
            <Register setIsLoggedIn={setIsLoggedIn} />
            <p className="authSwitch" onClick={() => setShowRegister(false)}>
              Already have an account? Login
            </p>
          </>
        ) : (
          <>
            <Login setIsLoggedIn={setIsLoggedIn} />
            <p className="authSwitch" onClick={() => setShowRegister(true)}>
              New user? Register
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <MyContext.Provider value={providerValues}>
        <Sidebar />
        <ChatWindow setIsLoggedIn={setIsLoggedIn} />
      </MyContext.Provider>
    </div>
  );
}

export default App;