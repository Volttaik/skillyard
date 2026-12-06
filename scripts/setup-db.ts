// Creates the Turso tables and seeds the sample catalogue. Run with: npm run db:setup
import { existsSync } from 'node:fs';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');
else if (existsSync('.env')) process.loadEnvFile('.env');

import('../src/lib/db')
  .then(({ setupDatabase }) => setupDatabase())
  .then(() => { console.log('✓ Database ready'); process.exit(0); })
  .catch(err => { console.error(err); process.exit(1); });
