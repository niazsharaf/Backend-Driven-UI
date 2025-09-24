import createClient from "openapi-react-query";
import createFetchClient from "openapi-fetch";
import type { ApiPath, ApiSchemas } from "./schema";
import { CONFIG } from "@shared/model/config.ts";
import { useSession } from "@shared/model/session.ts";

export const fetchClient = createFetchClient<ApiPath>({
  baseUrl: "",
});

export const requestClient = createClient(fetchClient);

export const publicFetchClient = createFetchClient<ApiPath>({
  baseUrl: CONFIG.API_BASE_URL,
});

export const publicRqClient = createClient(publicFetchClient);

fetchClient.use({
  async onRequest({ request }) {
    const token = await useSession.getState().refreshToken();

    if (token) {
      request.headers.set("Authorization", `Bearer ${token}`);
    } else {
      return new Response(
        JSON.stringify({
          code: "NOT_AUTHOIZED",
          message: "You are not authorized to access this resource",
        } as ApiSchemas["Error"]),
        {
          status: 401,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    }
  },
});
