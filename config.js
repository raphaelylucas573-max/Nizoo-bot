
const fs = require('fs-extra')
const envPath = __dirname + '/.env'

if (fs.existsSync(envPath)) {
  require('dotenv').config({ path: envPath })
  try {
    const raw = fs.readFileSync(envPath, 'utf8')
    for (const line of raw.split(/\r?\n/)) {
      const m = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/.exec(line)
      if (!m) continue
      const key = m[1]
      let val = m[2].trim()
      if (!val || /^["'`]/.test(val)) continue
      val = val.replace(/\s+#.*$/, '').trim()
      if (val.includes('#') && (process.env[key] === undefined || val.startsWith(process.env[key]))) {
        process.env[key] = val
      }
    }
  } catch (e) {}
}

//========================= [ REQUIRED VARIABLES ] =========================\\

global.audio = "";
global.video = "";
global.port = process.env.PORT;

global.appUrl = process.env.APP_URL || "";
global.email = "saimsamsun789@gmail.com";
global.location = "Lahore,Pakistan.";

global.mongodb = process.env.MONGODB_URI || "false";
global.allowJids = process.env.ALLOW_JID || "null";
global.blockJids = process.env.BLOCK_JID || "null";
global.DATABASE_URL = process.env.DATABASE_URL || "false";

global.timezone = process.env.TZ || process.env.TIME_ZONE || "Asia/Karachi";
global.github = process.env.GITHUB || "https://github.com/raphaelylucas573-max/Nizoo-bot";
global.gurl = process.env.GURL || "https://whatsapp.com/channel/0029VagJIAr3bbVBCpEkAM07";
global.website = process.env.GURL || "https://whatsapp.com/channel/0029VagJIAr3bbVBCpEkAM07";

global.THUMB_IMAGE = process.env.THUMB_IMAGE || process.env.IMAGE || "https://i.ibb.co/TgwRyHR/Ephoto360-com-166de101e03cd7.jpg" || "https://i.ibb.co/bH1kbX0/a4c0b1af253197d4837ff6760d5b81c0.jpg";

global.caption = process.env.CAPTION || global.caption || "Made With Love 🩷";

global.devs = "";
global.sudo = process.env.SUDO ? process.env.SUDO.replace(/[\s+]/g, '') : "null";
global.owner = process.env.OWNER_NUMBER ? process.env.OWNER_NUMBER.replace(/[\s+]/g, '') : "";

//========================= [ BOT SETTINGS ] =========================\\

global.style = process.env.STYLE || '0';
global.flush = process.env.FLUSH || "false";
global.gdbye = process.env.GOODBYE || process.env.CAN_GOODBYE || "false";

global.wlcm = (String(process.env.WELCOME ?? process.env.CAN_WELCOME ?? "").toLowerCase() === "true" ||
  (!process.env.WELCOME && !process.env.CAN_WELCOME && Math.floor(Math.random() * 3) === 1))
  ? "true" : "false";

global.warncount = process.env.WARN_COUNT || 3;
global.disablepm = process.env.DISABLE_PM || "false";
global.disablegroup = process.env.DISABLE_GROUPS || "false";

global.MsgsInLog = process.env.MSGS_IN_LOG || "false";
global.userImages = process.env.USER_IMAGES || "";
global.waPresence = process.env.WAPRESENCE || "null";

//========================= [ AUTO READ MSGS & CMDS ] =========================\\

global.readcmds = process.env.READ_COMMAND || "false";
global.readmessage = process.env.READ_MESSAGE || "false";
global.readmessagefrom = process.env.READ_MESSAGE_FROM || "null,923xxxxxxxx";

//========================= [ AUTO SAVE & READ STATUS ] =========================\\

global.read_status = process.env.AUTO_READ_STATUS || "true";
global.save_status = process.env.AUTO_SAVE_STATUS || "false";
global.save_status_from = process.env.SAVE_STATUS_FROM || "null,923xxxxxxxx";
global.read_status_from = process.env.READ_STATUS_FROM || "923184474176,923xxxxxxxx";

global.api_smd = "https://api.qasimdev.dpdns.org";
global.scan = "https://suhail-pair.onrender.com";

global.SESSION_ID = process.env.SESSION_ID || "";
global.TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

//========================= [ EXPORT CONFIGURATION ] =========================\\

module.exports = {
  menu: process.env.MENU || "",

  HANDLERS: process.env.PREFIX || ".",
  BRANCH: process.env.BRANCH || "main",
  VERSION: process.env.VERSION || "3.2.0-dev",

  caption: global.caption || "",

  author: process.env.PACK_AUTHER || "NIZOO BOT",
  packname: process.env.PACK_NAME || "NIZOO BOT",

  botname: process.env.BOT_NAME || "NIZOO BOT",
  ownername: process.env.OWNER_NAME || "NIZOO BOT",

  MsgsInLog: global.MsgsInLog || "false",
  warncount: process.env.WARN_COUNT || 3,

  evalCmd: process.env.EVAL_CMD || "false",

  errorChat: process.env.ERROR_CHAT || "",
  KOYEB_API: process.env.KOYEB_API || "false",

  REMOVE_BG_KEY: process.env.REMOVE_BG_KEY || "",
  TELEGRAM_BOT_TOKEN: global.TELEGRAM_BOT_TOKEN || "",

  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
  HF_TOKEN: process.env.HF_TOKEN || process.env.HUGGINGFACE_TOKEN || "",

  HEROKU_API_KEY: process.env.HEROKU_API_KEY || "",
  HEROKU_APP_NAME: process.env.HEROKU_APP_NAME || "",

  antilink_values: process.env.ANTILINK_VALUES || "all",

  HEROKU: process.env.HEROKU_APP_NAME && process.env.HEROKU_API_KEY,

  WORKTYPE: process.env.WORKTYPE || process.env.MODE || "public",

  LANG: (process.env.THEME || "SUHAIL").toUpperCase(),
};

//========================= [ OTHER API SETTINGS ] =========================\\

global.ELEVENLAB_API_KEY = process.env.ELEVENLAB_API_KEY || "";

global.WAIFU_IM_API_KEY = process.env.WAIFU_IM_API_KEY || "hDHzfR9NFFjbJsn6ut8ayELIsXysd7UH8OXHgmW8";

global.aitts_Voice_Id = process.env.AITTS_ID || "37";

//========================= [ BOT RANK ] =========================\\

global.rank = "updated";
global.isMongodb = false;

let file = require.resolve(__filename);

fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(`Update'${__filename}'`);
  delete require.cache[file];
  require(file);
});

// ========================= [ DISABLES IN V.1.2.8 ] ===============================\\
//style : process.env.STYLE || "2",
//readmessage:process.env.READ_MESSAGE|| "false",
//warncount: process.env.WARN_COUNT || 3,
//userImages:process.env.USER_IMAGES|| "text",
//disablepm: process.env.DISABLE_PM || "false",
//MsgsInLog: process.env.MSGS_IN_LOG|| "false",
//readcmds:process.env.READ_COMMANDS|| "false",
//alwaysonline:process.env.WAPRESENCE|| "unavailable",
//read_status: process.env.AUTO_READ_STATUS || "false",
//save_status: process.env.AUTO_SAVE_STATUS || "false",
//aitts_Voice_Id : process.env.AITTS_ID || "37",
//ELEVENLAB_API_KEY: process.env.ELEVENLAB_API_KEY || "",
