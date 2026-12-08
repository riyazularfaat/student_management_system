import fsExtra from "fs-extra";

await fsExtra.remove("dist");
await fsExtra.copy("templates/index.html", "dist/index.html");
await fsExtra.copy("static", "dist/static");
