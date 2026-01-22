import { v, ConvexError } from "convex/values";
import { mutation } from "./../_generated/server";

export const create = mutation({
  args: {
    task: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return "ta mal";
    }

    const user = await ctx.db
      .query("user")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .unique();

    if (!user) {
      return "Usuario no encontrado";
    }

    if (!user.pro) {
      const tasks = await ctx.db
        .query("tasks")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
        .collect();

      if (tasks.length >= 5) {
        throw new ConvexError("Limite_alcansado_favor_de_pagar");
      }
    }

    return await ctx.db.insert("tasks", {
      task: args.task,
      check: false,
      clerkId: identity.subject,
    });;
  },
});