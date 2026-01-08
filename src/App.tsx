import { useState } from "react";
import Letra from "./components/Letra";

const RADIUS = 210;
const CENTER = 250;
const INNER_RADIUS = 150;

function App() {
  const [isFirstPage, setIsFirstPage] = useState<boolean>(true);
  const [groupNames, setGroupNames] = useState<{
    team1: string;
    team2: string;
  }>({ team1: "Equipo 1", team2: "Equipo 2" });
  const [redCounter, setRedCounter] = useState<number>(0);
  const [blueCounter, setBlueCounter] = useState<number>(0);

  const [selectedLetter, setSelectedLetter] = useState<number>(0);

  const [letras, setLetras] = useState<
    { letter: string; status: "team1" | "team2" | "none" }[]
  >([
    { letter: "A", status: "none" },
    { letter: "B", status: "none" },
    { letter: "C", status: "none" },
    { letter: "D", status: "none" },
    { letter: "E", status: "none" },
    { letter: "F", status: "none" },
    { letter: "G", status: "none" },
    { letter: "H", status: "none" },
    { letter: "I", status: "none" },
    { letter: "J", status: "none" },
    { letter: "K", status: "none" },
    { letter: "L", status: "none" },
    { letter: "M", status: "none" },
    { letter: "N", status: "none" },
    { letter: "Ñ", status: "none" },
    { letter: "O", status: "none" },
    { letter: "P", status: "none" },
    { letter: "Q", status: "none" },
    { letter: "R", status: "none" },
    { letter: "S", status: "none" },
    { letter: "T", status: "none" },
    { letter: "U", status: "none" },
    { letter: "V", status: "none" },
    { letter: "W", status: "none" },
    { letter: "X", status: "none" },
    { letter: "Y", status: "none" },
    { letter: "Z", status: "none" },
  ]);

  function changeLetterState() {}
  return (
    <div
      className="bg-linear-210 from-blue-300 to-blue-900 h-screen w-screen flex items-center justify-evenly flex-col"
      id="container"
    >
      {/* PESTAÑA DE PERSONALIZACIÓN */}
      <div
        className={`${
          isFirstPage === true ? "flex" : "hidden"
        } rounded-xl absolute top-1/2 left-1/2 -translate-1/2 w-100 flex h-4/5 flex-col bg-white z-20`}
        id="personalizationPage"
      >
        <form
          className="w-full h-4/5 flex flex-col items-center justify-evenly"
          action=""
        >
          <h1 className="text-2xl text-center font-bold text-[#439647] block padding-8">
            Personalización de los equipos
          </h1>
          <label className="w-full h-auto flex flex-col items-center justify-evenly gap-5 py-5">
            <p className="text-lg font-medium block">
              Nombre del primer grupo:
            </p>
            <input
              onChange={(e) => {
                setGroupNames({
                  team1: e.target.value,
                  team2: groupNames.team2,
                });
              }}
              type="text"
              id="team2"
              placeholder="Equipo 1"
              className="w-4/5 h-11 bg-gray-200 rounded-md p-5 outline-none border-2 border-gray-200 focus:overline-none focus:bg-white focus:border-[#67c06c]"
            />
          </label>
          <label className="w-full h-auto flex flex-col items-center justify-evenly gap-5 py-5">
            <p className="text-lg font-medium block">
              Nombre del segundo grupo:
            </p>
            <input
              onChange={(e) => {
                setGroupNames({
                  team1: groupNames.team1,
                  team2: e.target.value,
                });
              }}
              type="text"
              id="team2"
              placeholder="Equipo 2"
              className="w-4/5 h-11 bg-gray-200 rounded-md p-5 outline-none border-2 border-gray-200 focus:overline-none focus:bg-white focus:border-[#67c06c]"
            />
          </label>
        </form>
        <div className="h-1/5 w-full flex items-center justify-center">
          <button
            className=""
            onClick={() => {
              setIsFirstPage(false);
            }}
          >
            Empezar
          </button>
        </div>
      </div>
      <div
        className={`${
          isFirstPage === true ? "flex" : "hidden"
        } absolute top-0 left-0 z-10 w-screen h-screen bg-black opacity-70`}
        id="overlay"
      ></div>

      {/* ROSCO */}
      <div
        id="rosco"
        className="w-125 h-125 relative bg-slate-900 rounded-full"
      >
        {/* CÍRCULO CENTRAL */}
        <div
          className="absolute rounded-full bg-slate-800 border-4 border-white flex items-center justify-center z-10"
          style={{
            width: `${INNER_RADIUS * 2}px`,
            height: `${INNER_RADIUS * 2}px`,
            left: `${CENTER - INNER_RADIUS}px`,
            top: `${CENTER - INNER_RADIUS}px`,
          }}
        >
          <span className="text-white font-bold text-9xl select-none">
            {letras[selectedLetter]?.letter}
          </span>
        </div>

        {/* LETRAS DEL ROSCO */}
        {letras.map((letra, index) => {
          const angle = (360 / letras.length) * index - 90;
          return (
            <Letra
              key={letra.letter}
              char={letra.letter}
              angle={angle}
              isSelected={selectedLetter === index}
              status={letra.status}
              CENTER={CENTER}
              RADIUS={RADIUS}
            />
          );
        })}
      </div>

      {/* BOTONES */}
      <div
        id="buttons"
        className="w-1/2 h-24 flex items-center justify-between"
      >
        <button className="min-w-1/5 px-5 h-2/3 rounded-lg cursor-pointer border-2 border-[#da9b26] hover:scale-[1.2] hover:bg-white hover:text-[#da9b26] transition-all font-semibold text-xl duration-500 bg-[#da9b26]">
          {groupNames.team1}
        </button>
        <button className="min-w-1/5 px-5 h-2/3 rounded-lg cursor-pointer border-2 border-blue-500 hover:scale-[1.2] hover:bg-white hover:text-blue-500 transition-all font-semibold text-xl duration-500 bg-blue-500">
          PASAPALABRA
        </button>
        <button className="min-w-1/5 px-5 h-2/3 rounded-lg cursor-pointer border-2 border-green-500 hover:scale-[1.2] hover:bg-white hover:text-green-500 transition-all font-semibold text-xl duration-500 bg-green-500">
          {groupNames.team2}
        </button>
      </div>
    </div>
  );
}

export default App;
