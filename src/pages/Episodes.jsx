import { useEffect, useState } from 'react';
import EpisodeCard from '../components/EpisodeCard.jsx';
import Pagination from '../components/Pagination.jsx';

function Episodes() {
  const [episodes, setEpisodes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [searchName, setSearchName] = useState('');
  const [episodeCode, setEpisodeCode] = useState('');

  const [appliedName, setAppliedName] = useState('');
  const [appliedCode, setAppliedCode] = useState('');

  useEffect(() => {
    async function loadEpisodes() {
      setLoading(true);
      setError('');

      try {
        let url = 'https://rickandmortyapi.com/api/episode?page=' + page;

        if (appliedName) {
          url += '&name=' + encodeURIComponent(appliedName);
        }
        if (appliedCode) {
          url += '&episode=' + encodeURIComponent(appliedCode);
        }

        const response = await fetch(url);

        // 404 aqui significa que nao encontrou nenhum episodio
        if (response.status === 404) {
          setEpisodes([]);
          setTotalPages(1);
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error('Erro ao buscar episodios');
        }

        const data = await response.json();
        setEpisodes(data.results);
        setTotalPages(data.info.pages);
      } catch (err) {
        console.log(err);
        setError('Não foi possível carregar os episódios. Verifique sua conexão com a internet e tente novamente.');
        setEpisodes([]);
      }

      setLoading(false);
    }

    loadEpisodes();
  }, [page, appliedName, appliedCode]);

  function handleSearch(event) {
    event.preventDefault();
    setPage(1);
    setAppliedName(searchName.trim());
    setAppliedCode(episodeCode.trim());
  }

  function clearFilters() {
    setSearchName('');
    setEpisodeCode('');
    setAppliedName('');
    setAppliedCode('');
    setPage(1);
  }

  return (
    <div>
      <h2>Episódios</h2>
      <p className="subtitle">Busque e explore os episódios da série.</p>

      <form className="filters" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Buscar pelo nome, ex: Pilot"
          value={searchName}
          onChange={(event) => setSearchName(event.target.value)}
        />

        <input
          type="text"
          placeholder="Código, ex: S01 ou S01E01"
          value={episodeCode}
          onChange={(event) => setEpisodeCode(event.target.value)}
        />

        <button type="submit">Buscar</button>
        <button type="button" className="button-secondary" onClick={clearFilters}>
          Limpar
        </button>
      </form>

      {loading && <p className="message">Carregando episódios...</p>}

      {!loading && error && <p className="message error">{error}</p>}

      {!loading && !error && episodes.length === 0 && (
        <p className="message">Nenhum episódio encontrado com esses filtros.</p>
      )}

      {!loading && !error && episodes.length > 0 && (
        <>
          <div className="grid">
            {episodes.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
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

export default Episodes;
