# payzucell-mcp

MCP server for the [PayzuCell](https://docs.payzucell.com.br/docs/cell/sobre) API. Lets any MCP-compatible AI client manage the mobile lines of your company: plans, SIMs and eSIMs, charges, invoices, wallet and webhooks.

It covers every operation of the public contract that acts on your company.

AI agents: read [AGENTS.md](AGENTS.md).

## Hosted server (no install)

```
https://mcp.payzucell.com.br/mcp
```

Authentication is OAuth: the browser asks for your API key once, and no credential is stored in your client config.

- **Claude (web, desktop, mobile)** — Settings, Connectors, Add custom connector, paste the URL above.
- **Claude Code** — `claude mcp add --transport http payzucell https://mcp.payzucell.com.br/mcp`
- **Cursor / Windsurf / VS Code** — add `{"url": "https://mcp.payzucell.com.br/mcp"}` to your MCP config.

The hosted server does not hand a line over to someone else: downloading an eSIM and swapping the SIM (marked ¹ below) exist only in the local install. A key that has an IP list works only in the local install.

## Local install (all tools)

```json
{
  "mcpServers": {
    "payzucell": {
      "command": "npx",
      "args": ["-y", "payzucell-mcp"],
      "env": {
        "PAYZUCELL_API_KEY": "<your-api-key>"
      }
    }
  }
}
```

| Variable | Value |
| --- | --- |
| `PAYZUCELL_API_KEY` | API key of your company. The key decides the [environment](https://docs.payzucell.com.br/docs/cell/ambientes), test or live. |
| `PAYZUCELL_API_URL` | Optional. Defaults to `https://api.payzucell.com.br`. |

## Conventions

- **Amounts are strings in BRL** with two decimals: `"50.00"`.
- **`external_id`** is required to buy, renew, change plans, pay a charge and top up the wallet: repeating a call with the same value does not duplicate it.
- **Security code**: downloading an eSIM, swapping the SIM and requesting a portability need `security_code`. `lines_security_code` sends it to the e-mail of your company.
- **Tests**: use the test key. Pix is simulated and `charges_simulate_payment` or `wallet_simulate_top_up` marks it as paid.
- **Auto-retry on reads only** (`GET`), on 408, 429, 500, 502, 503 and 504. Other calls are never retried.
- Every tool declares `readOnlyHint` or `destructiveHint`, so clients can tell reads from writes.

## Tools

<!-- tools -->
| Tool | Operation |
|---|---|
| `account_get` | GET /v1/account |
| `plans_list` | GET /v1/plans |
| `plans_get` | GET /v1/plans/{planId} |
| `area_codes_list` | GET /v1/areacodes |
| `activations_create` | POST /v1/activations |
| `activations_get` | GET /v1/activations/{activationId} |
| `lines_list` | GET /v1/lines |
| `lines_search` | POST /v1/lines/search |
| `lines_get` | GET /v1/lines/{lineId} |
| `lines_balance` | GET /v1/lines/{lineId}/balance |
| `lines_consumption` | GET /v1/lines/{lineId}/consumption |
| `lines_biometry` | GET /v1/lines/{lineId}/biometry |
| `lines_update` | PATCH /v1/lines/{lineId} |
| `lines_renew` | POST /v1/lines/{lineId}/renewals |
| `lines_change_plan` | POST /v1/lines/{lineId}/plans |
| `lines_block` | POST /v1/lines/{lineId}/blocks |
| `lines_unblock` | DELETE /v1/lines/{lineId}/block |
| `lines_cancel` | POST /v1/lines/{lineId}/cancellations |
| `lines_undo_cancellation` | DELETE /v1/lines/{lineId}/cancellation |
| `lines_replace_sim` | POST /v1/lines/{lineId}/sims/replacements |
| `lines_security_code` | POST /v1/lines/{lineId}/security/codes |
| `lines_esim` ¹ | POST /v1/lines/{lineId}/esim/downloads |
| `lines_swap_sim` ¹ | POST /v1/lines/{lineId}/sims/swaps |
| `portability_get` | GET /v1/lines/{lineId}/portability |
| `portability_request` | POST /v1/lines/{lineId}/portabilities |
| `portability_cancel` | POST /v1/portabilities/{portabilityId}/cancellations |
| `charges_list` | GET /v1/charges |
| `charges_get` | GET /v1/charges/{chargeId} |
| `charges_pay` | POST /v1/charges/{chargeId}/payments |
| `payments_qr_code` | GET /v1/payments/{paymentId}/qrcode |
| `charges_simulate_payment` | POST /v1/charges/{chargeId}/simulations |
| `invoices_list` | GET /v1/invoices |
| `invoices_get` | GET /v1/invoices/{invoiceId} |
| `invoices_lines` | GET /v1/invoices/{invoiceId}/lines |
| `wallet_get` | GET /v1/wallet |
| `wallet_entries` | GET /v1/wallet/entries |
| `wallet_top_up` | POST /v1/wallet/topups |
| `wallet_simulate_top_up` | POST /v1/wallet/topups/{topUpId}/simulations |
| `cost_centers_list` | GET /v1/costcenters |
| `cost_centers_get` | GET /v1/costcenters/{costCenterId} |
| `cost_centers_create` | POST /v1/costcenters |
| `cost_centers_update` | PATCH /v1/costcenters/{costCenterId} |
| `cost_centers_delete` | DELETE /v1/costcenters/{costCenterId} |
| `cost_centers_assign_lines` | POST /v1/lines/costcenters/batches |
| `line_groups_list` | GET /v1/lines/groups |
| `line_groups_get` | GET /v1/lines/groups/{groupId} |
| `line_groups_create` | POST /v1/lines/groups |
| `line_groups_update` | PATCH /v1/lines/groups/{groupId} |
| `line_groups_delete` | DELETE /v1/lines/groups/{groupId} |
| `tasks_get` | GET /v1/tasks/{taskId} |
| `tasks_results` | GET /v1/tasks/{taskId}/results |
| `webhooks_list` | GET /v1/webhooks |
| `webhooks_get` | GET /v1/webhooks/{webhookId} |
| `webhooks_create` | POST /v1/webhooks |
| `webhooks_update` | PATCH /v1/webhooks/{webhookId} |
| `webhooks_delete` | DELETE /v1/webhooks/{webhookId} |
| `webhook_deliveries_list` | GET /v1/webhooks/deliveries |
| `webhook_deliveries_get` | GET /v1/webhooks/deliveries/{deliveryId} |
| `webhook_deliveries_resend` | POST /v1/webhooks/deliveries/{deliveryId}/attempts |
| `webhook_attempts_list` | GET /v1/webhooks/deliveries/attempts |
| `webhook_attempts_get` | GET /v1/webhooks/deliveries/attempts/{attemptId} |
<!-- /tools -->

¹ Local install only.

## Links

- Documentation: https://docs.payzucell.com.br
- MCP guide: https://docs.payzucell.com.br/docs/cell/mcp
- OpenAPI: https://docs.payzucell.com.br/openapi/cell.json

## Support

https://suporte.payzucell.com.br or contato@payzucell.com.br. Never send your API key in a message.

## License

MIT
