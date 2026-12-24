import { contractServer } from './core/contract.js';
import { version } from '../package.json';
import tools from './tools.json';

export const createCellServer = contractServer({
  name: 'payzucell-mcp',
  title: 'PayzuCell',
  version,
  tools,
  instructions: [
    'Opera a conta da empresa no PayzuCell: linhas, planos, chips, cobranças, faturas, carteira e webhooks.',
    'Valor em dinheiro é texto em reais com duas casas: "50.00".',
    'Confirme linha e valor com o usuário antes de comprar, renovar, trocar de plano, bloquear ou cancelar uma linha.',
  ],
});
