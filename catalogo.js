
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-button");
    const productCards = document.querySelectorAll(".product-card");
    const categoryCards = document.querySelectorAll(".category-card");

    function filterProducts(category) {
        productCards.forEach((product) => {
            const productCategory = product.dataset.category;

            product.hidden =
                category !== "todos" && productCategory !== category;
        });

        filterButtons.forEach((button) => {
            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );
        });
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterProducts(button.dataset.filter);
        });
    });

    categoryCards.forEach((card) => {
        card.addEventListener("click", () => {
            filterProducts(card.dataset.category);
        });
    });
});
