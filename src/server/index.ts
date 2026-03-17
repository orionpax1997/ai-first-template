import { postsRouter } from "./routers/posts";
import { router } from "./trpc";

export const appRouter = router({
  posts: postsRouter,
});

export type AppRouter = typeof appRouter;
