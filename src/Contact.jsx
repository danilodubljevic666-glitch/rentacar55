import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-black/60 py-20 flex flex-col items-center px-4 " id="contact">
      {/* Title */}
      <h1 className="text-5xl font-bold text-yellow-500 text-center">
        Kontaktirajte nas
      </h1>
      <p className="text-gray-300 mt-3 text-center text-lg">
        Spremni smo odgovoriti na sva vaša pitanja i pomoći vam da rezervišete savršeno vozilo
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-14 max-w-5xl w-full ">

        {/* Telefon */}
        <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-6 flex gap-4 transform transition-transform duration-300 hover:scale-102 hover:border-yellow-500">
          <div className="bg-yellow-600/20 p-5 rounded-xl flex items-center justify-center">
            <Phone className="text-yellow-500" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Telefon</h2>
            <p className="text-yellow-500 text-lg">068 555 555</p>
            <p className="text-gray-400 text-sm">Pozovite nas bilo kada</p>
          </div>
        </div>

        {/* Email */}
        <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-6 flex gap-4 transform transition-transform duration-300 hover:scale-102 hover:border-yellow-500">
          <div className="bg-yellow-600/20 p-5 rounded-xl flex items-center justify-center">
            <Mail className="text-yellow-500" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Email</h2>
            <p className="text-yellow-500 text-lg">info@rentacar55.com</p>
            <p className="text-gray-400 text-sm">Pošaljite nam email</p>
          </div>
        </div>

        {/* Lokacija */}
        <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-6 flex gap-4 transform transition-transform duration-300 hover:scale-102 hover:border-yellow-500">
          <div className="bg-yellow-600/20 p-5 rounded-xl flex items-center justify-center">
            <MapPin className="text-yellow-500" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Lokacija</h2>
            <p className="text-yellow-500 text-lg">Crna Gora - Nikšić</p>
            <p className="text-gray-400 text-sm">Preuzimanje pri dolasku</p>
          </div>
        </div>

        {/* Radno vrijeme */}
        <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-6 flex gap-4 transform transition-transform duration-300 hover:scale-102 hover:border-yellow-500">
          <div className="bg-yellow-600/20 p-5 rounded-xl flex items-center justify-center">
            <Clock className="text-yellow-500" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Radno vrijeme</h2>
            <p className="text-yellow-500 text-lg">24/7 - Non-stop</p>
            <p className="text-gray-400 text-sm">Uvijek dostupni</p>
          </div>
        </div>
      </div>

      {/* Owner Box */}
      <div className="bg-yellow-500 text-black rounded-xl mt-12 p-10 max-w-4xl w-full text-center">
        <h2 className="text-4xl font-bold">Marko Vilotijević</h2>
        <p className="text-2xl">Vlasnik - Rent a car 55</p>

        <div className="flex items-center justify-center gap-2 mt-4">
  <a
    href="tel:068555555"
    aria-label="Pozovi 068 555 555"
    className="flex items-center gap-2 text-black no-underline hover:underline focus:outline-none"
  >
    <Phone size={22} />
    <span className="text-xl font-semibold">068 555 555</span>
  </a>
   <a
    href="tel:068555535"
    aria-label="Pozovi 068 555 555"
    className="flex items-center gap-2 text-black no-underline hover:underline focus:outline-none"
  >
    <Phone size={22} />
    <span className="text-xl font-semibold">068 555 535</span>
  </a>
</div>
      </div>
      
    </div>
  );
}
