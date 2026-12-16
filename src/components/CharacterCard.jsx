// Card simples para mostrar um personagem
function CharacterCard({ character }) {
  // Traduzindo o status que vem da API
  let statusText = 'Desconhecido';
  let statusClass = 'status-unknown';

  if (character.status === 'Alive') {
    statusText = 'Vivo';
    statusClass = 'status-alive';
  } else if (character.status === 'Dead') {
    statusText = 'Morto';
    statusClass = 'status-dead';
  }

  // Genero tambem vem em ingles
  let genderText = character.gender;
  if (character.gender === 'Male') genderText = 'Masculino';
  if (character.gender === 'Female') genderText = 'Feminino';
  if (character.gender === 'unknown') genderText = 'Desconhecido';

  return (
    <div className="card">
      <img src={character.image} alt={character.name} className="card-image" />
      <div className="card-body">
        <h3>{character.name}</h3>
        <p>
          <span className={'badge ' + statusClass}>{statusText}</span>
        </p>
        <p><strong>Espécie:</strong> {character.species}</p>
        <p><strong>Gênero:</strong> {genderText}</p>
        <p><strong>Origem:</strong> {character.origin ? character.origin.name : 'Desconhecida'}</p>
        <p><strong>Localização atual:</strong> {character.location ? character.location.name : 'Desconhecida'}</p>
      </div>
    </div>
  );
}

export default CharacterCard;
