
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

const WHATSAPP_NUMBER = "573213494079";

document.querySelectorAll(".product-card").forEach((product) => {
    let selectedColor = "";
    let selectedSize = "";

    const colorButtons = product.querySelectorAll(".color-dot");
    const sizeButtons = product.querySelectorAll(".size-button");
    const colorLabel = product.querySelector(".selected-color");
    const whatsappButton = product.querySelector(".whatsapp-product");

    colorButtons.forEach((button) => {
        button.addEventListener("click", () => {
            colorButtons.forEach((item) =>
                item.classList.remove("selected")
            );

            button.classList.add("selected");
            selectedColor = button.dataset.color;
            colorLabel.textContent = "Color seleccionado: " + selectedColor;
        });
    });

    sizeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            sizeButtons.forEach((item) =>
                item.classList.remove("selected")
            );

            button.classList.add("selected");
            selectedSize = button.dataset.size;
        });
    });

    whatsappButton.addEventListener("click", () => {
        const reference = product.querySelector(".product-reference").textContent;
        const name = product.querySelector("h3").textContent;

        if (!selectedColor || !selectedSize) {
            alert("Por favor selecciona un color y una talla.");
            return;
        }

        const message =
            `Hola, ALI CIC FASHION. Quiero consultar esta prenda:\n\n` +
            `Producto: ${name}\n` +
            `${reference}\n` +
            `Color: ${selectedColor}\n` +
            `Talla: ${selectedSize}\n\n` +
            `¿Me confirman disponibilidad y precio?`;

        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    });
});
colorButtons.forEach((button) => {
    button.addEventListener("click", () => {

        if (button.disabled || button.classList.contains("agotado")) {
            return;
        }

        colorButtons.forEach((item) =>
            item.classList.remove("selected")
        );

        button.classList.add("selected");

        selectedColor = button.dataset.color;

        colorLabel.textContent =
            "Color seleccionado: " + selectedColor;
    });
});
