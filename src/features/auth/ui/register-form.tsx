import { Button } from "@shared/ui/kit/button";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Form,
} from "@shared/ui/kit/form.tsx";
import { Input } from "@shared/ui/kit/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister } from "../model/use-register";
import { useRegisterFields } from "@features/auth/model/use-register-fields.ts";
import { buildSchema } from "@shared/lib/buildSchema.ts";
import type { ApiSchemas } from "@shared/api/schema";

export function RegisterForm() {
  const { errorMessage, isPending, register } = useRegister();

  const { fields, fieldsIsPending } = useRegisterFields();

  const schema = buildSchema<ApiSchemas["RegisterRequest"]>(fields);

  const form = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = form.handleSubmit(register);

  return (
    <Form {...form}>
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        {fields.map((f) => (
          <FormField
            key={f.name}
            control={form.control}
            name={f.name as keyof ApiSchemas["RegisterRequest"]}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{f.label}</FormLabel>
                <FormControl>
                  <Input type={f.type} placeholder={f.placeholder} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        {errorMessage && (
          <p className="text-destructive text-sm">{errorMessage}</p>
        )}

        <Button disabled={isPending || fieldsIsPending} type="submit">
          Зарегистрироваться
        </Button>
      </form>
    </Form>
  );
}
