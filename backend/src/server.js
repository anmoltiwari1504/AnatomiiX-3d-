require("dotenv").config();

const app = require("./app");
const { connectDatabase } = require("./config/database");
const { ensureConfiguredAdmin } = require("./services/auth.service");

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  await ensureConfiguredAdmin();

  app.listen(port, () => {
    console.log(`AnatomiX 3D API listening on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
