import "dotenv/config";
import { createApp } from "./app.js";
import { ai, model } from "./services/geminiClient.js";
import { createSupportReplyGenerator } from "./services/supportService.js";

const port = Number(process.env.PORT) || 8080;
const generateSupportReply = createSupportReplyGenerator({
  client: ai,
  modelName: model,
});
const app = createApp({ generateReply: generateSupportReply });

app.listen(port, () => {
  console.log(
    `AI Customer Support Assistant listening on http://localhost:${port} (model: ${model})`
  );
});
