const container = document.getElementById('resourceContainer');

// INTENTIONALLY DUPLICATED IMPLEMENTATION
resources.forEach(r => {
 container.appendChild(ResourceCard(r));
});

// TODO:
// Create a reusable ResourceCard component/function.
// Use the component to render each resource.

function ResourceCard(r) {
 const card = document.createElement('div');

 card.className = 'card';

 card.innerHTML = `
        <h2>${r.title}</h2>
        <p><strong>${r.category}</strong></p>
        <p>${r.description}</p>
        <button>View Resource</button>
    `;

 card.querySelector('button').addEventListener('click', () => {
  document.getElementById('status').textContent = `Selected: ${r.title}`;
 });

 return card;
}