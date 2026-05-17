import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext";
import { v1 as uuidv1 } from "uuid";

function Sidebar() {
  const {
    allthreads,
    setallthreads,
    currThreadId,
    setnewChat,
    setPrompt,
    setPrevChats,
    setReply,
    setCurrThreadId
  } = useContext(MyContext);

  const token = localStorage.getItem("token");

  const getAllThreads = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/thread", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const res = await response.json();

      if (!response.ok) {
        console.log(res.error);
        return;
      }

      const filterdata = res.map((thread) => ({
        threadId: thread.threadId,
        title: thread.title
      }));

      setallthreads(filterdata);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (token) {
      getAllThreads();
    }
  }, [currThreadId]);

  const createnewChat = () => {
    setnewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  };

  const changethread = async (newthreadId) => {
    setCurrThreadId(newthreadId);

    try {
      const response = await fetch(
        `http://localhost:8080/api/thread/${newthreadId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const res = await response.json();

      if (!response.ok) {
        console.log(res.error);
        return;
      }

      setPrevChats(res);
      setReply(null);
      setnewChat(false);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteThread = async (threadId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/thread/${threadId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const res = await response.json();

      if (!response.ok) {
        console.log(res.error);
        return;
      }

      setallthreads((prev) =>
        prev.filter((thread) => thread.threadId !== threadId)
      );

      if (threadId === currThreadId) {
        createnewChat();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="sidebar">
      <button onClick={createnewChat}>
        <img
          src="src/assets/blacklogo.png"
          alt="gpt logo"
          className="logo"
        />
        <span>
          <i className="fa-solid fa-pen-to-square"></i>
        </span>
      </button>

      <ul className="history">
        {allthreads?.map((thread, idx) => (
          <li
            key={idx}
            onClick={() => changethread(thread.threadId)}
            className={thread.threadId === currThreadId ? "highlighted" : ""}
          >
            {thread.title}

            <i
              className="fa-solid fa-trash"
              onClick={(e) => {
                e.stopPropagation();
                deleteThread(thread.threadId);
              }}
            ></i>
          </li>
        ))}
      </ul>

      <div className="sign">
        <p>Upgrade Plan</p>
      </div>
    </section>
  );
}

export default Sidebar;