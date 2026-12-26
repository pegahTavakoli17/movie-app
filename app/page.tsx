import CharacterCard from "@/features/characters/components/CharacterCard";
import { getCharacter, getCharacters } from "@/features/characters/services/characterServices"

export default async function page() {
  const data=await getCharacters();
  const data1=await getCharacter(1)
 return (
    <main>
      <h1>تعداد کل: {data.info.count}</h1>
      <ul>
        {data.results.map((c) => (
          <li key={c.id}><CharacterCard character={c}/></li>
        ))}
      </ul>
      <strong>{data1.name}</strong>
    </main>
  );
}
