import { NextResponse } from "next/server";
import { contactLimits } from "@/config/contact";
import { sendWithResend } from "@/lib/contact/email";
import { handleContactRequest } from "@/lib/contact/handler";
import { createRateLimiter } from "@/lib/contact/rate-limit";

const configuredMax = Number(process.env.CONTACT_RATE_LIMIT_MAX);
const limiter = createRateLimiter({
  ...contactLimits.rateLimit,
  max:
    Number.isInteger(configuredMax) && configuredMax > 0
      ? configuredMax
      : contactLimits.rateLimit.max,
});

export async function POST(request: Request) {
  const result = await handleContactRequest(request, {
    env: process.env,
    limiter,
    send: sendWithResend,
    log: (message) => console.warn(message),
  });

  return NextResponse.json(result.body, {
    status: result.httpStatus,
    headers: { "Cache-Control": "no-store", ...result.headers },
  });
}
