import { v } from "convex/values"
import { mutation } from "../_generated/server"

export const remove = mutation({
    args: {
        id: v.id("tasks"),
    },
    handler: async (ctx, args) => {
        return await ctx.db.delete("tasks", args.id)
    }
})