import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * Groups the flat list of name/value nodes rendered for a container
 * multi-field into entries, splitting on the <hr> separators.
 * @param {Element} cell
 * @returns {Array<Array<Node>>}
 */
function groupEntries(cell) {
  const nodes = [...cell.childNodes].filter(
    (node) => node.nodeType === Node.ELEMENT_NODE
      || (node.nodeType === Node.TEXT_NODE && node.textContent.trim()),
  );

  const entries = [];
  let current = [];
  nodes.forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'HR') {
      if (current.length) entries.push(current);
      current = [];
    } else {
      current.push(node);
    }
  });
  if (current.length) entries.push(current);
  return entries;
}

export default function decorate(block) {
  const cell = block.querySelector(':scope > div > div') || block.firstElementChild || block;
  const entries = groupEntries(cell);

  const table = document.createElement('table');

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Name', 'Value'].forEach((label) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    headRow.append(th);
  });
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement('tbody');
  entries.forEach(([nameNode, valueNode]) => {
    const tr = document.createElement('tr');
    [nameNode, valueNode].forEach((node) => {
      const td = document.createElement('td');
      td.textContent = node ? node.textContent.trim() : '';
      if (node && node.nodeType === Node.ELEMENT_NODE) moveInstrumentation(node, td);
      tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(tbody);

  block.replaceChildren(table);
}
