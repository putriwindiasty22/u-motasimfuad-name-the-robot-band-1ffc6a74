import * as fs from "node:fs";

// Name the Robot Band: one funny robot band name + a few words on its hit song.
const entry =
  "The Ctrl-Alt-Deletes — hit single 'Have You Tried Turning Our Love Off and On Again?' (Still broken.)";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
