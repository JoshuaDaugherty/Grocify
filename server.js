const path = require("path");
const express = require("express");
const { createRequestHandler } = require("expo-server/adapter/express");

const app = express();
const CLIENT_BUILD_DIR = path.join(process.cwd(), "dist/client");
const SERVER_BUILD_DIR = path.join(process.cwd(), "dist/server");

app.use(
  express.static(CLIENT_BUILD_DIR, {
    maxAge: "1h",
    extensions: ["html"],
  }),
);

app.all(
  "/{*all}",
  createRequestHandler({
    build: SERVER_BUILD_DIR,
  }),
);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Grocify server listening on port ${port}`);
});
