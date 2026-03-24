import type { ChatInputCommandInteraction } from 'discord.js';
import BaseSlashCommand from '../../../interfaces/commands/BaseSlashCommand';

class Test extends BaseSlashCommand {
  constructor() {
    super();
    this.setName('test').setDescription('aaaaaaaaaaaaaa');
    // TODO: Add a cooldown to this command and automatic category
    // this.setDMPermission(false);
    // this.setNSFW(false);
    // this.setDevOnly(false);
    // this.setGuildOnly(false);
    // this.setOwnerOnly(false);
    // this.setPremiumOnly(false);
    // this.setRestricted(false);
    // this.setCategory('Information');
    // this.setSubcategory('General');
  }

  async execute(interaction: ChatInputCommandInteraction): Promise<void> {
    await interaction.reply('send');
  }
}

// noinspection JSUnusedGlobalSymbols
export default Test;
