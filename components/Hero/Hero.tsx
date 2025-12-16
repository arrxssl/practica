import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/img.jpg"
          alt="Gardening"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="space-y-6">
            {/* Main Text */}
            <h1 className="text-[48px] sm:text-[64px] md:text-[80px] lg:text-[96px] font-bold text-white leading-tight">
              Amazing Discounts
              <br />
              on Garden Products!
            </h1>

            <Link
              href="#sale"
              className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold text-[20px] rounded-lg transition-colors"
              style={{ width: "218px", height: "58px" }}
            >
              Check out
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
