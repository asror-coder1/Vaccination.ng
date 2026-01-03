import { useState, useEffect } from "react";
import asosiy from "./assets/unsplash_wnSEwHMhxho.svg";
import doctor from "./assets/doctor.svg";
import viruc from "./assets/viruc.svg";
import person1 from "./assets/Rectangle 9.svg";
import person2 from "./assets/person2.svg";
import person3 from "./assets/person3.svg";
import soat from "./assets/soat.svg";
import location from "./assets/location.svg";
import calendar from "./assets/calendar.svg";
import xavfsizlik from "./assets/xavfsizlik.svg";
import moderna from "./assets/Moderna_logo 1.svg";
import pfizer from "./assets/Pfizer_(2021) 1.svg";
import astrazensa from "./assets/yellow-logo-zeneca-pharmaceutical-industry-brand 1.svg";
import sinovac from "./assets/sinovac1336 1.svg";
import shield from "./assets/shield.svg";
import arrow from "./assets/arrow-right.svg";
import people from "./assets/peoples.svg";
import arrows2 from "./assets/arrows.svg";
import thermometr from "./assets/thermometer.svg";
import covid from "./assets/covid.svg";
import coronoviruc from "./assets/coronavirus-2996952-2495219.svg";
import kishi from "./assets/boshqotgan kishi.svg";

