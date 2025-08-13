import { BaseModel } from "@/generics/classes/base-model";
import { Onboarding } from "@/generics/interfaces/onboarding-interfaces";

export class OnboardingSchema extends BaseModel<Onboarding> {
  public static complete = Boolean(false);

  constructor(kwargs: Partial<Onboarding> = {}) {
    super(kwargs);
  }
}