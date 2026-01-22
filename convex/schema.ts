
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    clerkId: v.string(),
    task: v.string(),
    check: v.boolean(),
  })
    .index("by_clerkId", ["clerkId"]),

  user: defineTable({
    clerkId: v.string(),
    pro: v.boolean(),
  }).index("by_clerkId", ["clerkId"]),
});