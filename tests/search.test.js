const { parseSearchResults, searchGoogle } = require('../src/search');

describe('search', () => {
  describe('parseSearchResults', () => {
    it('should return empty results for empty data', () => {
      const result = parseSearchResults({});
      expect(result.summary).toBe('');
      expect(result.sources).toEqual([]);
    });

    it('should parse answerBox with answer field', () => {
      const data = {
        answerBox: {
          answer: 'The answer is 42',
          title: 'Quick Answer',
          link: 'http://example.com'
        }
      };
      const result = parseSearchResults(data);
      expect(result.summary).toContain('The answer is 42');
      expect(result.sources).toHaveLength(1);
      expect(result.sources[0].title).toBe('Quick Answer');
      expect(result.sources[0].link).toBe('http://example.com');
    });

    it('should parse answerBox with snippet when no answer', () => {
      const data = {
        answerBox: {
          snippet: 'A snippet here',
          title: 'Snippet Title',
          link: 'http://example.com'
        }
      };
      const result = parseSearchResults(data);
      expect(result.summary).toContain('A snippet here');
    });

    it('should parse answerBox with title as fallback', () => {
      const data = {
        answerBox: {
          title: 'Title Only',
          link: 'http://example.com'
        }
      };
      const result = parseSearchResults(data);
      expect(result.summary).toContain('Title Only');
    });

    it('should use "Jawaban Langsung" as default title for answerBox source', () => {
      const data = {
        answerBox: {
          answer: 'yes',
          link: 'http://example.com'
        }
      };
      const result = parseSearchResults(data);
      expect(result.sources[0].title).toBe('Jawaban Langsung');
    });

    it('should not add source if answerBox has no link', () => {
      const data = {
        answerBox: {
          answer: 'yes'
        }
      };
      const result = parseSearchResults(data);
      expect(result.sources).toHaveLength(0);
    });

    it('should parse knowledgeGraph', () => {
      const data = {
        knowledgeGraph: {
          title: 'Wikipedia',
          description: 'A knowledge graph description',
          website: 'http://wiki.org'
        }
      };
      const result = parseSearchResults(data);
      expect(result.summary).toContain('A knowledge graph description');
      expect(result.sources).toHaveLength(1);
      expect(result.sources[0].title).toBe('Wikipedia');
      expect(result.sources[0].link).toBe('http://wiki.org');
    });

    it('should not add source if knowledgeGraph has no website', () => {
      const data = {
        knowledgeGraph: {
          title: 'Test',
          description: 'Desc'
        }
      };
      const result = parseSearchResults(data);
      expect(result.sources).toHaveLength(0);
    });

    it('should parse organic results (max 4)', () => {
      const data = {
        organic: [
          { title: 'Result 1', link: 'http://1.com', snippet: 'Snippet 1' },
          { title: 'Result 2', link: 'http://2.com', snippet: 'Snippet 2' },
          { title: 'Result 3', link: 'http://3.com', snippet: 'Snippet 3' },
          { title: 'Result 4', link: 'http://4.com', snippet: 'Snippet 4' },
          { title: 'Result 5', link: 'http://5.com', snippet: 'Snippet 5' }
        ]
      };
      const result = parseSearchResults(data);
      expect(result.sources).toHaveLength(4);
      expect(result.summary).toContain('Snippet 1');
      expect(result.summary).toContain('Snippet 4');
      expect(result.summary).not.toContain('Snippet 5');
    });

    it('should combine all sections into summary', () => {
      const data = {
        answerBox: { answer: 'Box answer', link: 'http://a.com', title: 'A' },
        knowledgeGraph: { description: 'KG desc', title: 'KG', website: 'http://kg.com' },
        organic: [
          { title: 'Org', link: 'http://org.com', snippet: 'Org snippet' }
        ]
      };
      const result = parseSearchResults(data);
      expect(result.summary).toContain('Box answer');
      expect(result.summary).toContain('KG desc');
      expect(result.summary).toContain('Org snippet');
      expect(result.sources).toHaveLength(3);
    });
  });

  describe('searchGoogle', () => {
    it('should call fetch with correct parameters', async () => {
      const mockResponse = {
        ok: true,
        json: async () => ({ organic: [{ title: 'Test', link: 'http://test.com', snippet: 'snippet' }] })
      };
      global.fetch = jest.fn().mockResolvedValue(mockResponse);

      await searchGoogle('test query', 'my-api-key');

      expect(global.fetch).toHaveBeenCalledWith(
        'https://google.serper.dev/search',
        expect.objectContaining({
          method: 'POST',
          headers: {
            'X-API-KEY': 'my-api-key',
            'Content-Type': 'application/json'
          }
        })
      );

      const body = JSON.parse(global.fetch.mock.calls[0][1].body);
      expect(body.q).toBe('test query');
      expect(body.num).toBe(5);
      expect(body.hl).toBe('id');
      expect(body.gl).toBe('id');
    });

    it('should throw on non-ok response', async () => {
      global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 403 });
      await expect(searchGoogle('query', 'key')).rejects.toThrow('Search gagal');
    });

    it('should return parsed results on success', async () => {
      const mockData = {
        organic: [{ title: 'R1', link: 'http://r1.com', snippet: 'Snip 1' }]
      };
      global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => mockData });

      const result = await searchGoogle('test', 'key');
      expect(result.summary).toContain('Snip 1');
      expect(result.sources).toHaveLength(1);
    });
  });
});
