import { products } from "@/data/products";
import CheckoutButton from "@/components/CheckoutButton";
import { ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm py-4 px-8 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold tracking-tight text-indigo-600 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6" />
          QuickStore
        </h1>
        <nav>
          <ul className="flex space-x-6 font-medium text-gray-600">
            <li className="hover:text-indigo-600 cursor-pointer transition">Shop</li>
            <li className="hover:text-indigo-600 cursor-pointer transition">About</li>
            <li className="hover:text-indigo-600 cursor-pointer transition">Contact</li>
          </ul>
        </nav>
      </header>

      <section className="max-w-7xl mx-auto py-12 px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
            Curated Products, Just For You
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Discover our latest collection of premium items. High quality meets affordability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h3>
                <p className="text-gray-500 mb-6 flex-grow">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-2xl font-extrabold text-gray-900">
                    ₹{product.price}
                  </span>
                  <CheckoutButton product={product} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-white border-t border-gray-200 mt-20 py-8 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} QuickStore. All rights reserved.</p>
      </footer>
    </main>
  );
}
