import { useEffect, useState } from 'react';
import CharacterCard from '../components/CharacterCard.jsx';
import Pagination from '../components/Pagination.jsx';

function Characters() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Filtros da tela
  const [searchName, setSearchName] = useState('');
  const [status, setStatus] = useState('');
  const [gender, setGender] = useState('');

  // Esses sao os filtros que realmente foram aplicados na busca
  // Fiz assim para a busca so acontecer quando clicar no botao
  const [appliedName, setAppliedName] = useState('');
  const [appliedStatus, setAppliedStatus] = useState('');
  const [appliedGender, setAppliedGender] = useState('');

  useEffect(() => {
    async function loadCharacters() {
      setLoading(true);
      setError('');

      try {
        // Montando a URL com os parametros da API
        let url = 'https://rickandmortyapi.com/api/character?page=' + page;

        if (appliedName) {
          url += '&name=' + encodeURIComponent(appliedName);
        }
        if (appliedStatus) {
          url += '&status=' + appliedStatus;
        }
        if (appliedGender) {
          url += '&gender=' + appliedGender;
        }

        const response = await fetch(url);

        // Quando nao encontra nada, a API retorna 404
        // Nesse caso nao e um erro do sistema, so nao tem resultado
        if (response.status === 404) {
          setCharacters([]);
          setTotalPages(1);
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error('Erro ao buscar personagens');
        }

        const data = await response.json();
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      } catch (err) {
        console.log(err);
        setError('Não foi possível carregar os personagens. Verifique sua conexão com a internet e tente novamente.');
        setCharacters([]);
      }

      setLoading(false);
    }

    loadCharacters();
  }, [page, appliedName, appliedStatus, appliedGender]);

  function handleSearch(event) {
    event.preventDefault();
    setPage(1);
    setAppliedName(searchName.trim());
    setAppliedStatus(status);
    setAppliedGender(gender);
  }

  function clearFilters() {
    setSearchName('');
    setStatus('');
    setGender('');
    setAppliedName('');
    setAppliedStatus('');
    setAppliedGender('');
    setPage(1);
  }

  return (
    <div>
      <h2>Personagens</h2>
      <p className="subtitle">Busque e explore os personagens da série.</p>

      <form className="filters" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Buscar pelo nome, ex: Rick"
          value={searchName}
          onChange={(event) => setSearchName(event.target.value)}
        />

        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Todos os status</option>
          <option value="alive">Vivo</option>
          <option value="dead">Morto</option>
          <option value="unknown">Desconhecido</option>
        </select>

        <select value={gender} onChange={(event) => setGender(event.target.value)}>
          <option value="">Todos os gêneros</option>
          <option value="female">Feminino</option>
          <option value="male">Masculino</option>
          <option value="genderless">Sem gênero</option>
          <option value="unknown">Desconhecido</option>
        </select>

        <button type="submit">Buscar</button>
        <button type="button" className="button-secondary" onClick={clearFilters}>
          Limpar
        </button>
      </form>

      {loading && <p className="message">Carregando personagens...</p>}

      {!loading && error && <p className="message error">{error}</p>}

      {!loading && !error && characters.length === 0 && (
        <p className="message">Nenhum personagem encontrado com esses filtros.</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <div className="grid">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPrevious={() => setPage(page - 1)}
            onNext={() => setPage(page + 1)}
          />
        </>
      )}
    </div>
  );
}

export default Characters;
