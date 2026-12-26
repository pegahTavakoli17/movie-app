import type {Character} from '../types'
type CharacterCardProps={character:Character}

export default function CharacterCard({character}:CharacterCardProps) {
return (
    <article className='border border-amber-700'>
      <h2>{character.name}</h2>
      <p>
        {character.status} - {character.species}
      </p>
    </article>
  );
}
