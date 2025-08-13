import { HTTPMethods } from "@/generics/enums/http-enums";
import { Soldier } from "@/services/ArmyData/interfaces";

const ArmyDataUrl = 'http://gqlserver-eitan-dev.apps.oscp-dev.iaf/graphql';

class ArmyData {
  public static async getSoldier(mi: number): Promise<Soldier | undefined> {
    try {
      const query = `{
        chayalimByMisparIshi(misparimIshi: [${mi}]) {
          shemPrati,
          shemMishpacha
        }
      }`;
      const body: Record<string, string> = { query };
      const requestInit: Record<string, any> = { headers: { 'Accept': 'application/json' }, method: HTTPMethods.POST, body: JSON.stringify(body) };
      const response = await fetch(ArmyDataUrl, requestInit);
      const json = (await response.json() as any);
      const soldier: Record<string, any> | undefined = json["data"]["chayalimByMisparIshi"]?.[0];

      if (!soldier) return undefined;

      const solderData: Soldier = {
        mi: mi,
        firstName: soldier.shemPrati,
        lastName: soldier.shemMishpacha
      };
      return solderData;
    } catch (e: any) {
      return undefined;
    }
  }
};

export default ArmyData;