import { createOpenApiHttp } from "openapi-msw";
import { CONFIG } from "@shared/model/config.ts";
import type { ApiPath } from "@shared/api/schema";

export const http = createOpenApiHttp<ApiPath>({
  baseUrl: CONFIG.API_BASE_URL,
});
