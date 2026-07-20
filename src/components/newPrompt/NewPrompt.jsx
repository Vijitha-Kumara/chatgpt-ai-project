import { useEffect, useRef } from "react";
import "./newprompt.css";
const NewPrompt = () => {
const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, []);


    return (
        <>
      <div className="endChat" ref={endRef}></div>
      <form className="newForm" >       
        <input id="file" type="file"  hidden />
        <input type="text" name="text" placeholder="Ask anything..." />
        <button>
          <img src="/arrow.png" alt="" />
        </button>
      </form>
        </>
    )
}

export default NewPrompt