import { Link } from 'react-router-dom';
import type { Character } from '../../types/character';

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <ul className="character-list">
      {characters.map((character) => (
        <li key={character.id}>
          <Link to={`/character/${character.id}`} className="character-card">
            <img src={character.image} alt={character.name} width={80} height={80} />
            <span>{character.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
