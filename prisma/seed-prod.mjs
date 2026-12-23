import { randomBytes, randomUUID, scrypt } from "node:crypto";
import { promisify } from "node:util";
import pg from "pg";

const scryptAsync = promisify(scrypt);
const KEYLEN = 64;

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = await scryptAsync(password, salt, KEYLEN);
  return `${salt}:${derived.toString("hex")}`;
}

function monthsAgo(n, day) {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() - n, day);
}

const contacts = [
  { name: "Ava Thompson", email: "ava.thompson@northwind.io", phone: "+1 (415) 555-0112", company: "Northwind Labs", status: "customer", notes: "Renewed annual plan. Champion for the analytics module." },
  { name: "Marcus Lee", email: "marcus.lee@hooli.com", phone: "+1 (650) 555-0143", company: "Hooli", status: "active", notes: "Evaluating the team tier. Wants SSO before rollout." },
  { name: "Priya Nair", email: "priya.nair@acme.dev", phone: "+44 20 7946 0321", company: "Acme Corp", status: "lead", notes: "Inbound from the pricing page. Booked a demo for next week." },
  { name: "Diego Alvarez", email: "diego.alvarez@globex.com", phone: "+1 (312) 555-0198", company: "Globex", status: "customer", notes: "Expanded to 40 seats last quarter." },
  { name: "Sofia Rossi", email: "sofia.rossi@initech.com", phone: "+39 02 8051 2277", company: "Initech", status: "churned", notes: "Downgraded then cancelled — cited budget cuts. Worth a re-engage next quarter." },
  { name: "Liam O'Brien", email: "liam.obrien@umbrella.co", phone: "+353 1 437 2210", company: "Umbrella Co", status: "lead", notes: "Met at SaaStr. Forwarding to a wider buying committee." },
  { name: "Hana Kim", email: "hana.kim@piedpiper.com", phone: "+1 (206) 555-0167", company: "Pied Piper", status: "active", notes: "In a 30-day trial. Heavy API usage — good upsell signal." },
  { name: "Noah Schmidt", email: "noah.schmidt@vandelay.com", phone: "+49 30 901820", company: "Vandelay Industries", status: "lead", notes: "Requested a security questionnaire." },
  { name: "Emma Dubois", email: "emma.dubois@soylent.com", phone: "+33 1 70 18 99 00", company: "Soylent", status: "customer", notes: "Reference customer — happy to do a case study." },
  { name: "Yuki Tanaka", email: "yuki.tanaka@cyberdyne.com", phone: "+81 3 6743 1200", company: "Cyberdyne Systems", status: "active", notes: "Migrating from a competitor. Onboarding scheduled." },
];

const deals = [
  { title: "Acme — Pilot rollout", value: 12000, stage: "lead", position: 0, company: "Acme Corp", contactEmail: "priya.nair@acme.dev" },
  { title: "Umbrella — Team plan", value: 8400, stage: "lead", position: 1, company: "Umbrella Co", contactEmail: "liam.obrien@umbrella.co" },
  { title: "Hooli — Enterprise SSO", value: 48000, stage: "contacted", position: 0, company: "Hooli", contactEmail: "marcus.lee@hooli.com" },
  { title: "Vandelay — Security review", value: 16500, stage: "contacted", position: 1, company: "Vandelay Industries", contactEmail: "noah.schmidt@vandelay.com" },
  { title: "Pied Piper — Usage upsell", value: 22000, stage: "proposal", position: 0, company: "Pied Piper", contactEmail: "hana.kim@piedpiper.com" },
  { title: "Cyberdyne — Migration", value: 75000, stage: "proposal", position: 1, company: "Cyberdyne Systems", contactEmail: "yuki.tanaka@cyberdyne.com" },
  { title: "Northwind — Annual renewal", value: 36000, stage: "won", position: 6, company: "Northwind Labs", contactEmail: "ava.thompson@northwind.io", closedAt: monthsAgo(0, 9) },
  { title: "Initech — Expansion", value: 9500, stage: "lost", position: 0, company: "Initech", contactEmail: "sofia.rossi@initech.com" },
  { title: "Northwind — Initial contract", value: 18000, stage: "won", position: 0, company: "Northwind Labs", contactEmail: "ava.thompson@northwind.io", closedAt: monthsAgo(5, 12) },
  { title: "Hooli — Q4 expansion", value: 27500, stage: "won", position: 1, company: "Hooli", contactEmail: "marcus.lee@hooli.com", closedAt: monthsAgo(4, 15) },
  { title: "Globex — Add-on seats", value: 19500, stage: "won", position: 2, company: "Globex", contactEmail: "diego.alvarez@globex.com", closedAt: monthsAgo(3, 8) },
  { title: "Soylent — Renewal", value: 22000, stage: "won", position: 3, company: "Soylent", contactEmail: "emma.dubois@soylent.com", closedAt: monthsAgo(3, 20) },
  { title: "Soylent — Onboarding package", value: 33000, stage: "won", position: 4, company: "Soylent", contactEmail: "emma.dubois@soylent.com", closedAt: monthsAgo(2, 18) },
  { title: "Globex — Platform license", value: 52000, stage: "won", position: 5, company: "Globex", contactEmail: "diego.alvarez@globex.com", closedAt: monthsAgo(1, 22) },
];

async function main() {
  const connectionString =
    process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? process.env.DATABASE_URL_POOLED;
  if (!connectionString) {
    console.log("Skipping seed: no DATABASE_URL configured.");
    return;
  }

  const client = new pg.Client({ connectionString });
  await client.connect();

  try {
    // Ensure the admin demo user exists (idempotent; never overwrites existing).
    const existingAdmin = await client.query(
      'SELECT "id" FROM "User" WHERE "username" = $1 LIMIT 1',
      ["admin"],
    );
    if (existingAdmin.rowCount === 0) {
      const passwordHash = await hashPassword("admin123");
      await client.query(
        'INSERT INTO "User" ("id", "username", "passwordHash", "createdAt") VALUES ($1, $2, $3, NOW())',
        [randomUUID(), "admin", passwordHash],
      );
      console.log("Seeded default user: admin");
    } else {
      console.log("Default user already exists; skipping.");
    }

    // Seed sample contacts and deals only when both tables are empty.
    const contactCountRes = await client.query('SELECT COUNT(*)::int AS count FROM "Contact"');
    const dealCountRes = await client.query('SELECT COUNT(*)::int AS count FROM "Deal"');

    if (contactCountRes.rows[0].count === 0 && dealCountRes.rows[0].count === 0) {
      const emailToId = new Map();
      for (const c of contacts) {
        const id = randomUUID();
        await client.query(
          'INSERT INTO "Contact" ("id", "name", "email", "phone", "company", "status", "notes", "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())',
          [id, c.name, c.email, c.phone, c.company, c.status, c.notes],
        );
        emailToId.set(c.email, id);
      }

      for (const d of deals) {
        const contactId = d.contactEmail ? (emailToId.get(d.contactEmail) ?? null) : null;
        await client.query(
          'INSERT INTO "Deal" ("id", "title", "value", "stage", "position", "company", "contactId", "closedAt", "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())',
          [randomUUID(), d.title, d.value, d.stage, d.position, d.company, contactId, d.closedAt ?? null],
        );
      }
      console.log(`Seeded ${contacts.length} contacts and ${deals.length} deals.`);
    } else {
      console.log("Workspace data already present; skipping sample seed.");
    }
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
