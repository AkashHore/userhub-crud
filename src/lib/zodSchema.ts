import z from "zod";

export const formSchema = z.object({
  userName: z
    .string()
    .min(2, { error: "🚨Minimum 2 Characters🚨" })
    .max(12, { error: "🚨Maximum 12 Characters🚨" }),
  userEmail: z
    .email({ error: "🚨Email Address Required🚨" })
    .max(64, { error: "🚨Email Address must not exceed 64 Characters🚨" })
    .endsWith("@gmail.com", { error: "🚨Only Gmail Allowed🚨" }),
  userPhNo: z
    .string()
    .min(1, { error: "🚨Phnone Number Required🚨" })
    .startsWith("+91", {
      error: "🚨Please Include Indian Telephone Code (+91)🚨",
    })
    .length(13, { error: "🚨Phone Number must be 10 digits after +91🚨" }),
  userImage: z.url().endsWith(".jpg", { error: "🚨Only JPG Format Allowed🚨" }),
  userGender: z.string().min(4, { error: "🚨Gender Required🚨" }),
  userState: z.string().max(30, { error: "🚨Maximum 30 Characters🚨" }),
  userDob: z.date({ error: "🚨Date of Birth Required🚨" }),
});

export type FormSchemaType = z.infer<typeof formSchema>;
