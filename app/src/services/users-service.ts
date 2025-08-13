import { Response } from "generics/interfaces/api";
import { Soldier, User } from "generics/interfaces/models/user";
import { API } from "services/utils/api";

export async function getMe(): Promise<Response<User>> {
  return await API.get("/users/me");
}

export async function getSoldier(mi: number): Promise<Response<Soldier>> {
  return await API.get(`/users?mi=${mi}`);
}