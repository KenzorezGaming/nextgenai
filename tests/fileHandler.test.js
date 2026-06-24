const { buildFileContext, generateFilePreviewHTML, removeFile, buildUserMessage } = require('../src/fileHandler');

describe('fileHandler', () => {
  describe('buildFileContext', () => {
    it('should return empty string for empty files array', () => {
      expect(buildFileContext([])).toBe('');
    });

    it('should return empty string for null/undefined', () => {
      expect(buildFileContext(null)).toBe('');
      expect(buildFileContext(undefined)).toBe('');
    });

    it('should build context for text file', () => {
      const files = [{ type: 'file', name: 'test.txt', content: 'Hello world' }];
      const result = buildFileContext(files);
      expect(result).toContain('[FILE: test.txt]');
      expect(result).toContain('Hello world');
    });

    it('should truncate file content to 3000 chars', () => {
      const longContent = 'a'.repeat(5000);
      const files = [{ type: 'file', name: 'big.txt', content: longContent }];
      const result = buildFileContext(files);
      expect(result).not.toContain('a'.repeat(5000));
      expect(result).toContain('a'.repeat(3000));
    });

    it('should build context for image file', () => {
      const files = [{ type: 'image', name: 'photo.png' }];
      const result = buildFileContext(files);
      expect(result).toContain('[GAMBAR: photo.png]');
      expect(result).toContain('Analisis isinya');
    });

    it('should build context for video file', () => {
      const files = [{ type: 'video', name: 'clip.mp4' }];
      const result = buildFileContext(files);
      expect(result).toContain('[VIDEO: clip.mp4]');
      expect(result).toContain('Jelaskan isinya');
    });

    it('should handle multiple files', () => {
      const files = [
        { type: 'file', name: 'doc.txt', content: 'content here' },
        { type: 'image', name: 'pic.jpg' },
        { type: 'video', name: 'vid.mp4' }
      ];
      const result = buildFileContext(files);
      expect(result).toContain('[FILE: doc.txt]');
      expect(result).toContain('[GAMBAR: pic.jpg]');
      expect(result).toContain('[VIDEO: vid.mp4]');
    });

    it('should skip file type without content', () => {
      const files = [{ type: 'file', name: 'empty.txt' }];
      const result = buildFileContext(files);
      expect(result).not.toContain('[FILE: empty.txt]');
    });
  });

  describe('generateFilePreviewHTML', () => {
    it('should generate HTML for file type', () => {
      const files = [{ type: 'file', name: 'readme.txt' }];
      const result = generateFilePreviewHTML(files);
      expect(result).toContain('📁');
      expect(result).toContain('readme.txt');
      expect(result).toContain('removeFile(0)');
    });

    it('should generate HTML for image type', () => {
      const files = [{ type: 'image', name: 'photo.png' }];
      const result = generateFilePreviewHTML(files);
      expect(result).toContain('🖼️');
      expect(result).toContain('photo.png');
    });

    it('should generate HTML for video type', () => {
      const files = [{ type: 'video', name: 'clip.mp4' }];
      const result = generateFilePreviewHTML(files);
      expect(result).toContain('🎥');
      expect(result).toContain('clip.mp4');
    });

    it('should handle multiple files with correct indices', () => {
      const files = [
        { type: 'file', name: 'a.txt' },
        { type: 'image', name: 'b.png' },
        { type: 'video', name: 'c.mp4' }
      ];
      const result = generateFilePreviewHTML(files);
      expect(result).toContain('removeFile(0)');
      expect(result).toContain('removeFile(1)');
      expect(result).toContain('removeFile(2)');
    });

    it('should return empty string for empty array', () => {
      expect(generateFilePreviewHTML([])).toBe('');
    });
  });

  describe('removeFile', () => {
    it('should remove file at given index', () => {
      const files = [
        { type: 'file', name: 'a.txt' },
        { type: 'image', name: 'b.png' },
        { type: 'video', name: 'c.mp4' }
      ];
      const result = removeFile(files, 1);
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('a.txt');
      expect(result[1].name).toBe('c.mp4');
    });

    it('should handle removing first item', () => {
      const files = [{ type: 'file', name: 'a.txt' }, { type: 'file', name: 'b.txt' }];
      const result = removeFile(files, 0);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('b.txt');
    });

    it('should handle removing last item', () => {
      const files = [{ type: 'file', name: 'a.txt' }, { type: 'file', name: 'b.txt' }];
      const result = removeFile(files, 1);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('a.txt');
    });
  });

  describe('buildUserMessage', () => {
    it('should return just the message when no files', () => {
      expect(buildUserMessage('hello', [])).toBe('hello');
      expect(buildUserMessage('hello', null)).toBe('hello');
    });

    it('should append file info to message', () => {
      const files = [{ type: 'file', name: 'test.txt' }];
      const result = buildUserMessage('check this', files);
      expect(result).toContain('check this');
      expect(result).toContain('[FILE: test.txt]');
    });

    it('should uppercase file type in output', () => {
      const files = [{ type: 'image', name: 'pic.jpg' }];
      const result = buildUserMessage('look', files);
      expect(result).toContain('[IMAGE: pic.jpg]');
    });

    it('should handle multiple files', () => {
      const files = [
        { type: 'file', name: 'a.txt' },
        { type: 'video', name: 'b.mp4' }
      ];
      const result = buildUserMessage('here', files);
      expect(result).toContain('[FILE: a.txt]');
      expect(result).toContain('[VIDEO: b.mp4]');
    });
  });
});
