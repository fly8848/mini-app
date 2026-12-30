const os = require("os");
const path = require("path");

function dataDir() {
  return process.env.MINI_APP_DATA_DIR || path.join(os.homedir(), ".mini-app-data");
}

module.exports = { dataDir };
