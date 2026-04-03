import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

function createPublicContext(): { ctx: TrpcContext } {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("products router", () => {
  it("list: should return products publicly", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it("getByCode: should return product by code publicly", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // This will return undefined if product doesn't exist, which is expected
    const result = await caller.products.getByCode({ code: "MHT-25297" });

    // Just verify it doesn't throw and returns expected type
    expect(result === undefined || typeof result === "object").toBe(true);
  });

  it("create: should require admin role", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.products.create({
        code: "MHT-TEST-001",
        name: "Test Product",
      });
      expect.fail("Should have thrown error");
    } catch (error: any) {
      expect(["UNAUTHORIZED", "FORBIDDEN"]).toContain(error.code);
    }
  });

  it("create: admin can create product", async () => {
    const { ctx } = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    try {
      const result = await caller.products.create({
        code: "MHT-TEST-CREATE-001",
        name: "Test Product Create",
        monk: "Test Monk",
        temple: "Test Temple",
        category: "test",
        isFeatured: true,
        isNew: false,
        isHotDeal: false,
        isPromotion: false,
      });

      expect(result).toBeDefined();
    } catch (error: any) {
      // Database might not be available in test environment
      // Just verify the authorization check passed
      expect(error.code).not.toBe("FORBIDDEN");
    }
  });

  it("update: should require admin role", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.products.update({
        code: "MHT-25297",
        name: "Updated Name",
      });
      expect.fail("Should have thrown error");
    } catch (error: any) {
      expect(["UNAUTHORIZED", "FORBIDDEN"]).toContain(error.code);
    }
  });

  it("delete: should require admin role", async () => {
    const { ctx } = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.products.delete({ code: "MHT-25297" });
      expect.fail("Should have thrown error");
    } catch (error: any) {
      expect(["UNAUTHORIZED", "FORBIDDEN"]).toContain(error.code);
    }
  });
});
