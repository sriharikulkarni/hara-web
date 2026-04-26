import { products } from "@/data/products";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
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
            <Link href={`/product/${product.id}`} key={product.id}>
              <div
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full cursor-pointer"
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
                    <span className="text-indigo-600 font-medium group-hover:underline">
                      View Details &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="bg-white border-t border-gray-200 mt-20 py-8 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} QuickStore. All rights reserved.</p>
      </footer>
    </main>
  );
}
