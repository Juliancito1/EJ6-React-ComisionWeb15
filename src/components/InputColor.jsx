import { useState } from "react";
import Swal from "sweetalert2";
import { CardColor } from "./CardColor";

export const InputColor = () => {
  const[color, setColor] = useState("");
  const[colors, setColors] = useState(JSON.parse(localStorage.getItem("colores")) || [])

  console.log(color)
  console.log(colors)


  const saveColor = (e) =>{
    e.preventDefault();
    localStorage.setItem("colores", JSON.stringify([...colors, color]));
    setColors([...colors, color]);
    setColor("");
    Swal.fire("El color ha sido guardado","","success");
  }

  return (
    <>
      <section className="container mt-5 text-center">
        <h2>Ingrese un color</h2>
        <div className="d-flex justify-content-center">
          <div className="box" style={{backgroundColor: color}}></div>
        </div>
        <form onSubmit={saveColor} className="d-flex gap-3 mt-3 justify-content-center align-items-center">
          <input value={color} className="form-control w-25 " type="text" onChange={(e) => setColor(e.target.value)}/>
          <button className="btn btn-primary">Guardar</button>
        </form>
      </section>
     <CardColor colors={colors} setColors={setColors}/>
    </>
  );
};
