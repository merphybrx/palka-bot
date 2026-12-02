const {
  SlashCommandBuilder,
  MessageFlags,
  PermissionFlagsBits
} = require('discord.js');

const { updateGuildSettings } = require('../settings');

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

    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild)) {
      return interaction.reply({
        content: 'Not enough perms',
        flags: MessageFlags.Ephemeral
      });
    }

    const language = interaction.options.getString('language');
    updateGuildSettings(interaction.guildId, { language });
    await interaction.reply({
      content: `Language chosen: ${language}`,
      flags: MessageFlags.Ephemeral
    });
  },
};