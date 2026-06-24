const { LOADING_TEXTS, TARGET_TITLE, getLoadingStatusText, clampProgress, typeNextChar, isLoadingComplete } = require('../src/loading');

describe('loading', () => {
  describe('constants', () => {
    it('should have 6 loading texts', () => {
      expect(LOADING_TEXTS).toHaveLength(6);
    });

    it('should have correct target title', () => {
      expect(TARGET_TITLE).toBe('SMART KONOHA V1🚀');
    });

    it('should start with initialization text', () => {
      expect(LOADING_TEXTS[0]).toContain('Mengisi chakra');
    });

    it('should end with ready text', () => {
      expect(LOADING_TEXTS[LOADING_TEXTS.length - 1]).toContain('Siap tempur');
    });
  });

  describe('getLoadingStatusText', () => {
    it('should return first text at 0% progress', () => {
      expect(getLoadingStatusText(0)).toBe(LOADING_TEXTS[0]);
    });

    it('should return last text at 100% progress', () => {
      expect(getLoadingStatusText(100)).toBe(LOADING_TEXTS[LOADING_TEXTS.length - 1]);
    });

    it('should return middle texts for intermediate progress', () => {
      const result = getLoadingStatusText(50);
      expect(LOADING_TEXTS).toContain(result);
    });

    it('should return first text for very low progress', () => {
      expect(getLoadingStatusText(5)).toBe(LOADING_TEXTS[0]);
    });
  });

  describe('clampProgress', () => {
    it('should clamp values above 100 to 100', () => {
      expect(clampProgress(150)).toBe(100);
      expect(clampProgress(101)).toBe(100);
    });

    it('should clamp values below 0 to 0', () => {
      expect(clampProgress(-10)).toBe(0);
      expect(clampProgress(-1)).toBe(0);
    });

    it('should not modify values between 0 and 100', () => {
      expect(clampProgress(0)).toBe(0);
      expect(clampProgress(50)).toBe(50);
      expect(clampProgress(100)).toBe(100);
    });
  });

  describe('typeNextChar', () => {
    it('should add first character to empty string', () => {
      expect(typeNextChar('')).toBe('S');
    });

    it('should add next character progressively', () => {
      expect(typeNextChar('S')).toBe('SM');
      expect(typeNextChar('SM')).toBe('SMA');
      expect(typeNextChar('SMA')).toBe('SMAR');
    });

    it('should not add characters when title is complete', () => {
      expect(typeNextChar(TARGET_TITLE)).toBe(TARGET_TITLE);
    });

    it('should build the complete title character by character', () => {
      let text = '';
      for (let i = 0; i < TARGET_TITLE.length; i++) {
        text = typeNextChar(text);
      }
      expect(text).toBe(TARGET_TITLE);
    });
  });

  describe('isLoadingComplete', () => {
    it('should return true for 100', () => {
      expect(isLoadingComplete(100)).toBe(true);
    });

    it('should return true for values above 100', () => {
      expect(isLoadingComplete(150)).toBe(true);
    });

    it('should return false for values below 100', () => {
      expect(isLoadingComplete(99)).toBe(false);
      expect(isLoadingComplete(0)).toBe(false);
    });
  });
});
