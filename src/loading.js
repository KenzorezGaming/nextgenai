/**
 * Loading screen logic for SMART KONOHA V1
 */

const LOADING_TEXTS = [
  'Mengisi chakra... 🍃',
  'Load jutsu database... 🔥',
  'Sinkronisasi Sharingan... 👁️',
  'Kalibrasi Rasengan... 🌀',
  'Connect ke KonohaNet... ⚡',
  'Siap tempur! 💥'
];

const TARGET_TITLE = 'SMART KONOHA V1🚀';

function getLoadingStatusText(progress) {
  const statusIndex = Math.floor((progress / 100) * (LOADING_TEXTS.length - 1));
  return LOADING_TEXTS[statusIndex];
}

function clampProgress(progress) {
  if (progress > 100) return 100;
  if (progress < 0) return 0;
  return progress;
}

function typeNextChar(currentText) {
  if (currentText.length < TARGET_TITLE.length) {
    return currentText + TARGET_TITLE[currentText.length];
  }
  return currentText;
}

function isLoadingComplete(progress) {
  return progress >= 100;
}

module.exports = {
  LOADING_TEXTS,
  TARGET_TITLE,
  getLoadingStatusText,
  clampProgress,
  typeNextChar,
  isLoadingComplete
};
