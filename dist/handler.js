"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = (req, res) => {
    console.log(`Received request for ${req.url}`);
    console.log(`host: ${req.headers.host}`);
    const parseURL = new URL(req.url || "", `http://${req.headers.host}`);
    console.log(`Parsed URL pathname: ${parseURL.pathname}`);
    console.log(`Parsed URL search hostname: ${parseURL.hostname}`);
    console.log(`Parsed URL search port: ${parseURL.port}`);
    console.log(`Parsed URL search protocol: ${parseURL.protocol}`);
    parseURL.searchParams.forEach((value, name) => {
        console.log(`Search Param: ${name} = ${value}`);
    });
    res.end("Hello from Node.js server!");
};
exports.handler = handler;
