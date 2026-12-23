import { createServer } from "node:http";

import { readQuizList } from "./readQuizList.mjs";

// Stands in for the API while the tested build is made and served: it has the
// lists of quizzes, which the pages are prerendered from, and nothing else -
// nobody is signed in and every other address is not found. A scenario that
// needs more mocks it in the browser. Started by `playwright.config.ts` with
// the port as its argument.
const LIST_PATH = "/api/v1/survey";
const ACCOUNT_PATH = "/api/v1/account/me";

const [port] = process.argv.slice(2);

const getReply = (address) => {
  const { pathname } = new URL(address);

  if (pathname === LIST_PATH) return [200, readQuizList(address)];
  if (pathname === ACCOUNT_PATH) {
    return [401, { statusCode: 401, message: "Unauthorized" }];
  }

  return [404, { statusCode: 404, message: "Not Found" }];
};

createServer((request, response) => {
  response.setHeader(
    "access-control-allow-origin",
    request.headers.origin ?? "*",
  );
  response.setHeader("access-control-allow-credentials", "true");
  response.setHeader(
    "access-control-allow-methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  );
  response.setHeader(
    "access-control-allow-headers",
    "Content-Type, Authorization",
  );

  if (request.method === "OPTIONS") {
    response.writeHead(204).end();

    return;
  }

  const [status, body] = getReply(`http://localhost:${port}${request.url}`);

  response
    .writeHead(status, { "content-type": "application/json" })
    .end(JSON.stringify(body));
}).listen(Number(port));
