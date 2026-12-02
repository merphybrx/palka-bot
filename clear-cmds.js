require('dotenv').config();

const {
  REST,
  Routes
} = require('discord.js');

const rest = new REST({ version: 10 })
  .setToken(process.env.DISCORD_TOKEN);

async function main() {
  try {
    await rest.put(
      Routes.applicationGuildCommands(
        process.env.APP_ID,
        process.env.GUILD_ID
      ),
      { body: [] }
    );

    console.log('local commands deleted');

  } catch (error) {
    console.error(error);
  }
}

main();