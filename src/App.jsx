import { stickers } from "./data/stickers"; // importamos de nuestro archivo stickers.js el array de stickers y el array son constantes, es decir, no se pueden modificar
import { useState, useEffect } from "react"; // importamos el hook useState de React para manejar el estado de nuestro componente
import { StickerCard } from "./components/StickerCard"; // importamos el componente StickerCard que creamos en el archivo StickerCard.jsx para mostrar cada figurita del álbum
import { AlbumSummary } from "./components/AlbumSummary";

function App() {
  // // 1. Inicializamos el estado: Creamos un objeto donde cada figurita (por su ID) empieza en "falta" [cite: 93, 94]
  const [collection, setCollection] = useState(() => {
    // 1. Intentamos buscar si ya hay algo guardado en el navegador Primero
    const datosGuardados = localStorage.getItem("miAlbumMundial");
    if (datosGuardados) {
      return JSON.parse(datosGuardados); // Si hay datos, los convertimos de texto a objeto y los usamos
    }
    const estadoInicial = {};
    stickers.forEach((sticker) => {
      estadoInicial[sticker.id] = "falta"; // asignamos el estado "falta" a cada figurita utilizando su id como clave en el objeto estadoInicial. Esto nos permitirá manejar el estado de cada figurita de manera individual en el futuro, permitiendo cambiar su estado a "tengo" o "repetida" según corresponda.
    });
    return estadoInicial; // retornamos el objeto estadoInicial como el estado inicial de nuestro componente App, lo que nos permitirá manejar el estado de todas las figuritas en un solo lugar y actualizarlo dinámicamente a medida que el usuario interactúe con la aplicación.
  }); 

  //2. Nuevos Estados: Para el buscador de texto y el filtro por estado
  const [busqueda, setBusqueda] = useState(""); // estado para manejar el texto de búsqueda ingresado por el usuario. Inicialmente es una cadena vacía, lo que significa que no hay ningún filtro de búsqueda aplicado.
  const [filtroEstado, setFiltroEstado] = useState("todos"); // estado para manejar el filtro de estado seleccionado por el usuario. Inicialmente es "todos", lo que significa que no hay ningún filtro de estado aplicado y se mostrarán todas las figuritas sin importar su estado.
  
  // Función para alternar el estado (falta -> tengo -> repetida -> falta) [cite: 95, 96]
  const handleStatusChange = (id) => { // definimos una función handleStatusChange que toma el id de una figurita como argumento. Esta función se encargará de alternar el estado de la figurita entre "falta", "tengo" y "repetida" cada vez que se haga clic en su tarjeta.
    //setCollection recibe el estado anterior y devuelve el nuevo estado
    setCollection((estadoPrevio) => { // utilizamos la función setCollection para actualizar el estado de la colección de figuritas. La función recibe el estado previo como argumento y devuelve el nuevo estado actualizado.
      const estadoActual = estadoPrevio[id]; // obtenemos el estado actual de la figurita utilizando su id como clave en el objeto estadoPrevio. Esto nos permitirá determinar cuál es el estado actual de la figurita para poder alternarlo correctamente.
      let nuevoEstado = "falta"; // inicializamos una variable nuevoEstado con el valor "falta". Esta variable se utilizará para almacenar el nuevo estado de la figurita después de alternarlo.
      // let lo que realmente hace es declarar una variable que puede ser reasignada posteriormente, lo que nos permite cambiar su valor a medida que alternamos el estado de la figurita.
      if (estadoActual === "falta") nuevoEstado = "tengo"; // si el estado actual de la figurita es "falta", cambiamos el nuevo estado a "tengo". Esto nos permitirá mostrar el fondo verde en la tarjeta de la figurita cuando el usuario haga clic en ella por primera vez.
      else if (estadoActual === "tengo") nuevoEstado = "repetida"; // si el estado actual de la figurita es "tengo", cambiamos el nuevo estado a "repetida". Esto nos permitirá mostrar el fondo amarillo en la tarjeta de la figurita cuando el usuario haga clic en ella por segunda vez.
      // Si el estado actual es "repetida" o cualquier otro valor, el nuevo estado se mantendrá como "falta", lo que nos permitirá mostrar el fondo gris en la tarjeta de la figurita cuando el usuario haga clic en ella por tercera vez o más.
      return { ...estadoPrevio, [id]: nuevoEstado }; // retornamos un nuevo objeto de estado utilizando el operador de propagación (...) para copiar el estado previo y luego actualizando el estado de la figurita específica utilizando su id como clave y asignándole el nuevo estado. Esto nos permitirá actualizar el estado de la colección de figuritas de manera eficiente sin modificar directamente el estado previo, lo que es una buena práctica en React para mantener la inmutabilidad del estado.
    }); //los ... se utilizan para crear un nuevo objeto de estado que contiene todas las propiedades del estado previo, y luego se actualiza la propiedad específica de la figurita utilizando su id como clave y asignándole el nuevo estado. Esto nos permite mantener el resto del estado sin cambios mientras actualizamos solo la figurita específica que ha sido clickeada.
  };

  // VIGILANTE: Cada vez que 'collection' cambie, lo guardamos como texto en localStorage
  useEffect(() => {
    localStorage.setItem("miAlbumMundial", JSON.stringify(collection));
  }, [collection]);

  // 3.-Creamos una lista nueva para filtrar las figuritas según el texto de búsqueda y el filtro de estado seleccionado por el usuario. Esto nos permitirá mostrar solo las figuritas que coincidan con los criterios de búsqueda y filtrado, mejorando la experiencia del usuario al permitirle encontrar fácilmente las figuritas que le interesan.
  const figuritasFiltradas = stickers.filter((sticker) => { // utilizamos el método filter para crear un nuevo array figuritasFiltradas que contiene solo las figuritas que cumplen con los criterios de búsqueda y filtrado. La función de callback toma cada figurita como argumento y devuelve true si la figurita debe incluirse en el nuevo array o false si no debe incluirse.
    const nombreCoincide = sticker.name.toLowerCase().includes(busqueda.toLowerCase()); // verificamos si el nombre de la figurita (sticker.name) incluye el texto de búsqueda ingresado por el usuario (busqueda). Convertimos ambos valores a minúsculas utilizando toLowerCase() para hacer la comparación insensible a mayúsculas y minúsculas. Esto nos permitirá encontrar coincidencias sin importar cómo se escriba el texto de búsqueda.
    const estadoCoincide = filtroEstado === "todos" || collection[sticker.id] === filtroEstado; // verificamos si el estado de la figurita coincide con el filtro de estado seleccionado por el usuario (filtroEstado). Si el filtro es "todos", la figurita se incluye en el nuevo array sin importar su estado. Si el filtro es "tengo" o "repetida", la figurita se incluye solo si su estado actual (collection[sticker.id]) coincide con el filtro seleccionado. Esto nos permitirá mostrar solo las figuritas que coincidan con el estado seleccionado por el usuario.
    
    // Evaluamos el filtro por estado
    let pasaFiltroEstado = false; // inicializamos una variable pasaFiltroEstado con el valor false. Esta variable se utilizará para determinar si la figurita cumple con el filtro de estado seleccionado por el usuario.
    if (filtroEstado === "todos") pasaFiltroEstado = true; // si el filtro de estado seleccionado por el usuario es "todos", establecemos pasaFiltroEstado en true, lo que significa que la figurita cumple con el filtro de estado y se incluirá en el nuevo array figuritasFiltradas sin importar su estado actual.
    if (filtroEstado === "tengo" && estadoCoincide) pasaFiltroEstado = true; // si el filtro de estado seleccionado por el usuario es "tengo" y el estado actual de la figurita coincide con "tengo", establecemos pasaFiltroEstado en true, lo que significa que la figurita cumple con el filtro de estado y se incluirá en el nuevo array figuritasFiltradas solo si su estado actual es "tengo".
    if (filtroEstado === "repetida" && estadoCoincide) pasaFiltroEstado = true; // si el filtro de estado seleccionado por el usuario es "repetida" y el estado actual de la figurita coincide con "repetida", establecemos pasaFiltroEstado en true, lo que significa que la figurita cumple con el filtro de estado y se incluirá en el nuevo array figuritasFiltradas solo si su estado actual es "repetida".
    if (filtroEstado === "falta" && estadoCoincide) pasaFiltroEstado = true; // si el filtro de estado seleccionado por el usuario es "falta" y el estado actual de la figurita coincide con "falta", establecemos pasaFiltroEstado en true, lo que significa que la figurita cumple con el filtro de estado y se incluirá en el nuevo array figuritasFiltradas solo si su estado actual es "falta".
  
    // CORRECCIÓN: Habías cerrado el .filter() aquí con una llave }. La borré porque el buscador de abajo también es parte del filtro.

    // Evaluamos el buscador de texto (pasamos todo a minúsculas para evitar errores de mayúsculas)
    const terminoBusqueda = busqueda.toLowerCase(); // convertimos el texto de búsqueda ingresado por el usuario a minúsculas utilizando toLowerCase() para hacer la comparación insensible a mayúsculas y minúsculas. Esto nos permitirá encontrar coincidencias sin importar cómo se escriba el texto de búsqueda.
    const pasafiltroBusqueda = 
      sticker.name.toLowerCase().includes(terminoBusqueda) ||
      sticker.code.toLowerCase().includes(terminoBusqueda); // verificamos si el nombre de la figurita (sticker.name) o su código (sticker.code) incluyen  el texto de búsqueda ingresado por el usuario (terminoBusqueda). Esto nos permitirá encontrar coincidencias sin importar cómo se escriba el texto de búsqueda.
  
    // Solo se muestra si cumple AMBAS condiciones
    return pasaFiltroEstado && pasafiltroBusqueda; // retornamos true si la figurita cumple con ambos criterios de búsqueda y filtrado (pasaFiltroEstado y pasafiltroBusqueda), lo que significa que la figurita se incluirá en el nuevo array figuritasFiltradas. Si la figurita no cumple con ambos criterios, retornamos false y no se incluirá en el nuevo array.
  }); // CORRECCIÓN: Aquí es donde realmente se debe cerrar el filter.
  
  return (
    <>
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}> {/* aplicamos estilos en línea al div que contiene el título de nuestra aplicación, agregando un padding de 20 píxeles y estableciendo la fuente a Arial o una fuente sans-serif como alternativa */}
      <h1>Album Mundial 2026</h1>

      {/* RENDERIZAMOS EL RESUMEN AQUÍ */}
      <AlbumSummary collection={collection} totalStickers={stickers.length} />

      {/* AGREGUÉ ESTO: Los inputs visuales para que puedas escribir y seleccionar los estados */}
      <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <input 
          type="text" 
          placeholder="Buscar por nombre o código..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)} 
          style={{ padding: '8px', marginRight: '15px', width: '250px' }}
        />
        <select 
          value={filtroEstado} 
          onChange={(e) => setFiltroEstado(e.target.value)} 
          style={{ padding: '8px' }}
        >
          <option value="todos">Todas</option>
          <option value="tengo">Tengo</option>
          <option value="repetida">Repetidas</option>
          <option value="falta">Faltan</option>
        </select>
      </div>

      <h3>Total visibles: {figuritasFiltradas.length}</h3>

      {/* Contenedor con estilos básicos para ordenar las tarjetas de forma horizontal */}
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginTop: "20px" }}> {/* aplicamos estilos en línea al div que contiene las tarjetas de figuritas, utilizando display: "flex" para crear un contenedor flexible que organiza las tarjetas en una fila, gap: "15px" para agregar un espacio de 15 píxeles entre cada tarjeta, y flexWrap: "wrap" para permitir que las tarjetas se envuelvan a la siguiente línea si no caben en una sola fila */}
      
      {/* Renderizamos las figuritas y le pasamos la función al componente  */}
        {/* CORRECCIÓN: Cambié stickers.slice(0, 15) por figuritasFiltradas para que el mapeo use la lista ya filtrada */}
        {figuritasFiltradas.map((sticker) => ( // Aumenté a 15 para que veas más tarjetasra cada elemento del array. La función map toma cada elemento del array (en este caso, cada figurita) y devuelve un nuevo elemento (en este caso, una tarjeta de figurita) que se renderiza en la pantalla.
        <StickerCard
          key={sticker.id} // CORRECCIÓN: Escribí 'key' en minúscula. asignamos una clave única a cada tarjeta de figurita utilizando el id de la figurita. Esto es importante para que React pueda identificar cada tarjeta de manera eficiente y actualizar solo las tarjetas que han cambiado cuando el estado de la aplicación se actualice.
          id={sticker.id} // pasamos el id de la figurita como prop al componente StickerCard utilizando sticker.id, que es el identificador único de la figurita en el álbum. Esto nos permitirá identificar cada tarjeta de figurita de manera única y manejar su estado correctamente cuando el usuario interactúe con ella.
          number={sticker.code} // pasamos el número de la figurita como prop al componente StickerCard utilizando sticker.code, que es el número de la figurita en el álbum.
          name={sticker.name} // pasamos el nombre de la figurita como prop al componente StickerCard utilizando sticker.name, que es el nombre de la figurita en el álbum.
          group={sticker.group || sticker.section} // pasamos el grupo al que pertenece la figurita como prop al componente StickerCard utilizando sticker.group, que es el grupo de la figurita en el álbum.
          status={collection[sticker.id]} // pasamos el estado de la figurita como prop al componente StickerCard utilizando collection[sticker.id], que es el estado actual de la figurita en la colección. Esto nos permitirá mostrar el color de fondo correcto en la tarjeta de la figurita según su estado ("falta", "tengo" o "repetida").
          onClick={handleStatusChange} // pasamos la función handleStatusChange como prop al componente StickerCard utilizando onClick={handleStatusChange}. Esto nos permitirá manejar el evento de clic en la tarjeta de la figurita y cambiar su estado cuando el usuario haga clic en ella.
      />
      ))}
      </div> {/*Cerramos el div que contiene las tarjetas de figuritas*/}
      </div> {/*Cerramos el div que contiene el título de nuestra aplicación*/}
    </>
  )//<h1> es una etiqueta de encabezado que se utiliza para mostrar el título de nuestra aplicación, en este caso "Album Mundial 2026" de nivel 1, el nivel más alto de encabezado, lo que indica que es el título principal de la página
}

export default App; // exportamos el componente App para que pueda ser utilizado en otros archivos de nuestra aplicación