import { products } from "@/data/products";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-16 px-8 flex flex-col md:flex-row gap-16">
        <div className="md:w-1/2 relative h-[500px] bg-gray-100 rounded-2xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="md:w-1/2 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
            {product.name}
          </h1>
          <p className="text-2xl text-indigo-600 font-bold mb-8">₹{product.price}</p>
          <div className="prose prose-lg text-gray-500 mb-10">
            <p>{product.description}</p>
            <p className="mt-4">
              Detailed descriptions, specifications, and more images would go here once connected to Sanity.io.
            </p>
          </div>
          <div className="mt-auto">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}
