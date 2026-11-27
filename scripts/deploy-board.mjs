/**
 * Puts AI Detective's score board on Cloudflare: creates the D1 database (once),
 * applies the table, deploys the Worker, and writes its address to .env.local
 * as VITE_AI_DETECTIVE_BOARD_URL for the game to use.
 *
 * Sign in once with `npx wrangler@4 login`, then run: node scripts/deploy-board.mjs
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const DIR = 'workers/ai-detective-board';
const TOML = `${DIR}/wrangler.toml`;
const ENV_FILE = '.env.local';
const URL_VAR = 'VITE_AI_DETECTIVE_BOARD_URL';
const DB = 'ai-detective-board';

const wrangler = (args) => execSync(`npx --yes wrangler@4 ${args}`, { cwd: DIR, encoding: 'utf8', stdio: 'pipe' });

function ensureDatabase() {
  const toml = readFileSync(TOML, 'utf8');
  if (!toml.includes('REPLACE_WITH_DATABASE_ID')) return console.log('database already set up');
  let out;
  try {
    out = wrangler(`d1 create ${DB}`);
  } catch (e) {
    // Already exists: look its id up instead.
    out = wrangler('d1 list --json');
    const found = JSON.parse(out).find((d) => d.name === DB);
    if (!found) throw e;
    out = `database_id = "${found.uuid}"`;
  }
  const id = out.match(/database_id\s*=\s*"([0-9a-f-]{36})"/)?.[1] ?? out.match(/"uuid":\s*"([0-9a-f-]{36})"/)?.[1];
  if (!id) throw new Error(`Couldn't read the database id from:\n${out}`);
  writeFileSync(TOML, toml.replace('REPLACE_WITH_DATABASE_ID', id));
  console.log('database created');
}

function deploy() {
  wrangler(`d1 execute ${DB} --remote --file=schema.sql`);
  console.log('table ready');
  const out = wrangler('deploy');
  const url = out.match(/https:\/\/[\w.-]+\.workers\.dev/)?.[0];
  if (!url) throw new Error(`Deployed, but couldn't find the address in:\n${out}`);
  const lines = (existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8').split(/\r?\n/).filter(Boolean) : []).filter((l) => !l.startsWith(`${URL_VAR}=`));
  writeFileSync(ENV_FILE, `${[...lines, `${URL_VAR}=${url}`].join('\n')}\n`);
  console.log(`board live at ${url}; saved to ${ENV_FILE}`);
}

ensureDatabase();
deploy();
