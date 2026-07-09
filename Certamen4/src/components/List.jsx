import React from 'react';

function List({ items, deleteItem, editItem }) {
  if (items.length === 0) {
    return <p className="empty-message">📝 No hay elementos aún. ¡Agrega uno!</p>;
  }

  return (
    <ul className="list-container">
      {items.map(item => (
        <li key={item.id} className="list-item">
          <span className="item-text">{item.value}</span>
          <div className="action-buttons">
            <button
              className="btn-edit"
              onClick={() => editItem(item)}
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
