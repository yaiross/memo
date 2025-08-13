export class Optional {
  public type: any;
  public defaultValue: any;

  constructor(type: any, defaultValue: any = null) {
    this.type = type;
    this.defaultValue = defaultValue;
  }
}