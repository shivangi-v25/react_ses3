import React from "react";

const ListRen = () => {
  const arr = [
    { id: 1, name: "tom" },
    { id: 2, name: "peter" },
    { id: 3, name: "harry" },
  ];
  return (
    <div>
      <ul>
        {arr.map((a) => (
          <li key={a.id}>
            {a.id}-{a.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListRen;
