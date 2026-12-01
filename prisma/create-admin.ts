/**
 * Creates or updates an admin account.
 *
 *   npm run admin:create -- --email you@nga.ac.rw --name "Your Name" --role OWNER
 *
 * The password is prompted for, never passed as an argument — CLI arguments
 * land in shell history and in the process list. Re-running for an existing
 * email resets that account's password and revokes its live sessions.
 */
import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import { hashPassword } from "../lib/auth/password";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. Copy .env.example to .env first.");
  process.exit(1);
}

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

function arg(flag: string): string | undefined {
  const i = process.argv.indexOf(`--${flag}`);
  return i !== -1 ? process.argv[i + 1] : undefined;
}

const CTRL_C = "\u0003"; // Ctrl-C
const CTRL_D = "\u0004"; // Ctrl-D (end of input)
const DELETE = "\u007f"; // Delete / Backspace

/** Reads a line without echoing it to the terminal. */
async function readPassword(prompt: string): Promise<string> {
  stdout.write(prompt);
  const wasRaw = stdin.isRaw;
  stdin.setRawMode?.(true);

  return new Promise((resolve) => {
    let value = "";

    const finish = () => {
      stdin.setRawMode?.(wasRaw ?? false);
      stdin.off("data", onData);
      stdin.off("end", finish);
      stdout.write("\n");
      resolve(value);
    };

    // A chunk is not a keystroke: pasting a password, or piping input,
    // delivers many characters at once. Walk them one at a time.
    const onData = (chunk: Buffer) => {
      for (const char of chunk.toString("utf8")) {
        if (char === "\n" || char === "\r" || char === CTRL_D) {
          finish();
          return;
        }
        if (char === CTRL_C) {
          stdin.setRawMode?.(wasRaw ?? false);
          stdout.write("\n");
          process.exit(130);
        }
        if (char === DELETE || char === "\b") {
          value = value.slice(0, -1);
          continue;
        }
        // Skip stray control codes (arrow keys and the like).
        if (char >= " ") value += char;
      }
    };

    stdin.on("data", onData);
    // Piped or redirected input ends without a trailing newline. Without this
    // the promise would never settle and the script would exit silently.
    stdin.on("end", finish);
    stdin.resume();
  });
}

/** Reads the first line of piped stdin as the password. */
async function readPipedPassword(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of stdin) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString("utf8").split(/\r?\n/)[0] ?? "";
}

async function main() {
  // Created only if something actually needs prompting — a readline interface
  // attached to stdin would otherwise swallow piped password input.
  let rl: ReturnType<typeof createInterface> | undefined;
  const ask = async (question: string) => {
    rl ??= createInterface({ input: stdin, output: stdout });
    return rl.question(question);
  };

  const email = (arg("email") ?? (await ask("Email: "))).trim().toLowerCase();
  const name = (arg("name") ?? (await ask("Full name: "))).trim();
  const role = (arg("role") ?? "OWNER").toUpperCase();

  rl?.close();

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw new Error(`"${email}" is not a valid email address.`);
  }
  if (!name) throw new Error("A name is required.");
  if (role !== "OWNER" && role !== "EDITOR") {
    throw new Error(`Role must be OWNER or EDITOR, got "${role}".`);
  }

  // Interactive: prompt twice with no echo. Non-interactive (piped or
  // redirected, e.g. provisioning the first admin on a host): take the first
  // line of stdin and skip confirmation, the way `--password-stdin` tools do.
  let password: string;
  if (stdin.isTTY) {
    password = await readPassword("Password (min 12 chars): ");
    const again = await readPassword("Confirm password: ");
    if (password !== again) throw new Error("Passwords did not match.");
  } else {
    password = await readPipedPassword();
  }

  if (password.length < 12) {
    throw new Error("Password must be at least 12 characters.");
  }

  const passwordHash = await hashPassword(password);
  const existing = await db.adminUser.findUnique({ where: { email } });

  const user = await db.adminUser.upsert({
    where: { email },
    create: { email, name, role, passwordHash },
    update: { name, role, passwordHash, isActive: true },
  });

  if (existing) {
    // A password reset must not leave old sessions alive.
    const { count } = await db.session.deleteMany({
      where: { userId: user.id },
    });
    console.log(
      `\nUpdated ${user.email} (${user.role}). Revoked ${count} session(s).`,
    );
  } else {
    console.log(
      `\nCreated ${user.email} (${user.role}). Sign in at /admin/login.`,
    );
  }
}

main()
  .catch((error) => {
    console.error(`\n${error instanceof Error ? error.message : error}`);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
