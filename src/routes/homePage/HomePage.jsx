import { useState } from "react";
import "./homePage.css";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
const HomePage = () => {
  const [typeingStatus, SetTypeingStatus] = useState("human");
  return (
    <>
      <div className="homepage">
        <img src="./orbital.png" className="orbital" />
        <div className="left">
          <h1>LAMA AI</h1>
          <h2>Think Faster. Create Smarter.</h2>
          <h3>
            Experience the next generation of AI that helps you write, code,
            brainstorm, and solve problems in seconds—anytime, anywhere.
          </h3>
             <Link to="/dashboard">Get Started</Link>
        </div>
        <div className="right">
          <div className="imgContainer">
            <div className="bgContainer">
              <div className="bg"></div>
            </div>
            <img src="./bot.png" alt="" className="bot" />
            <div className="chat">
              <img
                src={
                  typeingStatus === "human1"
                    ? "./human1.jpeg"
                    : typeingStatus === "human2"
                      ? "./human2.jpeg"
                      : "./bot.png"
                }
              />
              <TypeAnimation
                sequence={[
                  // Same substring at the start will only be typed out once, initially
                  "Human:We produce food for Mice",
                  1000,
                  () => {
                    SetTypeingStatus("bot");
                  },
                  "Bot:We produce food for Hamsters",
                  1000,
                  () => {
                    SetTypeingStatus("human2");
                  },
                  "Human:We produce food for Guinea Pigs",
                  1000,
                  () => {
                    SetTypeingStatus("bot");
                  },
                  "Bot:We produce food for Chinchillas",
                  1000,
                  () => {
                    SetTypeingStatus("human1");
                  },
                ]}
                wrapper="span"
                speed={50}
                cursor={true}
                omitDeletionAnimation={true}
              />
            </div>
          </div>
        </div>
        <div className="terms">
          <img src="/logo.png" />
          <div className="links">
            <Link to="/">Terms of service</Link>
            <span>|</span>
            <Link to="/">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
