import { query } from ".././_generated/server";

export const read = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      return []
    }

    return await ctx.db
    .query("tasks")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
    .collect();
  },
});