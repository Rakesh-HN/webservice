// Example: Confirm add to cart
document.querySelectorAll('a[href*="/add_to_cart"]').forEach(link => {
    link.addEventListener('click', (e) => {
        if (!confirm('Add to cart?')) e.preventDefault();
    });
});