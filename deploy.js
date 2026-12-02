require('dotenv').config();

const {
  REST,
  Routes,
  SlashCommandBuilder,
  ChannelType
} = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('test')
    .setDescription('command for test'),
    
  new SlashCommandBuilder()
    .setName('channel')
    .setDescription('channel for greetings')
    .addChannelOption(option =>
      option
        .setName('channel')
        .setDescription('channel')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),

  new SlashCommandBuilder()
    .setName('language')
    .setDescription('language for greetings')
    .addStringOption(option =>
      option
        .setName('language')
        .setDescription('ru or en language')
        .setRequired(true)
        .addChoices(
          { name: 'Ru', value: 'ru' },
          { name: 'En', value: 'en' }
        )
    ),
]

const rest = new REST({ version: '10' })
  .setToken(process.env.DISCORD_TOKEN);

async function main() {
  try {
    await rest.put(
      Routes.applicationCommands(
        process.env.APP_ID
      ),
      { body: commands.map(command => command.toJSON() )}
    );
  } catch (error) {
    console.error(error)
  }
}

main();