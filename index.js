require('dotenv').config();

const {
  Client,
  GatewayIntentBits
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

const testCommand = require('./commands/test');

client.once('clientReady', () => {
  console.log('palka bot started')
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === testCommand.data.name) {
    await testCommand.execute(interaction);
  }
});

client.login(process.env.DISCORD_TOKEN);