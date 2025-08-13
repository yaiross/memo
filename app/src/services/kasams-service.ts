import { Response } from "generics/interfaces/api";
import { Kasam } from "generics/interfaces/models/kasam";
import { API } from "services/utils/api";

export async function listKasams(): Promise<Response<Kasam[]>> {
  return await API.get(`kasams`);
}

export async function getKasam(kasamId: number): Promise<Response<Kasam>> {
  return await API.get(`kasams/${kasamId}`);
}