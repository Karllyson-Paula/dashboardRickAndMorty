// Card simples para mostrar um episodio
function EpisodeCard({ episode }) {
  // O codigo vem assim: S01E01
  // Entao eu separo a temporada e o numero do episodio
  let season = '-';
  let episodeNumber = '-';

  if (episode.episode && episode.episode.length >= 6) {
    season = episode.episode.substring(1, 3);
    episodeNumber = episode.episode.substring(4, 6);
  }

  return (
    <div className="card episode-card">
      <div className="card-body">
        <p className="episode-code">{episode.episode}</p>
        <h3>{episode.name}</h3>
        <p><strong>Temporada:</strong> {season}</p>
        <p><strong>Episódio:</strong> {episodeNumber}</p>
        <p><strong>Data de exibição:</strong> {episode.air_date}</p>
        <p><strong>Personagens no episódio:</strong> {episode.characters ? episode.characters.length : 0}</p>
      </div>
    </div>
  );
}

export default EpisodeCard;
