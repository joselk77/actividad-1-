import { useState } from 'react';
import './App.css';

/**
 * ÍTEM 4 - React 18+ Component
 * Replíca la funcionalidad del Ítem 1 usando Hooks y Componentes Funcionales.
 */
function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Función para generar colores HSL aleatorios
  const getRandomColor = () => {
    const h = Math.floor(Math.random() * 360);
    return `hsl(${h}, 70%, 50%)`;
  };

  const handleAdd = () => {
    if (!inputValue.trim()) return;

    const newItem = {
      id: Date.now(),
      text: inputValue,
      color: getRandomColor(),
    };

    setItems([...items, newItem]);
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>React DOM Surgeon</h1>
        
        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Nuevo elemento..."
          />
          <button onClick={handleAdd}>Agregar</button>
        </div>

        <ul className="item-list">
          {items.map((item) => (
            <li 
              key={item.id} 
              style={{ backgroundColor: item.color }}
              className="list-item"
            >
              {item.text}
            </li>
          ))}
        </ul>

        <div className="info-box">
          <h3>¿Qué es el Virtual DOM?</h3>
          <p>
            El <strong>Virtual DOM</strong> es una representación ligera y en memoria del DOM real (HTML). 
            React lo usa para mejorar el rendimiento: cuando el estado de un componente cambia, React actualiza 
            el Virtual DOM primero, compara las diferencias con la versión anterior (proceso llamado "diffing") 
            y finalmente aplica solo los cambios mínimos necesarios al DOM real ("reconciliation"). 
            Esto evita manipulaciones costosas y lentas de toda la página.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
