const fs = require("fs/promises");
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function main() {
  const rl = readline.createInterface({ input, output });

  console.log(
    "Welcome to Terminal Based FileManager\n" +
      "1. Read File\n" +
      "2. Create File\n" +
      "3. Update File\n" +
      "4. Delete File\n" +
      "5. Exit\n",
  );
  try {
    let choice = 0;
    while (choice !== 5) {
      choice = Number(await rl.question("MainMenu> Enter Your choice: "));
      switch (choice) {
        case 1:
          //Read File
          console.log("\nReadfile Operation Starts\n");
          try {
            const filename = await rl.question("Enter the filename to read : ");
            await fs.access(filename);
            const filedata = await fs.readFile(filename, "utf-8");
            console.log("\n" + filedata);
          } catch (err) {
            console.log(err.message);
          }

          break;

        case 2:
          //create File
          console.log("\nWritefile Operation Starts\n");

          try {
            const filename = await rl.question("Enter new file name : ");
            const filecontents = await rl.question(
              "\nWrite contents for file : ",
            );
            await fs.writeFile(filename, filecontents, "utf-8");
            console.log("\nFile Created\n");
          } catch (err) {
            console.log(err.message);
          }

          break;

        case 3:
          //Updatefile
          console.log("\nUpdatefile Operation Starts\n");

          console.log(
            "1. Edit Filename\n" +
              "2. Edit File Contents\n" +
              "3. Append File Contents\n",
          );

          try {
           choice = await rl.question("Enter Your choice : ");
            switch (Number(choice)) {
              case 1:
                //file name update
                try {
                  const filename = await rl.question("Enter old file name : ");
                  await fs.access(filename);
                  const updatedname = await rl.question(
                    "Enter new file name : ",
                  );
                  await fs.rename(filename, updatedname);
                  console.log("File name Updated");
                } catch (err) {
                  console.log(err.message);
                }

                break;

              case 2:
                //file inner contents update
                try {
                  const filename = await rl.question("Enter file name : ");
                  await fs.access(filename);
                  const updatefilecontents = await rl.question(
                    "\nNew contents for file : ",
                  );
                  await fs.writeFile(filename, updatefilecontents, "utf-8");
                  console.log("\nFile Contents Updated\n");
                } catch (err) {
                  console.log(err.message);
                }

                break;

              case 3:
                //append to file
                try {
                  const filename = await rl.question("Enter file name : ");
                  await fs.access(filename);
                  const data = await fs.readFile(filename);
                  const append = await rl.question(data);
                  await fs.appendFile(data, append);
                  console.log("File Appended");
                } catch (err) {
                  console.log(err.message);
                }
            }
          } catch (err) {
            console.log(err.message);
          }

          break;

        case 4:
          //Deletefile
          console.log("\nDeletefile Operation Starts\n");

          try {
            const filename = await rl.question("Enter new file name : ");
            await fs.access(filename);
            await fs.unlink(filename);
            console.log("\nFile Deleted\n");
          } catch (err) {
            console.log(err.message);
          }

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
    console.log(err.message);
    throw err;
  } finally {
    rl.close();
  }
}

main();
