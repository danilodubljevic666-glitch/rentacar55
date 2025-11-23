import React, { useState, useRef, useEffect } from "react";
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
import golf5 from "./imgs/golf5plus.jpg";
import turanBijeli from "./imgs/turan bijeli.jpg";
import golf5sivi from "./imgs/golf5sivi.jpg";
import seatIbiza from "./imgs/seat ibiza.jpg";
import renomegansivi from "./imgs/renomegansivi.jpg";
import citroenc4misboja from "./imgs/citroenc4misboja.jpg";

function Cars(){
  const [sortOption, setSortOption] = useState("Default");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const carsData = [
    {
      name: "Citroen C3",
      price: 39.99,
      img:citroen,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Citroen C4",
      price: 49.99,
      img:citroenc4,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Peugeot 308",
      price: 29.99,
      img: pezo,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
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
      fuel: "Dizel",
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
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Seat Toledo",
      price: 39.99,
      img: SeatToledo,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Opel Corsa",
      price: 29.99,
      img: OpelCorsa,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Renault Scenic",
      price: 39.99,
      img: RenaultScenicRed,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Volkswagen Touran",
      price: 29.99,
      img: TouranGray,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Renault Megane",
      price: 34.99,
      img: renoMegane,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Citroen C3",
      price: 39.99,
      img: citroenwhite,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Ford C-Max",
      price: 29.99,
      img: CMAX,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Volkswagen Touran",
      price: 34.99,
      img: TouranGray,
      seats: 5,
      gearbox: "Automatik",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Peugeot 308",
      price: 29.99,
      img: peugeot308,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Golf 5 plus",
      price: 24.99,
      img: golf5,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Volswagen Touran",
      price: 49.99,
      img: turanBijeli,
      seats: 5,
      gearbox: "Automatik",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Golf 5 plus",
      price: 39.99,
      img: golf5sivi,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Seat Ibiza",
      price: 24.99,
      img: seatIbiza,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Renault Megane",
      price: 34.99,
      img: renomegansivi,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
    {
      name: "Citroen C4",
      price: 49.99,
      img: citroenc4misboja,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel  ",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
     {
      name: "Citroen C4",
      price: 49.99,
      img:citroenc4,
      seats: 5,
      gearbox: "Manuelni",
      fuel: "Dizel",
      description: "Vrhunski luksuz i udobnost za najzahtjevnije klijente"
    },
  ];

// Sortiraj vozila
const getSortedCars = () => {
  let sorted = [...carsData];
  
  if (sortOption === "Automatik") {
    sorted = sorted.filter(car => car.gearbox === "Automatik");
  } else if (sortOption === "Manuelni") {
    sorted = sorted.filter(car => car.gearbox === "Manuelni");
  } else if (sortOption === "Price-High") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortOption === "Price-Low") {
    sorted.sort((a, b) => a.price - b.price);
  }
  
  return sorted;
};
// ...existing code...

  const cars = getSortedCars();

  // Zatvori dropdown kada se klikne van njega
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return(
    <>
      <div className="bg-black/60 w-full h-fit flex flex-col items-center justify-center mt-0 pt-10" id="cars">
        <div className="flex flex-col items-center justify-center gap-3 text-center px-4 mt-10">
          <h1 className="font-bold text-white text-4xl sm:text-5xl md:text-6xl">
            Naša <span className="text-yellow-600">vozila</span>
          </h1>
          <p className="font-bold text-white text-lg sm:text-2xl">Vozila za sigurno i kvalitetno iskustvo</p>
        </div>

        {/* Sort Dropdown */}
        <div className="relative mt-8 mb-6 w-full px-4 flex justify-center mb-10" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded-lg transition flex items-center gap-2"
          >
            Sortiraj: {sortOption}
            <span className={`transform transition ${isDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full mt-2 bg-neutral-800 border border-yellow-500 rounded-lg shadow-lg w-48 z-10">
              <button
                onClick={() => {
                  setSortOption("Default");
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-white hover:bg-yellow-500 hover:text-black transition"
              >
                Podrazumjevano
              </button>
                 <button
                onClick={() => {
                  setSortOption("Automatik");
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-white hover:bg-yellow-500 hover:text-black transition border-t border-neutral-700"
              >
                Samo Automatik
              </button>
              <button
                onClick={() => {
                  setSortOption("Manuelni");
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-white hover:bg-yellow-500 hover:text-black transition border-t border-neutral-700"
              >
                Samo Manuelni
              </button>
              <button
                onClick={() => {
                  setSortOption("Price-High");
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-white hover:bg-yellow-500 hover:text-black transition border-t border-neutral-700"
              >
                Cijena: Najviša → Najniža
              </button>
              <button
                onClick={() => {
                  setSortOption("Price-Low");
                  setIsDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-white hover:bg-yellow-500 hover:text-black transition border-t border-neutral-700"
              >
                Cijena: Najniža → Najviša
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 max-w-7xl w-full pb-10">
          {cars.map((car, index) => (
            <div
              key={index}
              className="bg-black/20 rounded-xl overflow-hidden shadow-lg border border-gray-800 transform transition-transform duration-300 hover:scale-105"
            >
              <div className="relative">
                <img
                  src={car.img}
                  alt={car.name}
                  className="w-full h-48 sm:h-56 object-cover"
                />
                <span className="absolute top-3 right-3 bg-yellow-400 text-black font-semibold px-3 py-1 rounded-full text-xs sm:text-sm">
                  {car.price}€/dan
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <h2 className="text-lg sm:text-xl font-bold text-white">{car.name}</h2>
                <p className="text-gray-400 mt-2 text-sm">{car.description}</p>

                <div className="flex items-center gap-4 text-gray-300 mt-4 text-xs sm:text-sm flex-wrap">
                  <span className="flex items-center gap-1">👤 {car.seats}</span>
                  <span className="flex items-center gap-1">⚙️ {car.gearbox}</span>
                  <span className="flex items-center gap-1">⛽ {car.fuel}</span>
                </div>

                <button className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg mt-5 hover:bg-yellow-500 transition text-sm">
                  <a href="#contact">Rezerviši</a>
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