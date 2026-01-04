require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

// 🔧 TRIGGERS
const DELETE_TRIGGERS = ["afford", "category", "spawn"];
const KICK_TRIGGERS = ["verification", "spawn"];

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (!message.guild) return;
  if (!message.content) return;

  const content = message.content.toLowerCase();

  // 🗑️ DELETE MESSAGE
  if (DELETE_TRIGGERS.some(word => content.includes(word))) {
    if (message.deletable) {
      await message.delete().catch(() => {});
    }
  }

  // 👢 KICK USER / BOT
  if (KICK_TRIGGERS.some(word => content.includes(word))) {
    const member = await message.guild.members
      .fetch(message.author.id)
      .catch(() => null);

    if (!member) return;
    if (!member.kickable) return;

    await member
      .kick("AutoKick trigger detected")
      .catch(() => {});
  }
});

client.login(process.env.TOKEN);

