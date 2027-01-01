import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // On load the router scrolls to the top once. On a slow phone that came after
    // the visitor had started scrolling and threw them back up, so leave the page
    // alone once it has moved. Links here are plain page loads, and the inline
    // script still brings back the position after the Back button.
    scrollRestoration: () => typeof window === "undefined" || window.scrollY === 0,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
