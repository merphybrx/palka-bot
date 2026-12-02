const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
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

  async execute(interaction) {

  },
};