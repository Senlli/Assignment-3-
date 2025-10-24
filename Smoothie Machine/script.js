class Smoothie {
    constructor(name, size, flavours, milkType, toppings, sweetener, total) {
        this.name = name;
        this.size = size;
        this.flavours = flavours;
        this.milkType = milkType;
        this.toppings = toppings;
        this.sweetener = sweetener;
        this.total = total;
    }

    getDescription() {
        let desc = `<h2>Hello ${this.name}! Here's your smoothie:</h2>`;
        desc += `<p><strong>Size:</strong> ${this.size}</p>`;
        desc += `<p><strong>Flavours:</strong> ${this.flavours.join(', ')}</p>`;
        desc += `<p><strong>Milk:</strong> ${this.milkType}</p>`;
        desc += `<p><strong>Toppings:</strong> ${this.toppings.length > 0 ? this.toppings.join(', ') : 'None'}</p>`;
        desc += `<p><strong>Sweetener:</strong> ${this.sweetener}</p>`;
        desc += `<p><strong>Total:</strong> $${this.total.toFixed(2)}</p>`;
        return desc;
    }
}

const form = document.getElementById('smoothie-form');
const summary = document.getElementById('order-summary');

// Prices
const sizePrices = { "Small": 3, "Medium": 4, "Large": 5 };
const milkPrices = { "Almond Milk": 1, "Soy Milk": 1, "Coconut Milk": 1, "Regular Milk": 0 };
const extraFlavourPrice = 1; // cada sabor extra
const toppingPrice = 0.5;   // cada topping

form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Ding sound
    const ding = new Audio('clean.mp3');
    ding.play();

    const name = document.getElementById('customer-name').value.trim();
    const size = document.getElementById('size').value;

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    if (!size) {
        alert("Please choose a valid size!");
        return;
    }

    const flavours = Array.from(form.querySelectorAll('fieldset:nth-of-type(1) input[type="checkbox"]:checked'))
        .map(el => el.value);
    if (flavours.length === 0) {
        alert("Please select at least one flavour!");
        return;
    }

    // Type of Milk (Just one)
    const milkEl = form.querySelector('input[name="Milk"]:checked');
    if (!milkEl) {
        alert("Please select a type of milk!");
        return;
    }
    const milkType = milkEl.value;

    const toppings = Array.from(form.querySelectorAll('fieldset:nth-of-type(3) input[type="checkbox"]:checked'))
        .map(el => el.value);

    const sweetenerEl = form.querySelector('input[name="sweetener"]:checked');
    const sweetener = sweetenerEl ? sweetenerEl.value : "Minimum";

    // Total
    let total = 0;
    total += sizePrices[size];                 // price of the size (include 1 flavour)
    if (flavours.length > 1) {                 // extra flavours
        total += (flavours.length - 1) * extraFlavourPrice;
    }
    total += milkPrices[milkType];            // price of the milk
    total += toppings.length * toppingPrice;  // price of the toppings

    const smoothie = new Smoothie(name, size, flavours, milkType, toppings, sweetener, total);

    summary.innerHTML = smoothie.getDescription();

    form.reset();
    summary.classList.add('show');
    void summary.offsetWidth; // restart the animation
    summary.classList.add("show");
});