export function arrayToObject<T extends Record<string, any>>(models: T[]): Record<string, T> {
  if (!models) return models;

  const converted: Record<string, T> = {};

  models.forEach((model: T) => {
    converted[model.id] = model;
  });

  return converted;
}

export function isEmpty(object: Record<any, any> | Array<any>) {
  if (Array.isArray(object)) {
    return object.length === 0;
  }
  return Object.keys(object).length === 0;
}