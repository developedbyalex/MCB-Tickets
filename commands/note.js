const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('note')
    .setDescription('Add a private staff note to the ticket')
    .addStringOption(option =>
      option.setName('content')
        .setDescription('The note content')
        .setRequired(true)),
  async execute(interaction, client) {
    const note = interaction.options.getString('content');
    
    const embed = new EmbedBuilder()
      .setColor('#ff9900')
      .setTitle('📝 Staff Note')
      .setDescription(note)
      .setFooter({ text: `Added by ${interaction.user.tag}` });

    // Only visible to staff
    await interaction.channel.send({
      embeds: [embed],
      content: `<@&${client.config.supportRole}>`,
      flags: ['SUPPRESS_NOTIFICATIONS']
    });

    await interaction.reply({ content: 'Note added!', ephemeral: true });
  }
}; 