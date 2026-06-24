/**
 * Memory/Chat persistence module for SMART KONOHA V1
 */

const MEMORY_KEY = 'konoha_memory';
const MAX_MEMORY_SIZE = 40;

function loadMemory(storage) {
  const saved = storage.getItem(MEMORY_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return [];
    }
  }
  return [];
}

function saveMemory(storage, memory) {
  storage.setItem(MEMORY_KEY, JSON.stringify(memory));
}

function clearMemory(storage) {
  storage.removeItem(MEMORY_KEY);
}

function addToMemory(memory, userMsg, assistantMsg, sources) {
  memory.push({ role: 'user', content: userMsg });
  memory.push({ role: 'assistant', content: assistantMsg, sources: sources });
  if (memory.length > MAX_MEMORY_SIZE) {
    memory.splice(0, 2);
  }
  return memory;
}

function trimMemory(memory) {
  while (memory.length > MAX_MEMORY_SIZE) {
    memory.splice(0, 2);
  }
  return memory;
}

module.exports = {
  MEMORY_KEY,
  MAX_MEMORY_SIZE,
  loadMemory,
  saveMemory,
  clearMemory,
  addToMemory,
  trimMemory
};
