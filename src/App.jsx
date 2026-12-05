import React from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
const App = () => {
  return (
    <div>
   <NavBar/>
      <section>
        <div className="section">
     <Section1/>
          <Section2/>
        </div>
      </section>
    </div>
  );
};

export default App;
