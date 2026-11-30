import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { insertSupportMessage } from "@/lib/support.server";

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(1).max(4000),
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export const Route = createFileRoute("/api/support")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "invalid" }, 400);
        }
        const parsed = schema.safeParse(body);
        if (!parsed.success) return json({ ok: false, error: "invalid" }, 400);
        try {
          const saved = await insertSupportMessage(parsed.data);
          return json(saved);
        } catch {
          return json({ ok: false, error: "unavailable" }, 500);
        }
      },
    },
  },
});
