#!/usr/bin/env node
import { cleanEnv, str, url } from 'envalid';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createCellServer } from './server.js';

const env = cleanEnv(process.env, {
  PAYZUCELL_API_KEY: str({ desc: 'API key of your company. The key decides the environment: test or live' }),
  PAYZUCELL_API_URL: url({ default: 'https://api.payzucell.com.br', desc: 'Base URL of the PayzuCell API' }),
});

const connection = { authorization: `Bearer ${env.PAYZUCELL_API_KEY}`, baseUrl: env.PAYZUCELL_API_URL };
await createCellServer(connection, { local: true }).connect(new StdioServerTransport());
