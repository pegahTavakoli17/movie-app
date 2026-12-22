import { apiClient } from "@/lib/apiClient";
import { CharacterResponse,Character } from "../types";
import { CHARACTER_ENDPOINTS } from "../endpoints";

export  function getCharacters(page=1):Promise <CharacterResponse>{
  return apiClient<CharacterResponse>(`${CHARACTER_ENDPOINTS.list}?page=${page}`);
};

export function getCharacter(id:number):Promise<Character>{
    return apiClient<Character>(CHARACTER_ENDPOINTS.detail(id))
}