import { publicRqClient } from "@shared/api/instance";

export function useLoginFields() {
  const { data, isPending } = publicRqClient.useQuery(
    "get",
    "/auth/login/form",
  );

  return {
    fields: data?.fields ?? [],
    fieldsIsPending: isPending,
  };
}
