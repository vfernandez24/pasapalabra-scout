import { useMemo } from "react";

export default function Letra({
  char,
  angle,
  CENTER,
  RADIUS,
  status,
  isSelected,
}: {
  char: string;
  angle: number;
  CENTER: number;
  RADIUS: number;
  status: "team1" | "team2" | "none";
  isSelected: boolean;
}) {
  const rad = (angle * Math.PI) / 180;

  const x = CENTER + RADIUS * Math.cos(rad) - 20;
  const y = CENTER + RADIUS * Math.sin(rad) - 20;

  const extraStyles = (() => {
    let bg = "bg-blue-500";

    switch (status) {
      case "team1":
        bg = "bg-[#da9b26]";
        break;
      case "team2":
        bg = "bg-green-500";
        break;
      case "none":
      default:
        bg = "bg-blue-500";
        break;
    }

    const border = isSelected
      ? "bg-white border-2 border-blue-500 text-blue-500"
      : "border-2 border-white text-white";

    return `${bg} ${border}`;
  })();

  return (
    <div
      className={`absolute w-10 h-10 rounded-full ${extraStyles} flex items-center justify-center text-xl font-bold select-none`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
    >
      {char}
    </div>
  );
}
