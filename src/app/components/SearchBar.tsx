"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    if (!name.trim()) {
      console.log("input field are empty");
    } else {
      router.push(`/list?name=${name}`);
    }
  };
  return (
    <form
      className="flex items-center justify-between gap-4 bg-slate-100 border relative border-slate-100 flex-1"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="name"
        placeholder="search anything.."
        className="bg-transparent text-slate-400 normal-case font-light outline-none py-3 focus:right-1 ring-indigo-400 max-w-xl w-full flex-1 pr-8 px-4"
      />
      <button className="cursor-pointer">
        <Image
          src="/search.png"
          alt="search-btn"
          className="absolute top-1/2 right-4 transform -translate-y-1/2"
          width={16}
          height={16}
        />
      </button>
    </form>
  );
}
