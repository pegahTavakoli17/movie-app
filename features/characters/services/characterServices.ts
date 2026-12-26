import { CharactersResponse ,Character} from './../types';
import { apiClient } from "@/lib/apiClient";
import { CHARACTER_ENDPOINTS } from "../endpoints";
import { characterSchema, charactersResponseSchema } from '../schema';
export  function getCharacters(page=1):Promise <CharactersResponse>{
  return apiClient(`${CHARACTER_ENDPOINTS.list}?page=${page}`,charactersResponseSchema);
};

export function getCharacter(id:number):Promise<Character>{
    return apiClient(CHARACTER_ENDPOINTS.detail(id),characterSchema)
}