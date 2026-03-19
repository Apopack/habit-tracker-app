import { Link } from "wouter";
import { Plane } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 text-center">
      <Plane size={48} className="text-gray-300 mb-4" />
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Lost in the Terminal?</h1>
      <p className="text-sm text-gray-500 mb-6">This page doesn't exist. Let's get you back on track.</p>
      <Link href="/">
        <button className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-semibold">
          Back to Dashboard
        </button>
      </Link>
    </div>
  );
}
