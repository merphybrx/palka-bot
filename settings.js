const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, 'settings.json');

function load() {
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

function save(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function getGuildSettings(guildId) {
  return load()[guildId] ?? { language: 'en', channelId: null };
}

function updateGuildSettings(guildId, patch) {
  const data = load();
  data[guildId] = { ...getGuildSettings(guildId), ...patch };
  save(data);

  return data[guildId];
}

module.exports = { getGuildSettings, updateGuildSettings }