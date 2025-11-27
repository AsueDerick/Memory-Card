// src/api.js
export async function fetchPokemonCards(count = 12) {
  // Fetch simple list then fetch each pokemon's details for sprite
  const listRes = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${count}`
  );
  if (!listRes.ok) throw new Error("Failed fetching pokemon list");
  const listJson = await listRes.json();
  const fetches = listJson.results.map(async (p) => {
    const res = await fetch(p.url);
    const json = await res.json();
    return {
      id: json.id,
      name: json.name,
      // use front_default sprite; fallback to other sprite if null
      image:
        json.sprites?.front_default ||
        json.sprites?.other?.["official-artwork"]?.front_default ||
        "",
    };
  });
  return Promise.all(fetches);
}
