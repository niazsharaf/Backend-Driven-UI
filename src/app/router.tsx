import { createBrowserRouter } from "react-router-dom";
import { App } from "./App.tsx";
import { ROUTES } from "../shared/model/routes.ts";
import { Providers } from "./providers.tsx";
import { protectedLoader, ProtectedRoute } from "./protected-route.tsx";

export const router = createBrowserRouter([
  {
    element: (
      <Providers>
        <App />
      </Providers>
    ),
    children: [
      {
        loader: protectedLoader,
        element: (
          <>
            <ProtectedRoute />
          </>
        ),
        children: [
          {
            path: ROUTES.HOME,
            lazy: () => import("@features/home/home.page.tsx"),
          },
        ],
      },
      {
        path: ROUTES.REGISTER,
        lazy: () => import("@features/auth/register.page.tsx"),
      },
      {
        path: ROUTES.LOGIN,
        lazy: () => import("@features/auth/login.page.tsx"),
      },
    ],
  },
]);
