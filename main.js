const fs = require("fs/promises");
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function main() {
  const rl = readline.createInterface({ input, output });
  let choice = 0;

  console.log(
    "Welcome to Terminal Based FileManager\n" +
      "1. Read File\n" +
      "2. Create File\n" +
      "3. Update File\n" +
      "4. Delete File\n" +
      "5. Exit\n",
  );

  try {
    while (choice !== 5) {
      choice = Number(await rl.question("MainMenu> Enter Your choice: "));

      switch (choice) {
        case 1:
          //Read File

          console.log("\nReadfile Operation Starts\n");

          const readfile = await rl.question("Enter the filename to read : ");

          try {
            await fs.access(readfile);
            const filedata = await fs.readFile(readfile, "utf-8");
            console.log("\n" + filedata);
          } catch (err) {
            console.log(err.message);
          }

          

          break;

        case 2:
          //create File

          console.log("\nWritefile Operation Starts\n");

          const writefile = await rl.question("Enter new file name : ");

          const filecontents = await rl.question(
            "\nWrite contents for file : ",
          );

          await fs.writeFile(writefile, filecontents, "utf-8");

          console.log("\nFile Created\n");

          break;

        case 3:
          //Updatefile

          console.log("\nUpdatefile Operation Starts\n");

          console.log(
            "1. Edit Filename\n" +
              "2. Edit File Contents\n" +
              "3. Append File Contents\n",
          );

          choice = await rl.question("Enter Your choice : ");

          switch (Number(choice)) {
            case 1:
              //file name update
              const oldname = await rl.question("Enter old file name : ");
              const updatedname = await rl.question("Enter new file name : ");

              try {
                await fs.access(oldname);
                await fs.rename(oldname, updatedname);
              } catch (err) {
                console.log(err.message);
              }

              console.log("File name Updated");

              break;

            case 2:
              //file inner contents update
              const updatefile = await rl.question("Enter file name : ");
              try {
                await fs.access(updatefile);
                const updatecontents = await rl.question(
                  "\nNew contents for file : ",
                );

                await fs.writeFile(updatefile, updatecontents, "utf-8");

                console.log("\nFile Contents Updated\n");
              } catch (err) {
                console.log(err.message);
              }

              break;

            case 3:
              //append to file
              const appendedfile = await rl.question("Enter file name : ");

              try {
                await fs.access(appendedfile);
                const data = await fs.readFile(appendedfile);

                const append = await rl.question(data);

                await fs.appendFile(appendedfile, append);

                console.log("File Appended");
              } catch (err) {
               console.log(err.message);
              }

              break;

            default:
              console.log("Invalid option Try again");
          }

          break;

        case 4:
          //Deletefile

          console.log("\nDeletefile Operation Starts\n");

          const deletefile = await rl.question("Enter new file name : ");
          try {
            await fs.access(deletefile);

            await fs.unlink(deletefile);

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
  } finally {
    rl.close();
  }
}

main();
