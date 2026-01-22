import { v } from "convex/values";
import { internalMutation } from "../_generated/server";


export const upsertFromClerk = internalMutation({
    args: {
        event_type: v.string(),
        data: v.any(),
    },
    handler: async (ctx, { data, event_type }) => {

        console.log("entro a la funcion")

        const existingUser = await ctx.db
            .query("user")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", data.id))
            .unique();

        if (event_type === "user.created") {
            if (existingUser) {
                return;
            }

            await ctx.db.insert("user", {
                clerkId: data.id,
                pro: false,
            });
        }
    },
});