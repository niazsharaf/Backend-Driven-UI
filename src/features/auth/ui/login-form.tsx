import { Button } from "@shared/ui/kit/button";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Form,
} from "@shared/ui/kit/form";
import { Input } from "@shared/ui/kit/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../model/use-login";
import { useLoginFields } from "@features/auth/model/use-login-fields.ts";
import type { ApiSchemas } from "@shared/api/schema";
import { buildSchema } from "@shared/lib/buildSchema.ts";

export function LoginForm() {
  const { errorMessage, isPending, login } = useLogin();

  const { fields } = useLoginFields();

  const loginSchema = buildSchema<ApiSchemas["LoginRequest"]>(fields);

  console.log("fields", fields);

  const form = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = form.handleSubmit(login);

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

        <Button disabled={isPending} type="submit">
          Войти
        </Button>
      </form>
    </Form>
  );
}
