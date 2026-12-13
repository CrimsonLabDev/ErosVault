/**
 * Launch Electron against the Next dev server.
 * cmd.exe rejects the Unix prefix `EROSVAULT_DEV=1 electron`.
 */
"use strict";

const { spawn } = require("child_process");
const electron = require("electron");

process.env.EROSVAULT_DEV = "1";

const child = spawn(electron, [".", "--no-sandbox"], {
  stdio: "inherit",
  env: process.env,
  windowsHide: false,
});

child.on("error", (err) => {
  console.error(err);
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code === null ? 1 : code);
});
