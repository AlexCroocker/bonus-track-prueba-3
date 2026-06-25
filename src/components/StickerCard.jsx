//Informacion inicial de lo que me piden en este componente
//Este componente debe recibir información externa llamada props. Te piden recibir: number, name, group y status

//Paso 1: que debemos hacer?
//Debemos aplicarle estilos básicos dependiendo de su estado: verde si la tienes ("tengo"), amarillo si es "repetida" y gris si te "falta".

//Lo primero sera realizar un export function StickerCard que reciba como props: number, name, group, status y onClick. Esto nos permitirá crear una tarjeta de figurita que muestre la información de cada figurita y su estado.
//Se pone el export para que este componente pueda ser utilizado en otros archivos de nuestra aplicación, como por ejemplo en App.jsx donde mostraremos todas las figuritas del álbum.
//Se pone OnClick para que podamos manejar el evento de clic en la tarjeta de figurita, lo que nos permitirá cambiar su estado cuando el usuario haga clic en ella.
export function StickerCard({ id, number, name, group, status, onClick }) {
    //Creamos una constante llamada getBgColor, una constante es un valor que no puede ser reasignado, es decir, su valor no puede cambiar después de haber sido asignado. En este caso, getBgColor es una función que devuelve un color de fondo dependiendo del estado de la figurita.
    //La función getBgColor utiliza una estructura condicional para determinar el color de fondo que se aplicará a la tarjeta de figurita. Si el estado es "tengo", el fondo será verde claro ("lightgreen"). Si el estado es "repetida", el fondo será amarillo claro ("lightyellow"). Si el estado es "falta" o cualquier otro valor, el fondo será gris claro ("lightgray").
    const getBgColor = () => {
        if (status === "tengo") return "lightgreen"; // Si el estado es "tengo", el fondo será verde
        if (status === "repetida") return "lightyellow"; // Si el estado es "repetida", el fondo será amarillo
        return "lightgray"; // Estado "falta" por defecto, el fondo será gris
    };

    return (
        //Creamos un div que representará la tarjeta de figurita. Este div tendrá un estilo en línea que aplicará el color de fondo determinado por la función getBgColor. Además, el div tendrá un borde, un margen y un padding para darle una apariencia de tarjeta.
        <div
            onClick={() => onClick(id)} // Le decimos que cuando se haga clic en la tarjeta de figurita, se ejecute la función onClick pasando el id de la figurita como argumento. Esto nos permitirá cambiar el estado de la figurita cuando el usuario haga clic en ella.
            // y porque id? Porque necesitamos identificar qué figurita se ha clickeado para poder cambiar su estado correctamente en el componente padre (App.jsx) donde manejaremos el estado de todas las figuritas.
            style={{ backgroundColor: getBgColor(), padding: '10px', margin: '5px', border: '1px solid black', cursor: 'pointer' }} //style nos sirve para aplicar estilos en línea a nuestro div, se le agregan los {{}} para indicar que estamos pasando un objeto de estilos en JavaScript. si ignoramos los {{}} nos dará un error de sintaxis, ya que React espera un objeto de estilos en línea y no una cadena de texto.
            //en palabras simples, el primer {} indica que estamos pasando una expresión de JavaScript y el segundo {} indica que estamos pasando un objeto de estilos en línea.
            //backgroundColor: getBgColor() aplica el color de fondo determinado por la función getBgColor. padding: '10px' agrega un espacio interno de 10 píxeles alrededor del contenido de la tarjeta. margin: '5px' agrega un espacio externo de 5 píxeles alrededor de la tarjeta. border: '1px solid black' agrega un borde
            //cursor: 'pointer' cambia el cursor del mouse a una mano cuando se pasa sobre la tarjeta, indicando que es un elemento clickeable. si no le agregamos el cursor: 'pointer' el cursor del mouse se mantendrá como una flecha normal, lo que puede confundir al usuario y hacerle pensar que la tarjeta no es clickeable.
        >
            <h3>{number}</h3>
            <p><strong>{name}</strong></p>
            <p>Grupo: {group}</p>
            {/* Imprimir el estado nos ayuda a confirmar visualmente que el cambio funciona  */}
            <p>Estado: <em>{status}</em></p>
        </div>
    );
}   
//Que hicimos? Creamos un componente funcional llamado StickerCard que recibe como props: id, name, group, status y onClick.
//Dentro del componente, definimos una función getBgColor que devuelve un color de fondo dependiendo del estado de la figurita.
//Luego, retornamos un div que representa la tarjeta de figurita, aplicando el color de fondo determinado por getBgColor y manejando el evento de clic para cambiar el estado de la figurita.
//Dentro del div, mostramos el número y el nombre de la figurita utilizando una etiqueta <h3>, 
//y también mostramos el grupo al que pertenece la figurita utilizando una etiqueta <p>.
//Dentro del div, mostramos el número y el nombre de la figurita utilizando una etiqueta <h3>. La información se muestra en el formato "id-name", donde id es el número de la figurita y name es su nombre. Esto nos permitirá identificar fácilmente cada figurita en la tarjeta.

export default StickerCard; // exportamos el componente StickerCard para que pueda ser utilizado en otros archivos de nuestra aplicación, como por ejemplo en App.jsx donde mostraremos todas las figuritas del álbum.