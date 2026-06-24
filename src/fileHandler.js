/**
 * File handling module for SMART KONOHA V1
 */

function buildFileContext(files) {
  if (!files || files.length === 0) return '';

  let context = '\n\nFILE YANG DIUPLOAD:\n';
  for (const f of files) {
    if (f.type === 'file' && f.content) {
      context += `[FILE: ${f.name}]\n${f.content.substring(0, 3000)}\n\n`;
    } else if (f.type === 'image') {
      context += `[GAMBAR: ${f.name}] User upload foto ini. Analisis isinya. 🖼️\n\n`;
    } else if (f.type === 'video') {
      context += `[VIDEO: ${f.name}] User upload video ini. Jelaskan isinya. 🎥\n\n`;
    }
  }
  return context;
}

function generateFilePreviewHTML(files) {
  return files.map((f, i) =>
    `<div class="file-preview">
      <span>${f.type === 'image' ? '🖼️' : f.type === 'video' ? '🎥' : '📁'} ${f.name}</span>
      <button onclick="removeFile(${i})" style="padding:3px 8px; font-size:11px">❌</button>
    </div>`
  ).join('');
}

function removeFile(files, index) {
  files.splice(index, 1);
  return files;
}

function buildUserMessage(msg, files) {
  let userMsg = msg;
  if (files && files.length > 0) {
    userMsg += '\n\n' + files.map(f => `[${f.type.toUpperCase()}: ${f.name}]`).join(' ');
  }
  return userMsg;
}

module.exports = {
  buildFileContext,
  generateFilePreviewHTML,
  removeFile,
  buildUserMessage
};
