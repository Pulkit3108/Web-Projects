const connectToMongo = require("./db");
const express = require("express");
const cors = require('cors')

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
const port = 5000;

app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/notes", require("./routes/notes"));

connectToMongo().then(() => {
  app.listen(port, "127.0.0.1", () => {
    console.log("iNotebook backend listening on port " + port);
  });
}).catch(() => {
  console.error("Unable to connect to the configured database.");
  process.exitCode = 1;
});
