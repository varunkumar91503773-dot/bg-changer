import { useState } from "react";

export default function App() {

  const [color, setColor] = useState("green");

  return (
    <div className="w-screen h-screen flex justify-center items-center" style={{ backgroundColor: color, transition: "background-color 0.5s ease-in-out" }}>
      <ul className="flex flex-wrap bottom-10 fixed justify-center gap-7 border-2 border-black p-4 rounded-full bg-white">

        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full " style={{ backgroundColor: "red" }}>
          <button onClick={() => setColor("red")}>red</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "green" }}>
          <button onClick={() => setColor("green")}>green</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "blue",color: "white" }}>
          <button onClick={() => setColor("blue")}>blue</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "white" }}>
          <button onClick={() => setColor("white")}>white</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "black", color: "white" }}>
          <button onClick={() => setColor("black")}>black</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "yellow" }}>
          <button onClick={() => setColor("yellow")}>yellow</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "olive" }}>
          <button onClick={() => setColor("olive")}>olive</button>
        </li>
        <li className="border-2 hover:bg-gray-300 border-black px-4 py-4 rounded-full" style={{ backgroundColor: "purple" }}>
          <button onClick={() => setColor("purple")}>purple</button>
        </li>
      </ul>
    </div>
  );
}