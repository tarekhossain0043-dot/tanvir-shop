"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

export default function Menu() {
  console.log("hello menu component");
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Image
        src="/menu.png"
        width={28}
        height={28}
        alt="menu"
        className="cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      />
      {open && (
        <ul className="absolute top-20 overflow-auto flex items-center justify-center flex-col gap-5 left-0 w-full h-[calc(100vh-80px)] bg-black text-white p-20 text-center transition-all duration-300 ease-out">
          <li className="capitalize text-sm font-medium leading-tight">
            <Link href="/">home page</Link>
          </li>
          <li className="capitalize text-sm font-medium leading-tight">
            <Link href="/">shop page</Link>
          </li>
          <li className="capitalize text-sm font-medium leading-tight">
            <Link href="/">about page</Link>
          </li>
          <li className="capitalize text-sm font-medium leading-tight">
            <Link href="/">conact page</Link>
          </li>
          <li className="capitalize text-sm font-medium leading-tight">
            <Link href="/">cart page</Link>
          </li>
        </ul>
      )}
    </div>
  );
}
