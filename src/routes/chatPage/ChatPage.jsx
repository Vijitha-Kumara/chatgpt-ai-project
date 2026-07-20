import { useEffect, useRef } from "react";
import "./ChatPage.css";
import NewPrompt from "../../components/newPrompt/NewPrompt";

const ChatPage = () => {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, []);
  return (
    <div className="chatpage">
      <div className="wrapper">
        <div className="chat">
          <div className="message">Hello! How can I help you?</div>
          <div className="user">Hi there!</div>

          <div className="message">What are you working on today?</div>
          <div className="user">I'm building a React app.</div>

          <div className="message">That sounds great!</div>
          <div className="user">Thanks!</div>

          <div className="message">Do you need any assistance?</div>
          <div className="user">Yes, please.</div>

          <div className="message">What is your question?</div>
          <div className="user">How do I use useEffect?</div>

          <div className="message">I can explain it.</div>
          <div className="user">That would be helpful.</div>

          <div className="message">Are you using React?</div>
          <div className="user">Yes, React 19.</div>

          <div className="message">Great choice!</div>
          <div className="user">I enjoy using it.</div>

          <div className="message">Do you need an example?</div>
          <div className="user">Yes, show me one.</div>

          <div className="message">Here is a simple example.</div>
          <div className="user">Thank you!</div>

          <div className="message">Did it solve your issue?</div>
          <div className="user">Yes, it did.</div>

          <div className="message">Awesome!</div>
          <div className="user">I appreciate your help.</div>

          <div className="message">Anything else?</div>
          <div className="user">Not right now.</div>

          <div className="message">Have a great day!</div>
          <div className="user">You too!</div>

          <div className="message">Goodbye!</div>
          <div className="user">See you later!</div>
          <NewPrompt />
          <div ref={endRef} />
        </div>
      </div>
    </div>
  );
};
export default ChatPage;
