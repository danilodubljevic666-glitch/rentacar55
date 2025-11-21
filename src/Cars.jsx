// ...existing code...
import React from "react";
import citroen from "./imgs/citroen c3 .jpg";
import citroenc4 from "./imgs/citroenc4.jpg";
import pezo from "./imgs/pezo.jpg";
import reno from "./imgs/reno senik.jpg";
import opel from "./imgs/opel corsa.jpg"; 
import renoMegane from "./imgs/reno megan.jpg";
import picasso from "./imgs/citroen picasso.jpg";
import SeatToledo from "./imgs/Seat Toledo.jpg";
import OpelCorsa from "./imgs/OpelCorsa.jpg";
import RenaultScenicRed from "./imgs/RenaultScenicRed.jpg";
import TouranGray from "./imgs/vw touran.jpg";
import citroenwhite from "./imgs/citroen c3 white.jpg";
import CMAX from "./imgs/CMAX.jpg";
import peugeot308 from "./imgs/peugeot308darkgray.jpg";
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
    name: "Peugeot 308",
    price: 29.99,
    img: pezo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Renault Scenic",
    price: 39.99,
    img: reno,
    seats: 5,
    gearbox: "Automatik",
    fuel: "Dizel",
    description: "Savršena kombinacija elegancije i performansi"
  },
  {
    name: "Opel Corsa",
    price: 24.99,
    img: opel,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Moderna tehnologija sa premium performansama"
  },
  {
    name: "Renault Megane",
    price: 39.99,
    img: renoMegane,
    seats: 7,
    gearbox: "Manuelni",
    fuel: "Dizel",
    description: "Luksuzni SUV za sve terene i prilike lorem lorem lorem lorem lorem"
  },
   {
    name: "Citroen C4 Picasso",
    price: 49.99,
    img: picasso,
    seats: 5,
    gearbox: "Automatik",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
   {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Opel Corsa",
    price: 29.99,
    img: OpelCorsa,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Renault Scenic",
    price: 39.99,
    img: RenaultScenicRed,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Volkswagen Touran",
    price: 29.99,
    img: TouranGray,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Renault Megane",
    price: 34.99,
    img: renoMegane,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Citroen C3",
    price: 39.99,
    img: citroenwhite,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Ford C-Max",
    price: 29.99,
    img: CMAX,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Volkswagen Touran",
    price: 34.99,
    img: TouranGray,
    seats: 5,
    gearbox: "Automatik",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Peugeot 308",
    price: 29.99,
    img: peugeot308,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  {
    name: "Seat Toledo",
    price: 39.99,
    img: SeatToledo,
    seats: 5,
    gearbox: "Manuelni",
    fuel: "Benzin",
    description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
  },
  
];
return(

    <>
        <div className="bg-black/60 w-full h-fit flex flex-col  items-center
         justify-center mt-0 pt-10" id="cars">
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