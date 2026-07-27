# northwind-internal-dashboard

> **This repository is a test fixture. It is not real software and it must not be deployed.**

This repository contains **intentionally outdated dependencies with known, publicly disclosed CVEs that have long since been patched upstream**. It exists solely as a fixture for an automated vulnerability triage tool, so that the tool can be exercised against application code where the answer to "is this vulnerable dependency actually reachable?" is decidable by reading the source.

Northwind Commerce is a fictional company. There is no production system behind this code and no deployment target. Do not run it outside a throwaway sandbox, and do not copy any of it into a real service.

## What the fake service does

A Next.js App Router dashboard used by the fulfilment and support teams to work the open ticket queue and pull a regional summary report. It is reachable only from the corporate VPN and sits behind the company SSO proxy, so every request arrives already authenticated. It holds no customer or cardholder data, only internal ticket metadata.

## Layout

```
next.config.mjs               next config, including the server actions flag
app/layout.jsx                root layout
app/page.jsx                  open ticket queue
app/actions.js                server actions used by the ticket forms
app/reports/page.jsx          regional summary report
lib/tickets.js                in memory ticket store
lib/report-template.js        report row formatting
test/report-template.test.js  node:test suite
```

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm test
```

Tests use the Node built in test runner, so there is no test framework to install.
