const { 
  SlashCommandBuilder,
  ChannelType,
  MessageFlags,
  PermissionFlagsBits
} = require('discord.js');

const { updateGuildSettings } = require('../settings');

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

    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild)) {
      return interaction.reply({
        content: 'Not enough perms',
        flags: MessageFlags.Ephemeral
      });
    }

    const channel = interaction.options.getChannel('channel');
    updateGuildSettings(interaction.guildId, { channelId: channel.id });
    await interaction.reply({
      content: `Channel chosen: ${channel}`,
      flags: MessageFlags.Ephemeral
    });
  },
};