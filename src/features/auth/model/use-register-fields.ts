import { publicRqClient } from "@shared/api/instance";

export function useRegisterFields() {
  const { data, isPending } = publicRqClient.useQuery(
    "get",
    "/auth/register/form",
    {},
    {},
  );

  console.log("data", data);
  return {
    fields: data?.fields ?? [],
    fieldsIsPending: isPending,
  };
}
