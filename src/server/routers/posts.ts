import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { posts } from "@/lib/db/schema";
import { protectedProcedure, publicProcedure, router } from "../trpc";

export const postsRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    const allPosts = await ctx.db
      .select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        published: posts.published,
        createdAt: posts.createdAt,
        authorId: posts.authorId,
      })
      .from(posts)
      .where(eq(posts.published, true))
      .orderBy(desc(posts.createdAt));
    return allPosts;
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const post = await ctx.db.query.posts.findFirst({
        where: eq(posts.id, input.id),
      });
      return post;
    }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(200),
        content: z.string().min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const post = await ctx.db.insert(posts).values({
        id: crypto.randomUUID(),
        title: input.title,
        content: input.content,
        published: true,
        authorId: ctx.session.user.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return post;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const post = await ctx.db.query.posts.findFirst({
        where: eq(posts.id, input.id),
      });

      if (!post) {
        throw new Error("Post not found");
      }

      if (post.authorId !== ctx.session.user.id) {
        throw new Error("Not authorized to delete this post");
      }

      await ctx.db.delete(posts).where(eq(posts.id, input.id));
      return { success: true };
    }),
});
