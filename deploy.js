require('dotenv').config();

const {
  REST,
  Routes
} = require('discord.js');

const fs = require('node:fs');
const path = require("node:path");

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  commands.push(command.data.toJSON());
}


const rest = new REST({ version: '10' })
  .setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    await rest.put(
    Routes.applicationsCommands(
      process.env.DISCORD_TOKEN
    ),
    { body: commands }
  );
  } catch (error) {
    console.error(error)
  }
})();