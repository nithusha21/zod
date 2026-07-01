import * as z from "zod/mini"

const schema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.boolean(),
});

