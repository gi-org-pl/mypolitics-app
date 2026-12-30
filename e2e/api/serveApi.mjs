import { createServer } from "node:http";

import { readQuizDetails, readQuizList } from "./quizReplies.mjs";

// Stands in for the API while the tested build is made and served: it has the
// lists of quizzes, which the pages are prerendered from, and of each quiz by
// its identifier what a list leaves out. Nobody is signed in, no quiz has result
// sections (as the quizzes of the old site have none), and every other
// address is not found. A scenario that needs more mocks it in the browser. Started by `playwright.config.ts` with
// the port as its argument.
const LIST_PATH = "/api/v1/survey";
const SECTIONS_SUFFIX = "/result-sections";
const ACCOUNT_PATH = "/api/v1/account/me";

const [port] = process.argv.slice(2);

const getReply = (address) => {
  const { pathname } = new URL(address);

  if (pathname === LIST_PATH) return [200, readQuizList(address)];
  if (pathname === ACCOUNT_PATH) {
    return [401, { statusCode: 401, message: "Unauthorized" }];
  }

  if (pathname.endsWith(SECTIONS_SUFFIX)) {
    const id = pathname.slice(LIST_PATH.length + 1, -SECTIONS_SUFFIX.length);

    return readQuizDetails(id)
      ? [200, []]
      : [404, { statusCode: 404, message: "Not Found" }];
  }

  const quiz = pathname.startsWith(`${LIST_PATH}/`)
    ? readQuizDetails(pathname.slice(LIST_PATH.length + 1))
    : undefined;

  return quiz ? [200, quiz] : [404, { statusCode: 404, message: "Not Found" }];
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
