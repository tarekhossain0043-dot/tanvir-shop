"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Cart() {
  const cartItems = false;
  return (
    <div className="bg-slate-50 absolute top-[55px] right-0 p-3 shadow-sm rounded-md w-[530px]">
      <div className="w-full h-full">
        {/* head */}
        <div className="flex items-center justify-between">
          <span className="text-sm capitalize text-slate-700">
            shopping cart
          </span>
          <Image
            src="/x.png"
            alt="cross"
            width={10}
            height={10}
            className="cursor-pointer"
          />
        </div>
        <hr className="border-b border-b-slate-200 my-3" />
        {!cartItems ? (
          <div className="text-slate-700 text-center flex items-center justify-center gap-6">
            <Image
              src="https://media.istockphoto.com/id/1280385511/photo/colorful-background.jpg?s=612x612&w=0&k=20&c=kj0PRQlgvWLzA1-1me6iZp5mlwsZhC4QlcvIEb1J1bs="
              alt="cart"
              width={50}
              height={50}
            />
            <span className="text-sm text-center">Cart is empty</span>
          </div>
        ) : (
          // {
          //   /* middle */
          // }
          <div>
            <div className="flex-1">
              {/* all product */}
              <div className="flex-1 max-h-[150px] overflow-y-auto">
                {/* single product */}
                <div className="flex items-center last-of-type:border-b-0 last-of-type:mb-0 border-b pb-5 pt-1.5 mb-5 border-b-slate-300 justify-between gap-5">
                  <div className="py-5 px-3.5 flex items-center justify-center bg-slate-200 rounded-md">
                    <Image
                      src="/product.png"
                      alt="product"
                      width={90}
                      height={90}
                    />
                  </div>
                  {/* prodcut desc */}
                  <div className="product-desc flex-1">
                    {/* head */}
                    <div className="flex items-center mb-1.5 justify-between gap-3">
                      <h5 className="mb-0 leading-7 text-sm font-medium capitalize transition-all duration-300 ease-linear hover:text-slate-800 text-slate-600 cursor-pointer">
                        macBook air 13.6 &quot laptop
                      </h5>
                      <span className="text-slate-900 font-bold">
                        $1,199.00
                      </span>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-[#e4f7e9] text-[#2ca34c] capitalize text-center">
                      in stock
                    </span>
                    <div className="flex items-center mt-1.5 gap-2">
                      <span className="w-4 h-4 rounded-full overflow-hidden bg-gray-400 relative after:absolute top-0 left-0 after:w-full after:w-1/2 after:bg-gray-800 after:content-[''] "></span>
                      <p className="mb-0 text-sm capitalize font-light">
                        space gray
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                          <Image
                            src="/x.png"
                            alt="product-delete"
                            width={10}
                            height={10}
                          />
                          <span className="text-slate-400 text-xs capitalize">
                            remove
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Image
                            src="/skrill.png"
                            alt="product-delete"
                            width={10}
                            height={10}
                          />
                          <span className="text-slate-400 text-xs capitalize">
                            save for later
                          </span>
                        </div>
                      </div>
                      <div className="border border-slate-300 rounded-sm">
                        <button className="px-2 border-r border-r-slate-300">
                          -
                        </button>
                        <button className="px-2 border-r border-r-slate-300">
                          1
                        </button>
                        <button className="px-2">+</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single product */}
                <div className="flex items-center border-b pb-5 mb-5 border-b-slate-300 justify-between gap-5">
                  <div className="py-5 px-3.5 flex items-center justify-center bg-slate-200 rounded-md">
                    <Image
                      src="/product.png"
                      alt="product"
                      width={90}
                      height={90}
                    />
                  </div>
                  {/* prodcut desc */}
                  <div className="product-desc flex-1">
                    {/* head */}
                    <div className="flex items-center mb-1.5 justify-between gap-3">
                      <h5 className="mb-0 leading-7 text-sm font-medium capitalize transition-all duration-300 ease-linear hover:text-slate-800 text-slate-600 cursor-pointer">
                        macBook air 13.6 &quot laptop
                      </h5>
                      <span className="text-slate-900 font-bold">
                        $1,199.00
                      </span>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-[#e4f7e9] text-[#2ca34c] capitalize text-center">
                      in stock
                    </span>
                    <div className="flex items-center mt-1.5 gap-2">
                      <span className="w-4 h-4 rounded-full overflow-hidden bg-gray-400 relative after:absolute top-0 left-0 after:w-full after:w-1/2 after:bg-gray-800 after:content-[''] "></span>
                      <p className="mb-0 text-sm capitalize font-light">
                        space gray
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                          <Image
                            src="/x.png"
                            alt="product-delete"
                            width={10}
                            height={10}
                          />
                          <span className="text-slate-400 text-xs capitalize">
                            remove
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Image
                            src="/skrill.png"
                            alt="product-delete"
                            width={10}
                            height={10}
                          />
                          <span className="text-slate-400 text-xs capitalize">
                            save for later
                          </span>
                        </div>
                      </div>
                      <div className="border border-slate-300 rounded-sm">
                        <button className="px-2 border-r border-r-slate-300">
                          -
                        </button>
                        <button className="px-2 border-r border-r-slate-300">
                          1
                        </button>
                        <button className="px-2">+</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single product */}
                <div className="flex items-center border-b pb-5 mb-5 border-b-slate-300 justify-between gap-5">
                  <div className="py-5 px-3.5 flex items-center justify-center bg-slate-200 rounded-md">
                    <Image
                      src="/product.png"
                      alt="product"
                      width={90}
                      height={90}
                    />
                  </div>
                  {/* prodcut desc */}
                  <div className="product-desc flex-1">
                    {/* head */}
                    <div className="flex items-center mb-1.5 justify-between gap-3">
                      <h5 className="mb-0 leading-7 text-sm font-medium capitalize transition-all duration-300 ease-linear hover:text-slate-800 text-slate-600 cursor-pointer">
                        macBook air 13.6 &quot laptop
                      </h5>
                      <span className="text-slate-900 font-bold">
                        $1,199.00
                      </span>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-[#e4f7e9] text-[#2ca34c] capitalize text-center">
                      in stock
                    </span>
                    <div className="flex items-center mt-1.5 gap-2">
                      <span className="w-4 h-4 rounded-full overflow-hidden bg-gray-400 relative after:absolute top-0 left-0 after:w-full after:w-1/2 after:bg-gray-800 after:content-[''] "></span>
                      <p className="mb-0 text-sm capitalize font-light">
                        space gray
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                          <Image
                            src="/x.png"
                            alt="product-delete"
                            width={10}
                            height={10}
                          />
                          <span className="text-slate-400 text-xs capitalize">
                            remove
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Image
                            src="/skrill.png"
                            alt="product-delete"
                            width={10}
                            height={10}
                          />
                          <span className="text-slate-400 text-xs capitalize">
                            save for later
                          </span>
                        </div>
                      </div>
                      <div className="border border-slate-300 rounded-sm">
                        <button className="px-2 border-r border-r-slate-300">
                          -
                        </button>
                        <button className="px-2 border-r border-r-slate-300">
                          1
                        </button>
                        <button className="px-2">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* sub-total */}
            <ul className="pb-4 border-b border-t pt-4 border-slate-300">
              <li className="flex items-center justify-between pb-1.5">
                <span className="text-slate-400 capitalize">subtotal</span>
                <span className="text-slate-400 capitalize">$1,697.00</span>
              </li>
              <li className="flex pb-1.5 items-center justify-between">
                <span className="text-slate-400 capitalize">shipping</span>
                <span className="text-slate-400 capitalize">$16.00</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-slate-400 uppercase">VAT(20%)</span>
                <span className="text-slate-400 capitalize">$339.40</span>
              </li>
            </ul>
            <div className="flex items-center justify-between py-4">
              <span className="text-slate-900 font-semibold text-xl">
                total
              </span>
              <span className="text-slate-900 font-semibold text-xl">
                $2,052.40
              </span>
            </div>
            <div className="flex items-center justify-center gap-6">
              <Link
                href="/cart-details"
                className="px-6 py-3 bg-blue-300 rounded-md text-sm capitalize cursor-pointer transition-all duration-500 ease-out hover:bg-blue-600"
              >
                view cart
              </Link>
              <Link
                href="/checkout"
                className="px-6 py-3 bg-gray-400 rounded-md text-sm capitalize cursor-pointer transition-all duration-500 ease-out hover:bg-gray-600"
              >
                proced to checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
