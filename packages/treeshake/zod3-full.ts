import * as z from "zod3";

const schema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.boolean(),
});
