const fs = require("fs/promises");
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");
const { read } = require("fs");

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

            console.log("\nReadfile Operation Starts\n");

            const readfile = await rl.question("Enter the filename to read : ");

            const filedata = await fs.readFile(readfile,"utf-8");

            console.log("\n"+filedata);

          break;

        case 2:
          //write File
          console.log("\nWritefile Operation Starts\n");

          const writefile = await rl.question("Enter new file name : ");

          const filecontents = await rl.question("\nWrite contents for file : ");

          await fs.writeFile(writefile , filecontents , "utf-8");

          console.log("\nFile Created\n");

          break;
          
        case 3:
          //Updatefile 

          console.log("\nUpdatefile Operation Starts\n");

          const updatefile = await rl.question("Enter new file name : ");

          const updatecontents = await rl.question("\nUpdated contents for file : ");

          await fs.writeFile(updatefile , updatecontents , "utf-8");

          console.log("\nFile Updated\n");

          break;

        case 4:
          //Deletefile

          console.log("\nDeletefile Operation Starts\n");

          const deletefile = await rl.question("Enter new file name : ");

          await fs.unlink(deletefile);

          console.log("\nFile Deleted\n");

          break;

        case 5:
          console.log("Exiting");
          break;
        default:
          console.log("Invalid choice! Please select 1 to 5.");
      }
    }
  } catch (err) {
    if (err.code === "ABORT_ERR") {
      console.log("\nForced Exited.");
      process.exit(0);
    }
    throw err;
  } finally {
    rl.close();
  }
}

main();
