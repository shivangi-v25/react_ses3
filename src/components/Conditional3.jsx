import React from 'react'

const Conditional3 = ({name}) => {
switch (name) {
    case "admin":
        return <h3>hello admin</h3>
        break;
  case "user":
        return <h3>hello user</h3>
        break;
    default:
        return <h3>hello unknown</h3>
        break;
}


}

export default Conditional3
