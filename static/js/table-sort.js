const table = document.getElementsByClassName('sortable')[0];
const tbody = table.tBodies[0];
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

table.tHead.addEventListener('click', (event) => {
    const th = event.target.closest('th');
    if (!th) return;

    // 1. Determine sort direction and update aria-sort
    const isAsc = th.getAttribute('aria-sort') !== 'ascending';
    const direction = isAsc ? 'ascending' : 'descending';

    for (const header of table.tHead.rows[0].cells) {
        header.removeAttribute('aria-sort');
    }
    th.setAttribute('aria-sort', direction);

    // 2. Sort rows using data-value (with textContent as fallback)
    const colIndex = th.cellIndex;
    const isNumeric = th.dataset.type === 'number';
    const rows = Array.from(tbody.rows);

    rows.sort((rowA, rowB) => {
        const cellA = rowA.cells[colIndex];
        const cellB = rowB.cells[colIndex];

        const valA = cellA.dataset.value ?? cellA.textContent.trim();
        const valB = cellB.dataset.value ?? cellB.textContent.trim();

        const comparison = isNumeric
            ? Number(valA) - Number(valB)
            : collator.compare(valA, valB);

        return isAsc ? comparison : -comparison;
    });

    // 3. Re-append rows in their new order
    tbody.append(...rows);
});

