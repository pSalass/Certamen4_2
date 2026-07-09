import React from 'react';

function List({ items, deleteItem, editItem, toggleComplete }) {
  if (items.length === 0) {
    return <p className="empty-message">📝 No hay elementos aún. ¡Agrega uno!</p>;
  }

  return (
    <ul className="list-container">
      {items.map(item => (
        <li key={item.id} className={`list-item ${item.completada ? 'item-completed' : ''}`}>
          <div className="item-image-placeholder">Imagen</div>
          <div className="item-left">
            <input
              type="checkbox"
              className="check-tarea"
              checked={item.completada}
              onChange={() => toggleComplete(item.id)}
            />
            <span className="item-text">{item.value}</span>
          </div>
          <div className="action-buttons">
            <button
              className="btn-edit"
              onClick={() => editItem(item)}
              disabled={item.completada}
            >
              ✏️ Editar
            </button>
            <button
              className="btn-delete"
              onClick={() => deleteItem(item.id)}
            >
              🗑️ Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default List;
