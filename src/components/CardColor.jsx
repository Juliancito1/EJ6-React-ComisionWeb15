import Swal from "sweetalert2";

export const CardColor = ({ colors, setColors }) => {
  const onDeleteColor = (colorToDelete) => {
    Swal.fire({
      title: "Estas seguro que quieres borrar este color?",
      text: "Esta acción es irreversible!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        setColors(colors.filter((color) => color !== colorToDelete));
        localStorage.setItem(
          "colores",
          JSON.stringify(colors.filter((color) => color !== colorToDelete))
        );
        Swal.fire({
          title: "Color Borrado!",
          text: "El color seleccionado fue borrado.",
          icon: "success",
        });
      } else{
        Swal.fire({
          title: "El Color no ha sido Borrado!",
          text: "El color seleccionado no fue borrado.",
          icon: "error",
        });
      }
    });
  };

  console.log(colors);
  return (
    <div>
      <section className="container mt-5 text-center">
        <h2>Colores guardados</h2>
        <div className="d-flex justify-content-center flex-wrap gap-3 mt-3">
          {colors?.map((color, index) => (
            <div key={index} className="card p-3">
              <div
                className="box mb-2"
                style={{ backgroundColor: color }}
              ></div>
              <p className="mb-2">{color}</p>
              <button
                onClick={() => onDeleteColor(color)}
                className="btn btn-danger btn-sm"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
