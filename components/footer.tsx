import Image from "next/image";
import { Map } from "./map";

export function Footer() {
  return (
    <footer className="w-full bg-white py-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[64px] font-bold text-gray-900 mb-8">Contact</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-[20px] font-medium text-gray-600 mb-2">
              Phone
            </h3>
            <p className="text-[20px] font-semibold text-gray-900">
              +7 (499) 350-66-04
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-[20px] font-medium text-gray-600 mb-2">
              Socials
            </h3>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/inst.svg"
                  alt="Instagram"
                  width={44}
                  height={44}
                />
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/whats.svg"
                  alt="WhatsApp"
                  width={44}
                  height={44}
                />
              </a>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-[20px] font-medium text-gray-600 mb-2">
              Address
            </h3>
            <p className="text-[20px] font-semibold text-gray-900">
              Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-[20px] font-medium text-gray-600 mb-2">
              Working Hours
            </h3>
            <p className="text-[20px] font-semibold text-gray-900">
              24 hours a day
            </p>
          </div>
        </div>
        <Map />
      </div>
    </footer>
  );
}
