import React, { useState } from "react";

const UseStateDemo = () => {
  const [count, setCont] = useState(0);

  const [title, setTitle] = useState("click me");

  return (
    <div>
      <button>{count}</button>
      <button onClick={() => setCont(count + 1)}>increment</button>
      <button onClick={() => setTitle("clicked")}>{title}</button>
    </div>
  );
};

export default UseStateDemo;
