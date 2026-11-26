import { z } from "zod";
import { parse } from "../middlewares/errorMiddleware.js";
export function paging(query) {
  return parse(
    z
      .object({
        page: z.coerce.number().int().min(1).max(100000).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(20),
        sort: z.enum(["asc", "desc"]).default("desc"),
        status: z
          .enum(["SUCCESS", "FAILED", "Reviewed", "Unreviewed"])
          .optional(),
        search: z.string().trim().max(120).optional(),
      })
      .strict(),
    query,
  );
}
