import * as z from "zod/v4";

const schema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.boolean(),
});
