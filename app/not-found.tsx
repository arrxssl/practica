import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8 flex justify-center">
          <Image
            src="/404.jpg"
            alt="404 Page Not Found"
            width={600}
            height={400}
            className="object-contain"
            priority
          />
        </div>

        <h1 className="text-gray-900 font-bold text-[48px] sm:text-[56px] md:text-[64px] mb-4">
          Page Not Found
        </h1>

        <p className="text-gray-500 text-[20px] mb-8 max-w-md mx-auto">
          We&apos;re sorry, the page you requested could not be found. Please go back to the homepage.
        </p>

        <Link
          href="/"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold text-[20px] px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}

