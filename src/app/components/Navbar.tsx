import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import Image from "next/image";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";

export default function Navbar() {
  console.log("hello nav component");
  return (
    <div className="h-20 px-4 sm:px-5 md:px-8 lg:px-16 xl:px-32 2xl:px-64 relative">
      {/* mobile screen */}
      <div className="flex items-center justify-between h-full md:hidden">
        <Link
          href="/"
          className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-400 text-xl font-medium capitalize cursor-pointer transition-all duration-500 ease-out"
        >
          Tanvir shop.bd
        </Link>
        <Menu />
      </div>
      {/* mobile screen */}
      {/* bigger screen */}
      <div className="hidden md:flex items-center justify-between gap-8 h-full">
        <div className="flex items-center gap-12">
          {/* left area logo */}
          <Link href="/" className="flex items-center cursor-pointer gap-2">
            <Image
              src="/logo.png"
              alt="logo"
              width={35}
              height={35}
              className="cursor-pointer"
            />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-400 text-xl font-medium capitalize cursor-pointer transition-all duration-500 ease-out">
              {" "}
              Tanvir shop.bd
            </span>
          </Link>
          {/* menu area */}
          <div className="hidden lg:flex flex-1">
            <ul className="flex items-center justify-start gap-8">
              <li className="capitalize text-sm font-medium leading-tight">
                <Link href="/">home</Link>
              </li>
              <li className="capitalize text-sm font-medium leading-tight">
                <Link href="/">shop</Link>
              </li>
              <li className="capitalize text-sm font-medium leading-tight">
                <Link href="/">about </Link>
              </li>
              <li className="capitalize text-sm font-medium leading-tight">
                <Link href="/">conact </Link>
              </li>
            </ul>
          </div>
        </div>
        {/* right area */}
        <div className="flex flex-1 items-center justify-between gap-8">
          <SearchBar />
          <NavIcons />
        </div>
      </div>
      {/* bigger screen */}
    </div>
  );
}
