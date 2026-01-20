import express from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./app.js";

const app = express();

app.get("*", (req, res) => {
  const html = renderToString(React.createElement(App));

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Simple SSR</title>
      </head>
      <body>
        <div id="root">${html}</div>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});