const BASE_API = "https://rickandmortyapi.com/api";

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: string;
}

export interface ApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface ApiResponse<T> {
  info: ApiInfo;
  results: T[];
}

export const getCharacters = async (
  page: number = 1,
  name?: string,
  status?: string,
  species?: string
): Promise<ApiResponse<Character>> => {
  let url = `${BASE_API}/character/?page=${page}`;
  if (name) url += `&name=${name}`;
  if (status) url += `&status=${status}`;
  if (species) url += `&species=${species}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch characters");
  }
  const data: ApiResponse<Character> = await res.json();
  return data;
};

export const getCharacterByID = async (id: number): Promise<Character> => {
  const url = `${BASE_API}/character/${id}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Character not found, try Again!");
  }
  const data: Character = await res.json();
  return data;
};

export const getEpisodes = async (
  page: number = 1,
  name?: string,
  episode?: string
): Promise<ApiResponse<Episode>> => {
  let url = `${BASE_API}/episode/?page=${page}`;
  if (name) url += `&name=${name}`;
  if (episode) url += `&episode=${episode}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch episodes");
  }
  const data: ApiResponse<Episode> = await res.json();
  return data;
};

export const getEpisodeByID = async (id: number): Promise<Episode> => {
  const url = `${BASE_API}/episode/${id}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Episode not found, try Again!");
  }
  const data: Episode = await res.json();
  return data;
};

export const getLocations = async (
  page: number = 1,
  name?: string,
  type?: string,
  dimension?: string
): Promise<ApiResponse<Location>> => {
  let url = `${BASE_API}/location/?page=${page}`;
  if (name) url += `&name=${name}`;
  if (type) url += `&type=${type}`;
  if (dimension) url += `&dimension=${dimension}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch locations");
  }
  const data: ApiResponse<Location> = await res.json();
  return data;
};

export const getLocationByID = async (id: number): Promise<Location> => {
  const url = `${BASE_API}/location/${id}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Location not found, try Again!");
  }
  const data: Location = await res.json();
  return data;
};

