import { useState } from 'react';
import Characters from './pages/Characters.jsx';
import Episodes from './pages/Episodes.jsx';

function App() {
  // Controla qual tela esta aparecendo
  // Comecei com personagens porque e a tela principal
  const [screen, setScreen] = useState('personagens');

  return (
    <div className="app">
      <header className="header">
        <h1>Rick and Morty Dashboard</h1>
        <p>Consulta de personagens e episódios usando a Rick and Morty API</p>

        <nav className="menu">
          <button
            className={screen === 'personagens' ? 'menu-button active' : 'menu-button'}
            onClick={() => setScreen('personagens')}
          >
            Personagens
          </button>
          <button
            className={screen === 'episodios' ? 'menu-button active' : 'menu-button'}
            onClick={() => setScreen('episodios')}
          >
            Episódios
          </button>
        </nav>
      </header>

      <main className="container">
        {screen === 'personagens' ? <Characters /> : <Episodes />}
      </main>

      <footer className="footer">
        <p>Dados obtidos da Rick and Morty API - https://rickandmortyapi.com/</p>
      </footer>
    </div>
  );
}

export default App;
