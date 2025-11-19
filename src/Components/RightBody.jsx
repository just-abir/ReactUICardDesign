import React from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { UserCard } from "./UserCard";

export const RightBody = ({ users }) => {
  return (
    <>
      <div className="rightBody  flex  overflow-x-auto gap-4  [scrollbar-width:none] snap-x">
        {users.map((elem, index) => (
          <UserCard key={index} user={elem} index={index} />
        ))}
      </div>
    </>
  );
};
