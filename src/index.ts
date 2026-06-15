#!/usr/bin/env node

import { Command } from "commander";

// Declare the program
const program = new Command();

// add action onto that CLI
program
  .argument("<string>", "string to log")
  .option("-c, --capitalize", "Capitalize the message")
  .action(
    (
      message: string,
      opts: {
        capitalize?: boolean;
      },
    ) => {
      if (opts.capitalize) {
        console.log(message.toUpperCase());
      } else {
        console.log(message);
      }
    },
  )
  .description("Say Hello");

program
  .command("add <numbers...>")
  .action((numbers: number[]) => {
    const total = numbers.reduce((a, b) => a + b, 0);
    console.log(`Total: ${total}`);
  })
  .description("Add numbers and log the total");

// execute the CLI with the given arguments

program.parse(process.argv);
