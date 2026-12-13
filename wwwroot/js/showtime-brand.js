/* Color the visible brand name without changing links, inputs or stored values. */
(() => {
  const excluded = 'script, style, title, textarea, input, select, option, code, pre, svg, .showtime-wordmark';
  function brandText(root) {
    if (root.nodeType === Node.ELEMENT_NODE && root.closest(excluded)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = root.nodeType === Node.TEXT_NODE ? [root] : [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!node.parentElement || node.parentElement.closest(excluded)) return;
      const value = node.nodeValue;
      const matches = [...value.matchAll(/\bshowTime(?=\b|Book)/g)];
      if (!matches.length) return;
      const fragment = document.createDocumentFragment();
      let offset = 0;
      matches.forEach(match => {
        fragment.append(document.createTextNode(value.slice(offset, match.index)));
        const mark = document.createElement('span');
        mark.className = 'showtime-wordmark';
        const show = document.createElement('span');
        show.className = 'showtime-wordmark-show';
        show.textContent = 'show';
        const time = document.createElement('span');
        time.className = 'showtime-wordmark-time';
        time.textContent = 'Time';
        mark.append(show, time);
        fragment.append(mark);
        offset = match.index + match[0].length;
      });
      fragment.append(document.createTextNode(value.slice(offset)));
      node.replaceWith(fragment);
    });
  }
  brandText(document.body);
  new MutationObserver(records => {
    records.forEach(record => {
      if (record.type === 'characterData') brandText(record.target);
      else record.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) brandText(node);
      });
    });
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
})();
