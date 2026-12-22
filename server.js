const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
dotenv.config({ path: `config.env` });

const app = express();

if (process.env.NODE_ENV == "development") {
  app.use(morgan("dev"));
  console.log("is in dev mode");
}

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`app running on port ${port}`);
});
