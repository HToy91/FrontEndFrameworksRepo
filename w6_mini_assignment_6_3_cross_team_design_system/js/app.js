document.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelector('#status').textContent = button.dataset.message;
    });
});