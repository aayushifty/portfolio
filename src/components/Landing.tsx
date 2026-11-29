import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              AAYUSH
              <br />
              <span>BHATTA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Systems &amp; AI</h3>
            {/* Animated words are split per-char by GSAP; screen readers get the sr-only text instead */}
            <h2 className="landing-info-h2">
              <span className="sr-only">Developer and Innovator</span>
              <span className="landing-h2-1" aria-hidden="true">Developer</span>
              <span className="landing-h2-2" aria-hidden="true">Innovator</span>
            </h2>
            <h2>
              <span className="sr-only">Athlete and Musician</span>
              <span className="landing-h2-info" aria-hidden="true">Athlete</span>
              <span className="landing-h2-info-1" aria-hidden="true">Musician</span>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
