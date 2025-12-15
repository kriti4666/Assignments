const BASE_API = "https://rickandmortyapi.com/api";

export const getCharacters = async(page, name, status, species) => {
    let url = `${BASE_API}/character/?page=${page}`;
    if (name) url+=`&name=${name}`;
    if (status) url+=`&status=${status}`;
    if (species) url+=`&species=${species}`;

    const res = await fetch(url);
    if(!res.ok){
        throw new Error("Failed to response");
    }
    const data = await res.json();
    return data;

}


export const getCharByID = async(id) => {
    let url = `${BASE_API}/character${id}`;

    const res = await fetch(url);
    if(!res.ok){
        throw new Error("Character not found, try Again!");
    }
    const data = await res.json();
    return data;

}

