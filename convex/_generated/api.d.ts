/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as http from "../http.js";
import type * as stripe from "../stripe.js";
import type * as tasks_create from "../tasks/create.js";
import type * as tasks_delete from "../tasks/delete.js";
import type * as tasks_read from "../tasks/read.js";
import type * as tasks_update from "../tasks/update.js";
import type * as user_delete from "../user/delete.js";
import type * as user_pay from "../user/pay.js";
import type * as user_upsert from "../user/upsert.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  http: typeof http;
  stripe: typeof stripe;
  "tasks/create": typeof tasks_create;
  "tasks/delete": typeof tasks_delete;
  "tasks/read": typeof tasks_read;
  "tasks/update": typeof tasks_update;
  "user/delete": typeof user_delete;
  "user/pay": typeof user_pay;
  "user/upsert": typeof user_upsert;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
