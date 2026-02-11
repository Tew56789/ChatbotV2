// 


require("dotenv").config();
const { Client } = require("@line/bot-sdk");

const lineConfig = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.LINE_CHANNEL_SECRET,
};

if (!lineConfig.channelAccessToken) {
  throw new Error("Missing LINE_CHANNEL_ACCESS_TOKEN in .env");
}

const lineClient = new Client(lineConfig);

module.exports = {
  lineConfig,
  lineClient,
};
