import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, adminProcedure } from "./_core/trpc";
import { getAllProducts, getProductByCode, createProduct, updateProduct, deleteProduct } from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    list: publicProcedure.query(() => getAllProducts()),
    getByCode: publicProcedure.input(z.object({ code: z.string() })).query(({ input }) => getProductByCode(input.code)),
    create: adminProcedure
      .input(
        z.object({
          code: z.string(),
          name: z.string(),
          monk: z.string().optional(),
          temple: z.string().optional(),
          type: z.string().optional(),
          material: z.string().optional(),
          province: z.string().optional(),
          year: z.string().optional(),
          category: z.string().optional(),
          image: z.string().optional(),
          lineUrl: z.string().optional(),
          isFeatured: z.boolean().optional(),
          isNew: z.boolean().optional(),
          isHotDeal: z.boolean().optional(),
          isPromotion: z.boolean().optional(),
        })
      )
      .mutation(({ input }) => {
        const data = {
          ...input,
          isFeatured: input.isFeatured ? 1 : 0,
          isNew: input.isNew ? 1 : 0,
          isHotDeal: input.isHotDeal ? 1 : 0,
          isPromotion: input.isPromotion ? 1 : 0,
        };
        return createProduct(data as any);
      }),
    update: adminProcedure
      .input(
        z.object({
          code: z.string(),
          name: z.string().optional(),
          monk: z.string().optional(),
          temple: z.string().optional(),
          type: z.string().optional(),
          material: z.string().optional(),
          province: z.string().optional(),
          year: z.string().optional(),
          category: z.string().optional(),
          image: z.string().optional(),
          lineUrl: z.string().optional(),
          isFeatured: z.boolean().optional(),
          isNew: z.boolean().optional(),
          isHotDeal: z.boolean().optional(),
          isPromotion: z.boolean().optional(),
        })
      )
      .mutation(({ input }) => {
        const { code, ...updates } = input;
        const data = {
          ...updates,
          isFeatured: updates.isFeatured !== undefined ? (updates.isFeatured ? 1 : 0) : undefined,
          isNew: updates.isNew !== undefined ? (updates.isNew ? 1 : 0) : undefined,
          isHotDeal: updates.isHotDeal !== undefined ? (updates.isHotDeal ? 1 : 0) : undefined,
          isPromotion: updates.isPromotion !== undefined ? (updates.isPromotion ? 1 : 0) : undefined,
        };
        return updateProduct(code, data as any);
      }),
    delete: adminProcedure
      .input(z.object({ code: z.string() }))
      .mutation(({ input }) => deleteProduct(input.code)),
  }),
});

export type AppRouter = typeof appRouter;
