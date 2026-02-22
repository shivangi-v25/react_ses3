import React from "react";

const Conditional2 = (isLoggedin) => {
  return (
    <div>
      {isLoggedin ? <h1>login</h1> : <h2>failed</h2>}

      {isLoggedin && <h5>logical</h5>}
    </div>
  );
};

export default Conditional2;
