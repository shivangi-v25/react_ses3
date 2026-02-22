import React from "react";
import PropsDemo from "./components/PropsDemo";
import UseStateDemo from "./components/UseStateDemo";
import Conditional1 from "./components/Conditional1";
import Conditional2 from "./components/Conditional2";
import ListRen from "./components/ListRen";
import Conditional3 from "./components/conditional3";

const App = () => {
  return (
    <div>
      <PropsDemo name="tom" age={20} />
      <UseStateDemo />
      <Conditional1 isLoggedin={true} />
      <Conditional2 isLoggedin={true} />
      <ListRen />
      <Conditional3 name="roop" />
      
    </div>
  );
};

export default App;
