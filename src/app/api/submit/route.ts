import { NextResponse } from "next/server";
import { z } from "zod/v4";
import { sendSubmissionConfirmation } from "@/lib/email";

const submissionSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  medium: z.string().min(1),
  statement: z.string().min(50).max(3000),
  website: z.string().url().optional().or(z.literal("")),
  instagram: z.string().optional(),
  heardAbout: z.string().optional(),
  mailingList: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = submissionSchema.parse(body);

    // TODO: Upload images to storage (Vercel Blob or S3)
    // TODO: Create Airtable record in "Submissions" table

    if (process.env.RESEND_API_KEY) {
      await sendSubmissionConfirmation({ name: data.name, email: data.email });
    }

    return NextResponse.json({ message: "Submission received successfully" });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid submission data", details: err.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
