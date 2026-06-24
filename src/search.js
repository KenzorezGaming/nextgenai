/**
 * Google Search via Serper API module for SMART KONOHA V1
 */

async function searchGoogle(query, apiKey) {
  const res = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ q: query, num: 5, hl: 'id', gl: 'id' })
  });

  if (!res.ok) throw new Error('Search gagal');
  const data = await res.json();
  return parseSearchResults(data);
}

function parseSearchResults(data) {
  const results = [];
  let summary = '';

  if (data.answerBox) {
    summary += (data.answerBox.answer || data.answerBox.snippet || data.answerBox.title) + ' ';
    if (data.answerBox.link) {
      results.push({ title: data.answerBox.title || 'Jawaban Langsung', link: data.answerBox.link });
    }
  }

  if (data.knowledgeGraph) {
    summary += (data.knowledgeGraph.description || '') + ' ';
    if (data.knowledgeGraph.website) {
      results.push({ title: data.knowledgeGraph.title, link: data.knowledgeGraph.website });
    }
  }

  if (data.organic) {
    data.organic.slice(0, 4).forEach(r => {
      summary += r.snippet + ' ';
      results.push({ title: r.title, link: r.link });
    });
  }

  return { summary: summary.trim(), sources: results };
}

module.exports = {
  searchGoogle,
  parseSearchResults
};
