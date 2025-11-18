import { Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-gray-300 py-8 px-4">
      <div className="max-w-6xl mx-auto w-full text-center md:text-left">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-0 border-b border-neutral-700 pb-6">
          {/* Logo + opis */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Rent a car <span className="text-yellow-500">55</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mt-1">
              Premium iznajmljivanje vozila
            </p>
          </div>

          {/* Kontakt */}
          <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center justify-center md:justify-end gap-4">
            <a
              href="tel:068555555"
              aria-label="Pozovi 068 555 555"
              className="flex items-center gap-2 text-white text-sm sm:text-base hover:text-yellow-400"
            >
              <Phone size={18} />
              <span>068 555 555</span>
            </a>

            <a
              href="mailto:info@rentacar55.com"
              aria-label="Pošalji email na info@rentacar55.com"
              className="flex items-center gap-2 text-white text-sm sm:text-base hover:text-yellow-400"
            >
              <Mail size={18} />
              <span>info@rentacar55.com</span>
            </a>
          </div>
        </div>

        <div className="text-center text-gray-400 mt-6 text-sm sm:text-base">
          © 2025 Rent a car 55. Sva prava zadržana.
        </div>
      </div>
    </footer>
  );
}