import { HTTPStatuses } from "@/generics/enums/http-enums";

export class ResponseError {
  public message: string;
  public static statusCode = HTTPStatuses.HTTP_500_INTERNAL_SERVER_ERROR;

  constructor(message: any) {
    this.message = JSON.stringify(message);
  }

  toString() {
    return this.message;
  }
}

export class RequestsError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_429_TOO_MANY_REQUESTS;
}

export class ArgumentsError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_422_UNPROCESSABLE_ENTITY;
}

export class BaseModelError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_422_UNPROCESSABLE_ENTITY;
  public values: Record<string, string> = {};

  constructor(message: any, values: Record<string, string>) {
    super(message);
    this.values = values;
  }

  toString() {
    let message = `${this.message}\n`;
    Object.keys(this.values).map((key) => message += `[${key}] - ${this.values[key]}\n`);
    return message;
  }
}

export class ForbiddenError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_403_FORBIDDEN;
}
export class NotFoundError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_404_NOT_FOUND;
}

export class DatabaseError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_500_INTERNAL_SERVER_ERROR;
}

export class CrudBaseError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_500_INTERNAL_SERVER_ERROR;
}

export class UnauthorizedError extends ResponseError {
  public static statusCode = HTTPStatuses.HTTP_401_UNAUTHORIZED;
}