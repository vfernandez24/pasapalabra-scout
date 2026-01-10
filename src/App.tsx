import { useState } from "react";
import Letra from "./components/Letra";

const RADIUS = 210;
const CENTER = 250;
const INNER_RADIUS = 150;

function App() {
  const [isFirstPage, setIsFirstPage] = useState<boolean>(true);
  const [endPage, setEndPage] = useState<boolean>(false);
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

  function getNextNoneLetterIndex(startIndex: number) {
    const total = letras.length;

    for (let i = 1; i <= total; i++) {
      const index = (startIndex + i) % total;
      if (letras[index].status === "none") {
        return index;
      }
    }

    return -1;
  }

  function changeLetterState(newStatus: "team1" | "team2" | "none") {
    const newLetras = letras.map((letra, index) =>
      index === selectedLetter ? { ...letra, status: newStatus } : letra
    );

    setLetras(newLetras);

    if (newStatus === "team1") {
      setRedCounter((prev) => prev + 1);
    } else if (newStatus === "team2") {
      setBlueCounter((prev) => prev + 1);
    }

    const nextIndex = getNextNoneLetterIndex(selectedLetter);

    if (nextIndex === -1 || redCounter + blueCounter === letras.length - 1) {
      setEndPage(true);
    } else {
      setSelectedLetter(nextIndex);
    }
  }

  return (
    <div
      className="bg-linear-210 from-blue-300 to-blue-900 h-screen w-screen flex items-center justify-evenly flex-col"
      id="container"
    >
      {/* PESTAÑA DE PERSONALIZACIÓN */}
      <div
        className={`${
          isFirstPage === true ? "flex" : "hidden"
        } rounded-xl absolute top-1/2 left-1/2 -translate-1/2 w-100 flex h-auto p-10 flex-col bg-white z-30`}
        id="personalizationPage"
      >
        <form
          className="w-full h-auto flex flex-col items-center justify-evenly"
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
        <div className="h-1/5 w-ful pt-5  flex items-center justify-center">
          <button
            className="w-auto h-auto py-3 cursor-pointer hover:scale-[1.1] duration-500 transition-all px-10 to-green-500 from-[#da9b26] bg-linear-120 rounded-xl text-xl text-white font-medium"
            onClick={() => {
              setIsFirstPage(false);
            }}
          >
            Empezar
          </button>
        </div>
      </div>

      {/* END PAGE */}
      {endPage && (
        <div
          id="endPage"
          className="rounded-xl absolute top-1/2 left-1/2 -translate-1/2 w-100 flex h-auto p-10 items-center justify-center flex-col gap-5 bg-white z-30"
        >
          <h1 className="text-2xl text-center font-bold text-[#439647] block padding-8">
            Fin de la partida
          </h1>
          <p className="text-lg text-center font-medium block padding-8">
            El equipo{" "}
            <samp
              className={`${
                redCounter > blueCounter ? "text-[#da9b26]" : "text-green-500"
              } font-bold text-xl`}
            >
              {redCounter < blueCounter ? groupNames.team2 : groupNames.team1}
            </samp>{" "}
            ha ganado con {redCounter < blueCounter ? blueCounter : redCounter}{" "}
            puntos.
          </p>
          <img src="/pasapalabra-scout/medalla-de-oro.png" className="w-1/2 h-auto" />
        </div>
      )}

      {/* OVERLAY */}
      <div
        className={`${
          isFirstPage || endPage ? "flex" : "hidden"
        } absolute top-0 left-0 z-20 w-screen h-screen bg-black opacity-70`}
        id="overlay"
      ></div>

      {/* CONTADORES */}
      <div
        id="contadorTeam1"
        className="absolute flex items-center justify-around top-10 gap-5 left-12 h-14 w-auto bg-[#da9b26] rounded-lg p-5"
      >
        <div className="h-11 flex items-center justify-center w-auto px-10 text-white text-lg font-semibold">
          {groupNames.team1}
        </div>
        <div className="h-11 items-center flex justify-center text-xl text-[#da9b26] font-bold w-11 px-10 bg-white rounded-lg">
          {redCounter}
        </div>
      </div>
      <div
        id="contadorTeam2"
        className="absolute flex items-center justify-around top-10 gap-5 right-12 h-14 w-auto bg-green-500 rounded-lg p-5"
      >
        <div className="h-11 items-center flex justify-center text-xl text-green-500 font-bold w-11 px-10 bg-white rounded-lg">
          {blueCounter}
        </div>
        <div className="h-11 flex items-center justify-center w-auto px-10 text-white text-lg font-semibold">
          {groupNames.team2}
        </div>
      </div>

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
        <button
          onClick={() => changeLetterState("team1")}
          className="min-w-1/5 px-8 h-2/3 rounded-lg cursor-pointer border-2 border-[#da9b26] hover:scale-[1.2] hover:bg-white hover:text-[#da9b26] transition-all font-semibold text-xl duration-500 bg-[#da9b26]"
        >
          {groupNames.team1}
        </button>
        <button
          onClick={() => changeLetterState("none")}
          className="min-w-1/5 px-8 h-2/3 rounded-lg cursor-pointer border-2 border-blue-500 hover:scale-[1.2] hover:bg-white hover:text-blue-500 transition-all font-semibold text-xl duration-500 bg-blue-500"
        >
          PASAPALABRA
        </button>
        <button
          onClick={() => changeLetterState("team2")}
          className="min-w-1/5 px-8 h-2/3 rounded-lg cursor-pointer border-2 border-green-500 hover:scale-[1.2] hover:bg-white hover:text-green-500 transition-all font-semibold text-xl duration-500 bg-green-500"
        >
          {groupNames.team2}
        </button>
      </div>
    </div>
  );
}

export default App;
