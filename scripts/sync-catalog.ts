import "dotenv/config";
import { syncCatalog } from "./seed";

syncCatalog()
  .then(() => { console.log("Catalog synced"); process.exit(0); })
  .catch((error) => { console.error(error); process.exit(1); });
