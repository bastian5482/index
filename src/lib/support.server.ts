import { getSql } from "@/lib/db";

const SUPABASE_URL = "https://wtvesjqszwxmqwqjcxbu.supabase.co";

/** Insert-only. There is no read path — visitors cannot list messages. */
export async function insertSupportMessage(input: {
  name: string;
  email: string;
  message: string;
}) {
  const sql = await getSql();
  const id = crypto.randomUUID();
  await sql.query(
    `insert into support_messages (id, name, email, message, status) values ($1, $2, $3, $4, 'new')`,
    [id, input.name, input.email, input.message],
  );

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (serviceKey) {
    await fetch(`${process.env.SUPABASE_URL || SUPABASE_URL}/rest/v1/support_messages`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        message: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
      }),
    }).catch(() => undefined);
  }

  return { ok: true as const, id };
}
