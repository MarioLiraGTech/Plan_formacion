import { v } from "convex/values";
import { internalMutation } from "../_generated/server";

export const deleteFromClerk = internalMutation({
    args: {
        clerkUserId: v.string(),
    },
    handler: async (ctx, { clerkUserId }) => {
        const user = await ctx.db
            .query('user')
            .withIndex('by_clerkId', (q) => q.eq('clerkId', clerkUserId))
            .unique();

        if (user) {
            await ctx.db.delete(user._id);
        }
    },
});