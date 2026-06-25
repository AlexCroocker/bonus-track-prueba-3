//Este componente recibirá el estado actual de tu colección y calculará las estadísticas automáticamente.
// src/components/AlbumSummary.jsx

export function AlbumSummary({ collection, totalStickers }) {
  // Convertimos el objeto 'collection' en un array de sus valores (ej: ["tengo", "falta", "repetida"...])
  const estados = Object.values(collection);

  // Filtramos y contamos cuántas coinciden con cada estado
  const tengo = estados.filter(estado => estado === "tengo").length;
  const repetidas = estados.filter(estado => estado === "repetida").length;
  const faltan = estados.filter(estado => estado === "falta").length;

  // Calculamos el porcentaje de completitud. 
  // Sumamos "tengo" + "repetidas" porque ambas significan que la figurita ya está en el álbum.
  const completadas = tengo + repetidas;
  const porcentaje = ((completadas / totalStickers) * 100).toFixed(1); // toFixed(1) deja solo 1 decimal

  return (
    <div style={{ 
      backgroundColor: "#e3f2fd", 
      padding: "20px", 
      borderRadius: "8px", 
      marginBottom: "20px",
      display: "flex",
      justifyContent: "space-around",
      border: "1px solid #90caf9"
    }}>
      <div><strong>Total Álbum:</strong> {totalStickers}</div>
      <div><strong>Tengo:</strong> {tengo}</div>
      <div><strong>Repetidas:</strong> {repetidas}</div>
      <div><strong>Faltan:</strong> {faltan}</div>
      <div><strong>Completado:</strong> {porcentaje}%</div>
    </div>
  );
}