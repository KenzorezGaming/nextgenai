const { MEMORY_KEY, MAX_MEMORY_SIZE, loadMemory, saveMemory, clearMemory, addToMemory, trimMemory } = require('../src/memory');

describe('memory', () => {
  let mockStorage;

  beforeEach(() => {
    mockStorage = {
      store: {},
      getItem(key) { return this.store[key] || null; },
      setItem(key, value) { this.store[key] = value; },
      removeItem(key) { delete this.store[key]; }
    };
  });

  describe('constants', () => {
    it('should have correct memory key', () => {
      expect(MEMORY_KEY).toBe('konoha_memory');
    });

    it('should have max memory size of 40', () => {
      expect(MAX_MEMORY_SIZE).toBe(40);
    });
  });

  describe('loadMemory', () => {
    it('should return empty array when no saved memory', () => {
      expect(loadMemory(mockStorage)).toEqual([]);
    });

    it('should load and parse saved memory', () => {
      const data = [{ role: 'user', content: 'hello' }];
      mockStorage.setItem(MEMORY_KEY, JSON.stringify(data));
      expect(loadMemory(mockStorage)).toEqual(data);
    });

    it('should return empty array for invalid JSON', () => {
      mockStorage.setItem(MEMORY_KEY, 'not valid json{{{');
      expect(loadMemory(mockStorage)).toEqual([]);
    });

    it('should handle empty string in storage', () => {
      mockStorage.setItem(MEMORY_KEY, '');
      expect(loadMemory(mockStorage)).toEqual([]);
    });
  });

  describe('saveMemory', () => {
    it('should save memory to storage as JSON', () => {
      const data = [{ role: 'user', content: 'test' }];
      saveMemory(mockStorage, data);
      expect(mockStorage.getItem(MEMORY_KEY)).toBe(JSON.stringify(data));
    });

    it('should save empty array', () => {
      saveMemory(mockStorage, []);
      expect(mockStorage.getItem(MEMORY_KEY)).toBe('[]');
    });

    it('should overwrite existing data', () => {
      saveMemory(mockStorage, [{ role: 'user', content: 'first' }]);
      saveMemory(mockStorage, [{ role: 'user', content: 'second' }]);
      const loaded = JSON.parse(mockStorage.getItem(MEMORY_KEY));
      expect(loaded).toHaveLength(1);
      expect(loaded[0].content).toBe('second');
    });
  });

  describe('clearMemory', () => {
    it('should remove memory from storage', () => {
      mockStorage.setItem(MEMORY_KEY, JSON.stringify([{ role: 'user', content: 'test' }]));
      clearMemory(mockStorage);
      expect(mockStorage.getItem(MEMORY_KEY)).toBeNull();
    });

    it('should not throw if memory does not exist', () => {
      expect(() => clearMemory(mockStorage)).not.toThrow();
    });
  });

  describe('addToMemory', () => {
    it('should add user and assistant messages', () => {
      const memory = [];
      const result = addToMemory(memory, 'hello', 'hi there', []);
      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({ role: 'user', content: 'hello' });
      expect(result[1]).toEqual({ role: 'assistant', content: 'hi there', sources: [] });
    });

    it('should include sources in assistant message', () => {
      const memory = [];
      const sources = [{ title: 'Test', link: 'http://test.com' }];
      const result = addToMemory(memory, 'query', 'answer', sources);
      expect(result[1].sources).toEqual(sources);
    });

    it('should trim memory when exceeding MAX_MEMORY_SIZE', () => {
      const memory = [];
      for (let i = 0; i < 20; i++) {
        memory.push({ role: 'user', content: `msg ${i}` });
        memory.push({ role: 'assistant', content: `reply ${i}`, sources: [] });
      }
      expect(memory).toHaveLength(40);
      const result = addToMemory(memory, 'new msg', 'new reply', []);
      expect(result.length).toBeLessThanOrEqual(MAX_MEMORY_SIZE);
    });

    it('should remove oldest messages when trimming', () => {
      const memory = [];
      for (let i = 0; i < 20; i++) {
        memory.push({ role: 'user', content: `msg ${i}` });
        memory.push({ role: 'assistant', content: `reply ${i}`, sources: [] });
      }
      const result = addToMemory(memory, 'newest', 'newest reply', []);
      expect(result[result.length - 1].content).toBe('newest reply');
      expect(result[result.length - 2].content).toBe('newest');
    });
  });

  describe('trimMemory', () => {
    it('should not modify memory under max size', () => {
      const memory = [{ role: 'user', content: 'test' }];
      const result = trimMemory(memory);
      expect(result).toHaveLength(1);
    });

    it('should trim memory exceeding max size', () => {
      const memory = [];
      for (let i = 0; i < 25; i++) {
        memory.push({ role: 'user', content: `msg ${i}` });
        memory.push({ role: 'assistant', content: `reply ${i}`, sources: [] });
      }
      expect(memory).toHaveLength(50);
      const result = trimMemory(memory);
      expect(result.length).toBeLessThanOrEqual(MAX_MEMORY_SIZE);
    });

    it('should remove items in pairs from the beginning', () => {
      const memory = [];
      for (let i = 0; i < 22; i++) {
        memory.push({ role: 'user', content: `msg ${i}` });
        memory.push({ role: 'assistant', content: `reply ${i}`, sources: [] });
      }
      const result = trimMemory(memory);
      expect(result[result.length - 1].content).toBe('reply 21');
    });
  });
});
