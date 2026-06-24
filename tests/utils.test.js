const { NINJA_EMOTES, RANKS, getRandomEmote, getRank, getOfflineAnswer } = require('../src/utils');

describe('utils', () => {
  describe('NINJA_EMOTES', () => {
    it('should contain 10 emotes', () => {
      expect(NINJA_EMOTES).toHaveLength(10);
    });

    it('should contain expected emotes', () => {
      expect(NINJA_EMOTES).toContain('🍃');
      expect(NINJA_EMOTES).toContain('🔥');
      expect(NINJA_EMOTES).toContain('⚡');
    });
  });

  describe('RANKS', () => {
    it('should contain 5 ranks in order', () => {
      expect(RANKS).toEqual(['D-Rank', 'C-Rank', 'B-Rank', 'A-Rank', 'S-Rank']);
    });
  });

  describe('getRandomEmote', () => {
    it('should return a valid emote from the list', () => {
      for (let i = 0; i < 50; i++) {
        const emote = getRandomEmote();
        expect(NINJA_EMOTES).toContain(emote);
      }
    });

    it('should return a string', () => {
      expect(typeof getRandomEmote()).toBe('string');
    });
  });

  describe('getRank', () => {
    it('should return D-Rank for text <= 50 chars', () => {
      expect(getRank('hi')).toBe('D-Rank');
      expect(getRank('a'.repeat(50))).toBe('D-Rank');
    });

    it('should return C-Rank for text > 50 and <= 150 chars', () => {
      expect(getRank('a'.repeat(51))).toBe('C-Rank');
      expect(getRank('a'.repeat(150))).toBe('C-Rank');
    });

    it('should return B-Rank for text > 150 and <= 300 chars', () => {
      expect(getRank('a'.repeat(151))).toBe('B-Rank');
      expect(getRank('a'.repeat(300))).toBe('B-Rank');
    });

    it('should return A-Rank for text > 300 and <= 500 chars', () => {
      expect(getRank('a'.repeat(301))).toBe('A-Rank');
      expect(getRank('a'.repeat(500))).toBe('A-Rank');
    });

    it('should return S-Rank for text > 500 chars', () => {
      expect(getRank('a'.repeat(501))).toBe('S-Rank');
      expect(getRank('a'.repeat(1000))).toBe('S-Rank');
    });

    it('should return D-Rank for empty string', () => {
      expect(getRank('')).toBe('D-Rank');
    });
  });

  describe('getOfflineAnswer', () => {
    it('should respond to greetings with "halo"', () => {
      const result = getOfflineAnswer('halo');
      expect(result).toContain('Halo juga, shinobi!');
    });

    it('should respond to greetings with "hai"', () => {
      const result = getOfflineAnswer('hai');
      expect(result).toContain('Halo juga, shinobi!');
    });

    it('should be case-insensitive for greetings', () => {
      expect(getOfflineAnswer('HALO')).toContain('Halo juga, shinobi!');
      expect(getOfflineAnswer('HAI')).toContain('Halo juga, shinobi!');
    });

    it('should respond to identity questions', () => {
      const result = getOfflineAnswer('siapa kamu');
      expect(result).toContain('SMART KONOHA V1');
    });

    it('should respond to file-related messages', () => {
      const result = getOfflineAnswer('aku upload file');
      expect(result).toContain('File kamu sudah kuterima');
    });

    it('should respond to gambar-related messages', () => {
      const result = getOfflineAnswer('lihat gambar ini');
      expect(result).toContain('File kamu sudah kuterima');
    });

    it('should respond to video-related messages', () => {
      const result = getOfflineAnswer('ini video saya');
      expect(result).toContain('File kamu sudah kuterima');
    });

    it('should return default response for unknown messages', () => {
      const result = getOfflineAnswer('random message xyz');
      expect(result).toContain('Klik 🌐 kalau mau aku cariin di Google');
    });

    it('should handle empty string', () => {
      const result = getOfflineAnswer('');
      expect(result).toContain('Klik 🌐 kalau mau aku cariin di Google');
    });
  });
});
