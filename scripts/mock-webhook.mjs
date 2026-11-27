// Local stand-in for a GHL inbound webhook, for testing without touching the CRM.
//   node scripts/mock-webhook.mjs            → listens on :4545, logs payloads
//   FAIL_FIRST=2 node scripts/mock-webhook.mjs → first 2 requests return 500 (tests retries)
//   OUT=leads.ndjson node scripts/mock-webhook.mjs → also appends payloads to a file
import { createServer } from "node:http";
import { appendFileSync } from "node:fs";

const port = Number(process.env.PORT || 4545);
let failuresLeft = Number(process.env.FAIL_FIRST || 0);
let count = 0;

createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    count++;
    if (failuresLeft > 0) {
      failuresLeft--;
      console.log(`#${count} ${req.method} ${req.url} → 500 (simulated failure)`);
      res.writeHead(500).end("simulated");
      return;
    }
    console.log(`#${count} ${req.method} ${req.url} → 200`);
    try {
      console.log(JSON.stringify(JSON.parse(body), null, 2));
    } catch {
      console.log(body);
    }
    if (process.env.OUT) appendFileSync(process.env.OUT, body + "\n");
    res.writeHead(200, { "Content-Type": "application/json" }).end('{"status":"Success: request sent to trigger execution server","id":"mock"}');
  });
}).listen(port, () => console.log(`Mock GHL webhook listening on http://localhost:${port}/hook`));
