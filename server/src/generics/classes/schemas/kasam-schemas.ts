import { Kasam } from "@/db/models/kasam-model";
import { BaseModel } from "@/generics/classes/base-model";

export class KasamSchema extends BaseModel<Kasam> {
  public static title = String;

  constructor(kwargs: Partial<Kasam> = {}) {
    super(kwargs);
  }
}