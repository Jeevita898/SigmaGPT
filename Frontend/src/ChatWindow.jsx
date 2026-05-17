import './Chatwindow.css'
import Chat from "./Chat.jsx"
import { MyContext } from './MyContext.jsx'
import { useContext, useState , useEffect } from 'react'
import {ScaleLoader} from "react-spinners"


function ChatWindow ({ setIsLoggedIn }) {

    const {prompt , setnewChat ,setPrompt , reply , setReply , currThreadId ,prevChats ,setPrevChats}=useContext(MyContext)
    const [loading , setLoad]=useState(false)
    const [isOPen , setIsOpen]=useState(false)

    const getReply = async () => {
  if (!prompt.trim()) return;

  setLoad(true);
  setnewChat(false);

  const token = localStorage.getItem("token");

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      message: prompt,
      threadId: currThreadId
    })
  };

  try {
    const response = await fetch("http://localhost:8080/api/chat", options);
    const res = await response.json();

    if (!response.ok) {
      console.log(res.error);
      return;
    }

    console.log(res);
    setReply(res.reply);
  } catch (err) {
    console.log(err);
  } finally {
    setLoad(false);
  }
};

    //append new chat to prevchat
    useEffect(() => {
        if(prompt&& reply){
            setPrevChats(prevChats => (
                [...prevChats ,{
                    role:"user",
                    content:prompt
                },{
                    role:"assistant",
                    content:reply
                }]
            ))
        }
        setPrompt("")
    }, [reply]);

    const handleIconClick = () => {

        setIsOpen(!isOPen);
    }


    return (

        <div className='chatWindow'>
            
            <div className="navbar">
                <span>SigmaGPT <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIcondiv" onClick={handleIconClick}>
                    <span className='userIcon'><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            {
                isOPen && 
                <div className="dropdown">
                    <div className="dropdownItem"><i class="fa-solid fa-arrow-up"></i>Upgrade Plan</div>
                    <div className="dropdownItem"><i class="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropdownItem" onClick={() => { localStorage.removeItem("token");
                                                                   localStorage.removeItem("user");
                                                                   setIsLoggedIn(false);
                                                                   }}> <i className="fa-solid fa-right-from-bracket"></i>Logout</div>
                </div>
            }

            <Chat></Chat>
            <ScaleLoader color='#fff' loading={loading}>

            </ScaleLoader>

            <div className='chatInput'>
                <div className="inputBox">
                    <input placeholder='ask anything'
                     value={prompt}
                    onChange={(e) => setPrompt(e.target.value )}
                    onKeyDown={(e) => e.key === 'Enter'? getReply():' '}>
                    </input>
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className='info'>
                    SigmaGPT can make mistakes. Check important info. See Cookie Preferences.
                </p>
                

            </div>
        </div>
    )
}

export default ChatWindow