"use server";
import fs from "fs/promises";

export const submitAction = async (e) => {
  console.log(e.get("name"), e.get("add"));
  const a = await fs.writeFile(
    "pk.txt",
    `Name is ${e.get("name")} and address is ${e.get("add")}`,
  );
};
