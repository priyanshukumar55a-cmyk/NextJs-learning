// "use client"

import fs from "fs/promises";
import Image from "next/image";

// import React from 'react'
// import { useState, useEffect } from 'react'

const page = () => {
  // const [count, setCount] = useState(0)
  console.log("Hey I am PK");

  let a = fs.readFile(".gitignore");
  a.then((e) => {
    console.log(e.toString());
  });

  return (
    <div className="container">
      {/* I am Homepage {count}
      <button onClick={() => setCount(count + 1)}>Click me</button> */}
      <Image
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Fb2tNR-WTRqpnwv-U2_40nLU0Wi5Swi4pAzV0aQmnmfTVk1I5t8w1hE&s=10"
        alt="img"
        width={100}
        height={100}
        className="mx-auto my-8"
      />
    </div>
  );
};

export default page;