function App() {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // telefon number

  const [country, setCountry] = useState("uz"); // default 🇺🇿

  const countries = {
    uz: { flag: "🇺🇿", code: "+998", name: "Uzbekistan" },
    us: { flag: "🇺🇸", code: "+1", name: "USA" },
    ru: { flag: "🇷🇺", code: "+7", name: "Russia" },
  };

  return (
    <div className="bg-white dark:bg-black transition-colors duration-500 min-h-screen">
      {/* HEADER */}
      <header className="relative bg-gradient-to-r from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* LOGO */}
          <div className="text-xl sm:text-2xl md:text-3xl font-semibold relative z-20">
            Vaccination.ng
            <span className="absolute left-0 -bottom-1 w-10 md:w-16 h-[3px] bg-cyan-400 rounded"></span>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex">
            <ul className="flex gap-8 text-gray-300 text-lg">
              <li className="relative text-white cursor-pointer">
                Home
                <span className="absolute left-1/2 -bottom-3 w-2 h-2 bg-cyan-400 rounded-full -translate-x-1/2"></span>
              </li>
              <li className="hover:text-white cursor-pointer">Services</li>
              <li className="hover:text-white cursor-pointer">Schedule</li>
              <li className="hover:text-white cursor-pointer">Contact us</li>
            </ul>
          </nav>

          {/* RIGHT BUTTONS */}
          <div className="flex items-center gap-3 z-20">
            <button className="hidden sm:block px-5 md:px-7 py-2 md:py-3 rounded-2xl font-bold text-sm md:text-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 transition">
              Check Status
            </button>

            {/* DARK MODE */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`px-3 md:px-4 py-2 rounded-lg font-semibold transition ${
                isDark
                  ? "bg-yellow-400 text-black hover:bg-yellow-500"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              {isDark ? "Light" : "Dark"}
            </button>

            {/* HAMBURGER */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex flex-col gap-[5px] ml-2"
            >
              <span
                className={`w-6 h-[2px] bg-white transition ${
                  isOpen && "rotate-45 translate-y-[7px]"
                }`}
              ></span>
              <span
                className={`w-6 h-[2px] bg-white transition ${
                  isOpen && "opacity-0"
                }`}
              ></span>
              <span
                className={`w-6 h-[2px] bg-white transition ${
                  isOpen && "-rotate-45 -translate-y-[7px]"
                }`}
              ></span>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-gradient-to-b from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black transition-all duration-500 overflow-hidden ${
            isOpen ? "max-h-[300px] py-6" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col items-center gap-6 text-lg text-gray-300">
            <li className="text-white cursor-pointer">Home</li>
            <li className="cursor-pointer hover:text-white">Services</li>
            <li className="cursor-pointer hover:text-white">Schedule</li>
            <li className="cursor-pointer hover:text-white">Contact us</li>
          </ul>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-r from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT */}
          <div>
            <p className="text-cyan-400 text-base sm:text-lg md:text-2xl mb-4">
              Get Vaccinated. Boost your Immune System
            </p>

            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-6">
              COVID-19 Vaccination <br />
              Got Easier With, <br />
              <span className="text-cyan-400">Vaccination.ng</span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-md mb-6">
              Vaccination.ng will help you find the nearest centre for
              vaccination.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-cyan-400 px-6 py-3 rounded-2xl hover:bg-cyan-500 transition">
                Get Vaccine
              </button>
              <button className="border border-cyan-400 px-6 py-3 rounded-2xl hover:bg-cyan-400/20 transition">
                Help Centre
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            <img
              src={asosiy}
              className="rounded-2xl w-full max-w-md md:max-w-lg"
            />

            <div className="absolute -left-4 sm:-left-6 top-1/3 bg-white p-2 sm:p-3 rounded-xl shadow-lg">
              <img src={doctor} className="w-16 sm:w-24" />
            </div>

            <div className="absolute -right-4 sm:-right-6 top-1/4 bg-white p-2 sm:p-3 rounded-xl shadow-lg">
              <img src={viruc} className="w-16 sm:w-24" />
            </div>

            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 bg-[#C4C4C433] dark:bg-white/10 px-4 py-3 rounded-2xl flex gap-3 items-center">
              <div className="flex gap-2">
                <img src={person1} />
                <img src={person2} />
                <img src={person3} />
              </div>
              <span className="text-sm">
                <b>20+</b>
                <br />
                <span className="text-cyan-400">Specialists</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="bg-gradient-to-r from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black -mt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 text-gray-300 text-lg md:text-2xl">
            <span className="bg-cyan-400/20 p-2 rounded-full">
              <img src={soat} className="w-6" />
            </span>
            Schedule your Vaccination
          </div>

          <div className="mt-6 bg-[#C5C4C90D] dark:bg-white/10 rounded-2xl p-6 flex justify-center flex-col lg:flex-row gap-6 lg:gap-12 items-center">
            <Info icon={location} title="Location" value="Ikeja Lagos" />
            <Info icon={calendar} title="Date" value="29 February, 2022" />
            <Info icon={xavfsizlik} title="Vaccine" value="Moderna" />

            <button className="bg-[#17C2EC] px-10 py-4 rounded-2xl hover:bg-[#0da6e0] transition dark:text-white">
              Submit
            </button>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="bg-white dark:bg-black py-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-[30px]">
            <img src={moderna} className="h-8 md:h-10 dark:invert" />
            <img src={pfizer} className="h-8 md:h-10 dark:invert" />
            <img src={astrazensa} className="h-8 md:h-10 dark:invert" />
            <img src={sinovac} className="h-8 md:h-10 dark:invert" />
          </div>
        </div>
      </section>

      {/* -------------- Check ----------------- */}
      <div className="bg-gradient-to-r from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black text-white">
        <div className="mx-auto px-4 py-20 flex justify-center">
          <div
            className="
        w-full max-w-[1299px]
        bg-white/5
        backdrop-blur-xl
        rounded-3xl
        shadow-2xl
        p-6 md:p-10
        flex flex-col gap-6
      "
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-center">
              Check your COVID-19 result on our Database
            </h2>

            <form
              className="
          flex flex-col md:flex-row
          gap-4
          items-center
          justify-center
        "
            >
              <input
                type="text"
                placeholder="Okeowo"
                className="
            w-full md:w-[320px]
            px-4 py-3
            rounded-xl
            bg-transparent
            border border-cyan-400/50
            focus:border-cyan-400
            outline-none
            placeholder:text-white/60
            transition
          "
              />

              <input
                type="number"
                min="1"
                placeholder="NIK Number"
                className="
            w-full md:w-[260px]
            px-4 py-3
            rounded-xl
            bg-transparent
            border border-cyan-400/50
            focus:border-cyan-400
            outline-none
            placeholder:text-white/60
            transition
          "
              />
              <button
                type="submit"
                className=" w-full md:w-auto px-8 py-3  rounded-xl  border border-cyan-400/50 text-[#17C2EC] font-semibold hover:bg-cyan-300 active:scale-95 transition  shadow-lg dark:text-white dark:text-[20px]"
              >
                Check
              </button>
            </form>
            <div className="mt-8 flex justify-center px-4">
              <div
                className="
      w-full max-w-[1000px] h-[70px]
      bg-white/5
      backdrop-blur-lg
      rounded-2xl
      flex items-center justify-center
      text-center
      shadow-lg
    "
              >
                <h1 className="text-[#17C2EC] text-sm md:text-base font-medium dark:text-white">
                  Need a certificate for your COVID-19 result?
                  <span className="underline cursor-pointer ml-1">
                    Please click here
                  </span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------- Why get vaccinated -------------- */}

      <div className="bg-gradient-to-r from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black text-white -mt-16 pb-10">
        <div className="mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-[400px] justify-center py-5 text-center md:text-left">
            <h1 className="text-white text-[28px] sm:text-[36px] md:text-[47px] font-bold">
              Why get vaccinated <br /> today?
            </h1>
            <p className="text-[#FFFFFF80] text-[14px] sm:text-[16px] md:text-[18px]">
              Magna adipiscing at elit at ornare lectus nibh lorem. <br />
              Ac, sed ac lorem pellentesque vestibulum risus matti. <br />
              In molestie condimentum malesuada non.
            </p>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-[75px] px-2 sm:px-10 md:px-20">
            {/* Card 1 */}
            <div className="flex justify-center md:block">
              <div className="bg-[#C4C4C433] w-full sm:w-[450px] h-[auto] md:h-[498px] rounded-tl-[49px] rounded-tr-[150px] rounded-br-[49px] rounded-bl-[49px] mb-6 md:mb-0">
                <div className="rounded-[30px] bg-[#C4C4C41A] w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] flex justify-center items-center mt-[40px] mx-5 sm:mx-[39px]">
                  <img src={shield} alt="" className="w-[40px] sm:w-[60px]" />
                </div>
                <h3 className="text-[20px] sm:text-[23px] text-[#17C2EC] m-5 sm:m-[40px] font-semibold">
                  Protects your immune <br /> system against viruses
                </h3>
                <p className="text-[14px] sm:text-[17px] mx-5 sm:mx-[40px] mb-5">
                  Velit ut consectetur mauris, orci amet, <br /> faucibus. Sit
                  turpis fringilla ipsum pretium, <br /> dictum. Dolor eget vel
                  nulla lorem ac.
                </p>
                <div className="flex items-center mx-5 sm:mx-[40px] my-3 sm:my-[30px] gap-2 sm:gap-[6px]">
                  <h3 className="text-[#17C2EC] text-[16px] sm:text-[18px] font-bold cursor-pointer">
                    Read More
                  </h3>
                  <img
                    src={arrow}
                    alt=""
                    className="w-4 h-4 sm:w-auto sm:h-auto"
                  />
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-full sm:w-[350px] h-[auto] md:h-[350px] rounded-[50px] border-[3px] border-[#FFFFFF80] mt-6 md:mt-[170px] mx-auto md:mx-0">
              <img src={people} alt="" className="m-5 sm:m-[35px]" />
              <h3 className="mx-5 sm:mx-[35px] text-[20px] sm:text-[24px] font-bold">
                Minimize the spread <br /> of the Virus
              </h3>
              <div className="flex gap-2 sm:gap-[6px] items-center m-5 sm:m-[35px] mt-3 sm:mt-[40px]">
                <h3 className="font-bold text-[16px] sm:text-[18px] cursor-pointer">
                  Read More
                </h3>
                <img
                  src={arrows2}
                  alt=""
                  className="w-4 h-4 sm:w-auto sm:h-auto"
                />
              </div>
            </div>

            {/* Card 3 */}
            <div className="w-full sm:w-[350px] h-[auto] md:h-[350px] rounded-[50px] border-[3px] border-[#FFFFFF80] mt-6 md:mt-[170px] mx-auto md:mx-0">
              <div className="w-[60px] sm:w-[70px] h-[60px] sm:h-[70px] bg-[#C4C4C41A] rounded-[21px] flex items-center justify-center m-5 sm:m-[35px]">
                <img src={thermometr} alt="" className="w-6 sm:w-auto" />
              </div>
              <h3 className="mx-5 sm:mx-[35px] text-[20px] sm:text-[24px] font-bold">
                Protect yourself
              </h3>
              <div className="flex gap-2 sm:gap-[6px] items-center m-5 sm:m-[35px] mt-3 sm:mt-[40px]">
                <h3 className="font-bold text-[16px] sm:text-[18px] cursor-pointer">
                  Read More
                </h3>
                <img
                  src={arrows2}
                  alt=""
                  className="w-4 h-4 sm:w-auto sm:h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------- Covid -------------------------------- */}

      <section className="flex flex-col lg:flex-row gap-6 bg-gradient-to-b from-white to-blue-100 p-4 sm:p-6 lg:p-10 rounded-2xl shadow-xl max-w-6xl mx-auto dark:from-black dark:to-black dark:text-black">
        <div className="flex-1 p-4 sm:p-6 lg:p-10 flex flex-col">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
            Get your vaccine <br /> registration today
          </h1>
          <div className="mb-4 sm:mb-6 w-full">
            <label className="block font-semibold mb-1 sm:mb-2">
              Patient’s Full Name
            </label>
            <input
              type="text"
              placeholder="Full name"
              className="w-full p-2 sm:p-3 rounded-lg border border-gray-300 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div className="mb-4 sm:mb-6 w-full">
            <label className="block font-semibold mb-1 sm:mb-2">
              Mobile Number
            </label>
            <p className="text-gray-400 text-xs sm:text-sm mb-2">
              Notifications for appointment and reminders will be sent to this
              provided number
            </p>
            <div className="flex flex-col sm:flex-row gap-2 w-full">
              {/* Flag Display */}
              <div className="flex items-center justify-center px-3 sm:px-4 rounded-lg border border-gray-300 bg-gray-100 text-lg sm:text-xl">
                {countries[country].flag}
              </div>

              {/* Country Select */}
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="flex-shrink-0 p-2 sm:p-3 rounded-lg border border-gray-300 bg-gray-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
              >
                {Object.entries(countries).map(([key, { name }]) => (
                  <option key={key} value={key}>
                    {name}
                  </option>
                ))}
              </select>

              {/* Phone Input */}
              <input
                type="text"
                placeholder={`${countries[country].code} Phone number`}
                className="flex-1 p-2 sm:p-3 rounded-lg cursor-pointer border border-gray-300 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
              />

              {/* Verify Button */}
              <button className="px-4 sm:px-6 py-2 cursor-pointer sm:py-3 rounded-lg bg-sky-400 text-white font-semibold hover:bg-sky-500 transition text-sm sm:text-base flex-shrink-0">
                Verify
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button className="w-full p-2 sm:p-3 cursor-pointer mt-3 sm:mt-4 bg-sky-400 text-white font-semibold rounded-lg hover:bg-sky-500 transition text-sm sm:text-base">
            Submit
          </button>

          {/* Status Link */}
          <p className="mt-3 sm:mt-4 text-center text-gray-500 text-xs sm:text-sm">
            Already registered?{" "}
            <a href="#" className="text-sky-400 font-semibold">
              Check your status
            </a>
          </p>
        </div>

        {/* Card Section */}
        <img src={covid} alt="covid img" />
      </section>

      {/* ---------------   COVID-19 Symptoms --------------------------- */}
      <div className="bg-gradient-to-r from-[#0a0f3d] to-[#12195c] dark:from-black dark:to-black text-white -mt-16 pb-20">
        <div className="mx-auto px-4 mt-12 max-w-[1400px]">
          {/* Title */}
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mt-10">
              Covid-19 Prevention
            </h3>
            <h2 className="text-3xl sm:text-4xl mt-6">
              <span className="text-[#17C2EC]">COVID-19</span> Symptoms
            </h2>
            <p className="text-[#FFFFFF80] text-lg sm:text-xl mt-5 max-w-2xl mx-auto">
              Adipiscing nec etiam tortor elit quisque. Arcu aliquet convallis
              aenean eu velit. Mi vestibulum, ullamcorper venenatis imperdiet
              augue arcu donec neque.
            </p>
          </div>

          {/* Symptoms Section */}
          <div className="flex flex-col lg:flex-row justify-center gap-10 mt-20">
            {/* Left Column */}
            <div className="flex flex-col gap-10 items-center lg:items-start">
              <div className="flex items-center gap-[-70px]">
                <img
                  src={coronoviruc}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <button className="bg-[#C4C4C433] rounded-xl w-64 sm:w-72 h-16 sm:h-20 text-[#17C2EC] text-lg sm:text-xl ml-[-60px]">
                  High Fever
                </button>
              </div>
              <div className="flex items-center gap-[-70px]">
                <img
                  src={coronoviruc}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <button className="bg-[#C4C4C433] rounded-xl w-64 sm:w-72 h-16 sm:h-20 text-[#17C2EC] text-lg sm:text-xl ml-[-60px]">
                  Loss sense of smell
                </button>
              </div>
              <div className="flex items-center gap-[-70px]">
                <img
                  src={coronoviruc}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <button className="bg-[#C4C4C433] rounded-xl w-64 sm:w-72 h-16 sm:h-20 text-[#17C2EC] text-lg sm:text-xl ml-[-60px]">
                  Dry cough
                </button>
              </div>
            </div>

            {/* Center Image */}
            <div className="flex justify-center lg:mx-10">
              <img src={kishi} alt="" className="w-64 sm:w-80 md:w-96" />
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-10 items-center lg:items-end">
              <div className="flex items-center gap-[-70px] flex-row-reverse">
                <img
                  src={coronoviruc}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <button className="bg-[#C4C4C433] rounded-xl w-64 sm:w-72 h-16 sm:h-20 text-[#17C2EC] text-lg sm:text-xl mr-[-60px]">
                  Loss of sense of taste
                </button>
              </div>
              <div className="flex items-center gap-[-70px] flex-row-reverse">
                <img
                  src={coronoviruc}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <button className="bg-[#C4C4C433] rounded-xl w-64 sm:w-72 h-16 sm:h-20 text-[#17C2EC] text-lg sm:text-xl mr-[-60px]">
                  Difficulty Breathing
                </button>
              </div>
              <div className="flex items-center gap-[-70px] flex-row-reverse">
                <img
                  src={coronoviruc}
                  alt=""
                  className="w-24 h-24 sm:w-28 sm:h-28"
                />
                <button className="bg-[#C4C4C433] rounded-xl w-64 sm:w-72 h-16 sm:h-20 text-[#17C2EC] text-lg sm:text-xl mr-[-60px]">
                  Sore Throat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Info = ({ icon, title, value }) => (
  <div className="flex gap-4 items-center">
    <img src={icon} />
    <div>
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-white text-lg">{value}</h3>
    </div>
  </div>
);

export default App;
