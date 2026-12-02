const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('channel')
    .setDescription('channel for greetings')
    .addChannelOption(option =>
      option
        .setName('channel')
        .setDescription('channel')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),
  
  async execute(interaction) {

  },
};