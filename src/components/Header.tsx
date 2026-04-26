"use client";

import { ShoppingBag, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CheckoutButton from "./CheckoutButton";
import Image from "next/image";

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, removeFromCart, cartTotal, cartCount } = useCart();

  return (
    <>
      <header className="bg-white shadow-sm py-4 px-8 flex justify-between items-center sticky top-0 z-40">
        <Link href="/" className="text-2xl font-bold tracking-tight text-indigo-600 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6" />
          QuickStore
        </Link>
        <nav className="flex items-center space-x-6">
          <ul className="hidden md:flex space-x-6 font-medium text-gray-600">
            <li className="hover:text-indigo-600 cursor-pointer transition">Shop</li>
            <li className="hover:text-indigo-600 cursor-pointer transition">About</li>
          </ul>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-gray-600 hover:text-indigo-600 transition"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </header>

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50">
          <div className="bg-white w-full max-w-md h-full shadow-xl flex flex-col animate-in slide-in-from-right">
            <div className="p-6 flex justify-between items-center border-b">
              <h2 className="text-2xl font-bold">Shopping Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-gray-900">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b pb-4">
                      <div className="relative w-20 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h3>
                        <p className="text-indigo-600 font-bold">₹{item.price}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 text-sm hover:underline"
                          >
                            Remove
                          </button>
                          <div className="flex-1"></div>
                          <span className="text-sm font-medium text-gray-600">Qty: {item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-6 text-lg font-bold">
                <span>Total</span>
                <span>₹{cartTotal}</span>
              </div>
              <CheckoutButton amount={cartTotal} disabled={cart.length === 0} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
