import { z, ZodObject, ZodString } from "zod";
import type { ZodRawShape } from "zod";

import type { FormField } from "@shared/api/schema";

export function buildSchema<TForm extends Record<string, string>>(
  fields: FormField[],
) {
  const shape: ZodRawShape = {};

  fields.forEach((field) => {
    let validator: ZodString = z.string();

    if (field.validation?.required) {
      validator = validator.min(1, `${field.label} обязателен`);
    }
    if (field.validation?.email) {
      validator = validator.email("Неверный email");
    }
    if (field.validation?.minLength) {
      validator = validator.min(
        field.validation.minLength,
        `${field.label} должен быть не менее ${field.validation.minLength} символов`,
      );
    }

    if (field.name in ({} as TForm)) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      shape[field.name] = validator;
    }
  });

  return z.object(shape) as ZodObject<{ [K in keyof TForm]: ZodString }>;
}
