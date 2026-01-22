import { v } from "convex/values";
import { mutation } from "./../_generated/server";

export const checked = mutation({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get("tasks", args.id);

    if (!task) {
      throw new Error("Task not found");
    }

    return await ctx.db.patch("tasks", args.id, {
        check: !task.check,
    } );;
  },
});