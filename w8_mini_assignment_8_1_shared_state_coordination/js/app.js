const searchBox = document.getElementById('searchBox');
const results = document.getElementById('results');
const activeFilter = document.getElementById('activeFilter');
const resultCount = document.getElementById('resultCount');
const state = { searchTerm: '' };

function renderProducts() {
    results.innerHTML = '';

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(state.searchTerm.toLowerCase())
    );

    activeFilter.textContent = state.searchTerm || 'None';
    resultCount.textContent = filtered.length;

    filtered.forEach(product => {
        const div = document.createElement('div');

        div.className = 'product';
        div.innerHTML = `
            <strong>${product.name}</strong><br>
            ${product.category}
        `;

        results.appendChild(div);
    });
}

searchBox.addEventListener('input', (e) => {
    state.searchTerm = e.target.value;
    renderProducts()

    // TODO: synchronize Active Filter and Result Count using shared state.
});

renderProducts();