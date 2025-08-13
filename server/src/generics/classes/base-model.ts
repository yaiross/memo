import * as StringHelpers from '@/utils/string-helpers';
import { CrudBase } from "@/db/crud-base";
import { BaseModelError } from "@/errors/errors";
import { Colors } from "@/generics/enums/color-enums";

export abstract class BaseModel<T> {
  constructor(kwargs: Partial<T> = {}) {
    console.log(StringHelpers.logger(`START: Initializing ${this.constructor.name}, instance of BaseModel`, Colors.BLUE));

    const errors: Record<string, string> = {};

    // Assign default and optional prop values to kwargs
    for (const property in this.constructor) {
      const isDefaultProperty: boolean = !(property in kwargs);
      if (isDefaultProperty) {
        const isOptionalProp: boolean = (this as any).constructor[property].constructor.name === 'Optional';
        if (isOptionalProp) {
          Object.assign(kwargs, { [property]: this.constructor[property].defaultValue });
          continue;
        }
        Object.assign(kwargs, { [property]: this.constructor[property] });
      }
    }

    // Assign kwargs to the 'this' object
    for (const kwarg in kwargs) {
      if ((this as any).constructor[kwarg]?.constructor) {
        if ('fromOrm' in (this as any).constructor[kwarg].constructor) {
          (this as any)[kwarg] = new (this as any).constructor[kwarg].constructor;
        }
      }
      (this as any)[kwarg] = kwargs[kwarg];
    }

    if (Object.keys(errors).length > 0) {
      throw new BaseModelError(`Failed to create instance of ${this.constructor.name}: unprocessable entity`, errors);
    }

    console.log(StringHelpers.logger(`END: Initialized ${this.constructor.name}, instance of BaseModel`, Colors.BLUE));

    // TODO: ASSIMILATE TYPE-CHECKING LOGIC
    //   let type: string = '';
    //   let requiredType: string = '';

    // // Optional props
    // const isOptionalProp: boolean = (this as any).constructor[kwarg].constructor.name === 'Optional';
    // if (isOptionalProp) {
    //   type = typeof kwargs[kwarg];
    //   requiredType = (this as any).constructor[kwarg].type.name.toLowerCase();

    //   if (type === 'undefined' || type === 'null') {
    //     continue;
    //   }

    //   if (type === 'object') {
    //     (this as any)[kwarg] = kwargs[kwarg];
    //     continue;
    //   }

    //   if (type !== requiredType) {
    //     errors[kwarg] = `${type} is not assignable to type ${requiredType}`;
    //     continue;
    //   }

    //   (this as any)[kwarg] = kwargs[kwarg];
    //   continue;
    // }

    //   // Enum props
    //   const isEnumProp: boolean = typeof (this as any).constructor[kwarg] === 'object' && ['string', 'undefined'].includes(typeof kwargs[kwarg]);
    //   if (isEnumProp) {
    //     const enumValue: string | undefined = kwargs[kwarg] as any;
    //     const noDefaultEnumValue: boolean = enumValue === undefined;
    //     if (noDefaultEnumValue) {
    //       (this as any)[kwarg] = kwargs[kwarg];
    //       continue;
    //     }

    //     const enumValues: string[] = Object.values((this as any).constructor[kwarg]);
    //     if (enumValues.includes(enumValue as string)) {
    //       (this as any)[kwarg] = kwargs[kwarg];
    //       continue;
    //     }
    //   }

    //   // Array props
    //   const isArrayProp: boolean = (this as any).constructor[kwarg].constructor.name === 'Array';
    //   if (isArrayProp) {
    //     const isArray: boolean = Array.isArray(kwargs[kwarg]);

    //     if (isArray) {
    //       (this as any)[kwarg] = kwargs[kwarg];
    //       continue;
    //     } else {
    //       type = typeof kwargs[kwarg];
    //       errors[kwarg] = `${type} is not assignable to type 'Array`;
    //     }
    //   }

    //   // DEFAULT PROPS
    //   // const isDefaultProp: boolean = typeof (this as any).constructor[kwarg] !== 'function';
    //   // if (isDefaultProp) {
    //   //   type = typeof kwargs[kwarg];
    //   //   requiredType = typeof (this as any).constructor[kwarg];

    //   //   if (type === 'object') {
    //   //     (this as any)[kwarg] = kwargs[kwarg];
    //   //     continue;
    //   //   }

    //   //   if (type !== requiredType) {
    //   //     errors[kwarg] = `${type} is not assignable to type ${requiredType}`;
    //   //   }

    //   //   (this as any)[kwarg] = kwargs[kwarg];
    //   //   continue;
    //   // }

    //   // Every other scenario
    //   type = typeof kwargs[kwarg];
    //   requiredType = (this as any).constructor[kwarg].name.toLowerCase();

    //   if (type === 'object') {
    //     (this as any)[kwarg] = kwargs[kwarg];
    //     continue;
    //   }

    //   if (type !== requiredType) {
    //     errors[kwarg] = `${type} is not assignable to type ${requiredType}`;
    //   }

    //   (this as any)[kwarg] = kwargs[kwarg];
    // }

    // if (Object.keys(errors).length > 0) {
    //   throw new BaseModelError(`Failed to create instance of ${this.constructor.name}: unprocessable entity`, errors);
    // }
  }

  protected validateProperty<T extends BaseModel<T>>(property: string, validator: (property: string) => any): T {
    return validator(this[property]);
  }

  public static async fromOrm(model: CrudBase): Promise<typeof BaseModel> {
    console.log(StringHelpers.logger(`START: Converting ${model.constructor.name}, to ${this.name}`, Colors.BLUE));

    const data: Record<string, any> = {};

    for (const key in this) {
      data[key] = model[key];
      if (data[key] instanceof Promise) {
        data[key] = await data[key];

        if ('fromOrm' in this[key]) {
          if (Array.isArray(data[key])) {
            const items: Array<any> = [];
            for (const item of data[key]) {
              items.push(await this[key].fromOrm(item));
            }
            data[key] = items;
          }
          else {
            data[key] = await this[key].fromOrm(data[key]);
          }
        }
      }
    }

    console.log(StringHelpers.logger(`END: Converted ${model.constructor.name}, to ${this.name}`, Colors.BLUE));
    return new (this as any)(data);
  }
}