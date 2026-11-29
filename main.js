const fs = require("fs/promises");
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function main() {
  const rl = readline.createInterface({ input, output });
  let choice = 0;

  console.log(
    "Welcome to Terminal Based FileManager\n" +
      "1. Read File\n" +
      "2. Write File\n" +
      "3. Update File\n" +
      "4. Delete File\n" +
      "5. Exit\n",
  );

  try {
    while (choice !== 5) {
      choice = Number(await rl.question("Enter Your choice: "));

      switch (choice) {
        case 1:
            //Read File

            console.log("Readfile Operation Starts\n");

            const filename = await rl.question("Enter the file name : ");

            const filedata = await fs.readFile(filename,"utf-8");

            console.log(filedata);

          break;
        case 2:
          console.log("writefile");
          break;
        case 3:
          console.log("updatefile");
          break;
        case 4:
          console.log("deletefile");
          break;
        case 5:
          console.log("exiting");
          break;
        default:
          console.log("Invalid choice! Please select 1 to 5.");
      }
    }
  } catch (err) {
    if (err.code === "ABORT_ERR") {
      console.log("\nExited.");
      process.exit(0);
    }
    throw err;
  } finally {
    rl.close();
  }
}

main();
