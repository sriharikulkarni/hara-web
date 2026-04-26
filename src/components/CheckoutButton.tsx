"use client";

import { useState } from "react";

export default function CheckoutButton({ amount, disabled }: { amount: number; disabled?: boolean }) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (amount <= 0) return;
    setLoading(true);

    try {
      // 1. Load Razorpay script
      const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        setLoading(false);
        return;
      }

      // 2. Fetch an order ID from our Next.js backend
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
      });
      const data = await response.json();
      
      if (!response.ok) {
        alert("Could not create order. Check console for details.");
        console.error(data.error);
        setLoading(false);
        return;
      }

      // 3. Initialize Razorpay options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_Si99oP6ySSUkGP",
        amount: amount * 100,
        currency: "INR",
        name: "QuickStore",
        description: `Order Total: ₹${amount}`,
        image: "https://your-logo-url.com/logo.png",
        order_id: data.order.id, // Using the order ID we just generated securely
        handler: async function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
          // 4. Verify payment on the backend
          const verifyRes = await fetch('/api/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response)
          });
          
          if (verifyRes.ok) {
            alert(`Payment Successful & Verified! Payment ID: ${response.razorpay_payment_id}`);
            // Typically clear cart here by dispatching event or callback
            window.location.href = "/";
          } else {
            alert("Payment verification failed!");
          }
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#4f46e5", // Indigo-600 to match theme
        },
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading || disabled || amount <= 0}
      className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex justify-center items-center gap-2"
    >
      {loading ? "Processing..." : `Checkout (₹${amount})`}
    </button>
  );
}

// Utility to load external scripts dynamically
function loadScript(src: string) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
