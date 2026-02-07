import { createServer } from "http";
import { handler } from "./handler";

const port = 3001;

const server = createServer(handler);

server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
