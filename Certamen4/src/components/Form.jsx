import React, { useState, useEffect } from 'react';

function Form({ addOrUpdateItem, itemToEdit }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (itemToEdit) {
      setInputValue(itemToEdit.value);
    } else {
      setInputValue('');
    }
    setError('');
  }, [itemToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      setError('⚠️ El campo no puede estar vacío');
      return;
    }

    addOrUpdateItem(inputValue.trim());
    setInputValue('');
    setError('');
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="text"
          className="input-task"
          placeholder={itemToEdit ? "Edita el elemento..." : "Agregar elemento..."}
          value={inputValue}
          onChange={handleInputChange}
        />
        <button type="submit" className="btn-submit">
          {itemToEdit ? '✏️ Actualizar' : '➕ Agregar'}
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default Form;
