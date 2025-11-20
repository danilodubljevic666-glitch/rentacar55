// ...existing code...
import React from "react";
import citroen from "./imgs/citroenc3.jpg";
import citroenc4 from "./imgs/citroenc4.jpg";
function Cars(){
const cars = [
  {
    name: "Citroen C3",
    price: 39.99,
    img:citroen,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
   {
    name: "Citroen C4",
    price: 49.99,
    img:citroenc4,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
   {
    name: "Mercedes-Benz S-Class",
    price: 150,
    img: "/imags/mercedes.jpg",
    seats: 5,
    gearbox: "Automatik",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "BMW 7 Series",
    price: 145,
    img: "/imags/bmw7.jpg",
    seats: 5,
    gearbox: "Automatik",
    fuel: "Dizel",
    description: "Savršena kombinacija elegancije i performansi"
  },
  {
    name: "Audi A8",
    price: 140,
    img: "/imags/audiA8.jpg",
    seats: 5,
    gearbox: "Automatik",
    fuel: "Benzin",
    description: "Moderna tehnologija sa premium performansama"
  },
  {
    name: "Range Rover",
    price: 160,
    img: "/imags/rangerover.jpg",
    seats: 7,
    gearbox: "Automatik",
    fuel: "Dizel",
    description: "Luksuzni SUV za sve terene i prilike lorem lorem lorem lorem lorem"
  },
   {
    name: "Mercedes-Benz S-Class",
    price: 150,
    img: "/imags/mercedes.jpg",
    seats: 5,
    gearbox: "Automatik",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
   {
    name: "Mercedes-Benz S-Class",
    price: 150,
    img: "/imags/mercedes.jpg",
    seats: 5,
    gearbox: "Automatik",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
];
return(

    <>
        <div className="bg-black/60 w-full h-fit flex flex-col  items-center
         justify-center mt-0">
                <div className="flex flex-col items-center justify-center gap-3 text-center px-4 mt-10">
                    <h1 className="font-bold text-white text-6xl">Naša <span className="text-yellow-600">vozila</span></h1>
                    <p className="font-bold text-white text-2xl">Premium vozila za nezaboravno iskustvo vožnje</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-30 mr-10 ml-10">
  {cars.map((car, index) => (
    <div
      key={index}
      className="bg-black/20 rounded-xl overflow-hidden shadow-lg border border-gray-800 transform transition-transform duration-300 hover:scale-102"
    >
      <div className="relative">
        <img
          src={car.img}
          alt={car.name}
          className="w-full h-56 object-cover"
        />
        <span className="absolute top-3 right-3 bg-yellow-400 text-black font-semibold px-3 py-1 rounded-full text-sm">
          {car.price}€/dan
        </span>
      </div>

      <div className="p-5">
        <h2 className="text-xl font-bold text-white">{car.name}</h2>
        <p className="text-gray-400 mt-2">{car.description}</p>

        <div className="flex items-center gap-4 text-gray-300 mt-4 text-sm">
          <span className="flex items-center gap-1">👤 {car.seats}</span>
          <span className="flex items-center gap-1">⚙️ {car.gearbox}</span>
          <span className="flex items-center gap-1">⛽ {car.fuel}</span>
        </div>

        <button className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg mt-5 hover:bg-yellow-500 transition">
          Rezerviši
        </button>
      </div>
    </div>
  ))}
</div>
        </div>
    
    
    </>
)



}

export default Cars;
// ...existing code...