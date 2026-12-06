(function () {
  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fallback(text) {
    return '<pre>' + escapeHtml(text) + '</pre>';
  }

  async function render(postId, lang, target) {
    const response = await fetch('posts/' + postId + '.' + lang + '.md');
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    const text = await response.text();
    const html = window.marked ? window.marked.parse(text) : fallback(text);
    target.innerHTML = window.DOMPurify ? window.DOMPurify.sanitize(html) : html;
  }

  window.NeoMarkdown = { render: render };
})();
