"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Cart from "./Cart";

export default function NavIcons() {
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  // temporari
  const isLoggedIn = true;
  const handleProfile = () => {
    if (!isLoggedIn) {
      router.push("/login");
    } else {
      setIsProfileOpen((prev) => !prev);
    }
  };
  return (
    <div className="flex relative items-center gap-5 xl:gap-6">
      <Image
        src="/profile.png"
        alt="profile"
        width={21}
        height={21}
        className="cursor-pointer"
        onClick={handleProfile}
      />
      {isProfileOpen && (
        <div className="absolute top-10 left-0 z-50 w-[160px] py-4 px-3 rounded-sm bg-slate-100 text-slate-600 capitalize cursor-pointer transition-all duration-300 ease-in-out">
          <Link
            href="/"
            className="text-slate-500 capitalize cursor-pointer block w-full px-4 py-2 bg-slate-300 cursor-pointer hover:text-slate-800"
          >
            profile
          </Link>
          <Link
            href="/"
            className="text-slate-500 capitalize cursor-pointer block w-full px-4 py-2 hover:bg-slate-300 cursor-pointer hover:text-slate-800"
          >
            logout
          </Link>
        </div>
      )}
      <Image
        src="/notification.png"
        alt="notification"
        width={21}
        height={21}
        className="cursor-pointer"
      />
      <div className="relative">
        <Image
          src="/cart.png"
          alt="cart"
          width={21}
          height={21}
          className="cursor-pointer"
          onClick={() => setIsCartOpen((prev) => !prev)}
        />
        {isCartOpen && <Cart />}
        <span className="absolute -top-3 -right-2 w-5 h-5 bg-[#ff3d4f] flex items-center justify-center rounded-full p-2 text-xs font-medium cursor-pointer">
          2
        </span>
      </div>
    </div>
  );
}
