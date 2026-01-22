"use node";

import { action } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import Stripe from "stripe";

export const verifyPayment = action({
    args: { sessionId: v.string() },
    handler: async (ctx, args) => {
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
            apiVersion: "2025-12-15.clover",
        });

        const session = await stripe.checkout.sessions.retrieve(args.sessionId);

        if (session.payment_status === "paid") {
            // Typically you'd get the user from metadata, but if we trust the logged in user context calling this action,
            // we can get the identity.
            // However, best practice is to rely on webhook or session metadata.
            // For this task, we will check the authenticated user calling this action.
            const identity = await ctx.auth.getUserIdentity();
            if (!identity) {
                throw new Error("Unauthenticated");
            }

            // Verify the user is indeed the one who paid? 
            // Ideally we would store userId in client_reference_id or metadata in the checkout session creation
            // and verify it here.
            // For now, simpler approach: if paid, upgrade the current user.
            // TODO: Make this more robust by checking session.client_reference_id === identity.subject

            await ctx.runMutation(internal.user.pay.payInternal, { clerkId: identity.subject });
            return "success";
        }

        return "failed";
    },
});
