/**
 * Utility functions for SMART KONOHA V1
 */

const NINJA_EMOTES = ['🍃','🔥','⚡','🌀','💨','👊','✨','🗡️','🙏','💥'];
const RANKS = ['D-Rank','C-Rank','B-Rank','A-Rank','S-Rank'];

function getRandomEmote() {
  return NINJA_EMOTES[Math.floor(Math.random() * NINJA_EMOTES.length)];
}

function getRank(text) {
  if (text.length > 500) return 'S-Rank';
  if (text.length > 300) return 'A-Rank';
  if (text.length > 150) return 'B-Rank';
  if (text.length > 50) return 'C-Rank';
  return 'D-Rank';
}

function getOfflineAnswer(msg) {
  const m = msg.toLowerCase();
  if (m.includes('halo') || m.includes('hai')) return 'Halo juga, shinobi! 🍃🔥 Ada yang bisa Hokage bantu?';
  if (m.includes('siapa kamu')) return 'Aku SMART KONOHA V1🚀! 🍃 Ninja AI yang bisa upload file/foto/video, voice input, auto bacain, auto Google! 💨 Dattebayo!';
  if (m.includes('file') || m.includes('gambar') || m.includes('video')) return 'File kamu sudah kuterima shinobi! 🍃 Klik 🌐 biar aku cariin info lengkapnya di Google! 🔥';
  return 'Klik 🌐 kalau mau aku cariin di Google ya shinobi 🔥 Kalau ngobrol biasa tinggal ⚡kirim aja!';
}

module.exports = {
  NINJA_EMOTES,
  RANKS,
  getRandomEmote,
  getRank,
  getOfflineAnswer
};
