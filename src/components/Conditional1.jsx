import React from "react";

const Conditional1 = ({ isLoggedin }) => {
  if (isLoggedin) {
    return <h1>login success</h1>;
  } else {
    return <h1>login failed</h1>;
  }
};

export default Conditional1;
