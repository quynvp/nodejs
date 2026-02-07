"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const handler_1 = require("./handler");
const port = 3001;
const server = (0, http_1.createServer)(handler_1.handler);
server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
