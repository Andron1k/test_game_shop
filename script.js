// let list = [1, "hello", true, "123", 0.75, 0];
// console.log(list[1]);
// console.log(list[3]);

// let object = {"number":1, "word":"hello", "bool":true, "string":"123", "float":0.75, "zero":0};
// console.log(object["zero"]);
// console.log(object["word"]);

let cart = [];
const cartInfo = document.getElementById("cart-info");

const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-filter");

const products = [
	{
		id:1,
		title: "FC 27",
		price: 2399,
		discount_index: 0.75,
		discount_price: this.price * this.discount_index,
		category: "Simulator",
		platforms: "PC/PS/XBOX",
		inStock: true,
		isTop: true,
		region: "all",
		age_limit: false,
		description: "Сучасний футбольний симулятор",
		rating: 4.8,
		preview_image: ""
	},
	{
		id:2,
		title: "Arc Raiders",
		price: 1250,
		discount_index: 0.5,
		discount_price: this.price * this.discount_index,
		category: "Shooter",
		platforms: "PC/PS/XBOX",
		inStock: true,
		isTop: true,
		region: "all",
		age_limit: false,
		description: "Кіберпанк Екстракшн-шутер з елементами роботизованої техніки",
		rating: 4.6,
		preview_image: ""
	},
	{
		id:3,
		title: "Grand Theft Auto VI",
		price: 3399,
		discount_index: 1,
		discount_price: this.price * this.discount_index,
		category: "Simulator",
		platforms: "PS/XBOX",
		inStock: true,
		isTop: true,
		region: "all",
		age_limit: true,
		description: "Найбажаніша гра 21 століття. Культова гра серії GTA",
		rating: 5.0,
		preview_image: ""
	},
	{
	    id: 4,
	    title: "The Blood of Dawnwalker",
	    price: 2399,
	    discount_index: 0.8,
	    discount_price: 1919.2,
	    category: "RPG",
	    platforms: "PC/PS5/XBOX",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: true,
	    description: "Темна рольова пригода про героя, який перетворюється на вампіра",
	    rating: 4.8,
	    preview_image: ""
	  },
	  {
	    id: 5,
	    title: "Star Wars: Zero Company",
	    price: 2199,
	    discount_index: 0.85,
	    discount_price: 1869.15,
	    category: "Strategy",
	    platforms: "PC/PS5/XBOX",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: false,
	    description: "Покрокова тактична стратегія у всесвіті Star Wars",
	    rating: 4.6,
	    preview_image: ""
	  },
	  {
	    id: 6,
	    title: "Mina the Hollower",
	    price: 899,
	    discount_index: 0.9,
	    discount_price: 809.1,
	    category: "Action",
	    platforms: "PC/PS5/XBOX/SWITCH",
	    inStock: true,
	    isTop: false,
	    region: "all",
	    age_limit: false,
	    description: "Піксельна пригода про мишку, яка досліджує небезпечний острів",
	    rating: 4.5,
	    preview_image: ""
	  },
	  {
	    id: 7,
	    title: "Resident Evil Requiem",
	    price: 2399,
	    discount_index: 0.8,
	    discount_price: 1919.2,
	    category: "Horror",
	    platforms: "PC/PS5/XBOX/SWITCH 2",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: true,
	    description: "Горор-пригода з дослідженням Раккун-Сіті та двома героями",
	    rating: 4.8,
	    preview_image: ""
	  },
	  {
	    id: 8,
	    title: "Pragmata",
	    price: 2299,
	    discount_index: 0.85,
	    discount_price: 1954.15,
	    category: "Action",
	    platforms: "PC/PS5/XBOX/SWITCH 2",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: false,
	    description: "Науково-фантастична пригода на місячній базі",
	    rating: 4.6,
	    preview_image: ""
	  },
	  {
	    id: 9,
	    title: "Crimson Desert",
	    price: 2499,
	    discount_index: 0.8,
	    discount_price: 1999.2,
	    category: "RPG",
	    platforms: "PC/PS5/XBOX",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: true,
	    description: "Фентезійна пригода з масштабними битвами та відкритим світом",
	    rating: 4.7,
	    preview_image: ""
	  },
	  {
	    id: 10,
	    title: "Zero Parades: For Dead Spies",
	    price: 1699,
	    discount_index: 0.9,
	    discount_price: 1529.1,
	    category: "Adventure",
	    platforms: "PC/PS5/SWITCH 2",
	    inStock: true,
	    isTop: false,
	    region: "all",
	    age_limit: true,
	    description: "Пригодницька гра про шпигунку та розслідування змови",
	    rating: 4.5,
	    preview_image: ""
	  },
	  {
	    id: 11,
	    title: "Control Resonant",
	    price: 2199,
	    discount_index: 0.85,
	    discount_price: 1869.15,
	    category: "Action",
	    platforms: "PC/PS5/XBOX",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: true,
	    description: "Надприродна пригода з битвами та дослідженням Манхеттена",
	    rating: 4.7,
	    preview_image: ""
	  },
	  {
	    id: 12,
	    title: "Pokémon Pokopia",
	    price: 1999,
	    discount_index: 0.9,
	    discount_price: 1799.1,
	    category: "Simulator",
	    platforms: "SWITCH 2",
	    inStock: true,
	    isTop: true,
	    region: "all",
	    age_limit: false,
	    description: "Затишна гра про створення поселення для покемонів",
	    rating: 4.6,
	    preview_image: ""
	  }
];



// Завантажуємо товари з LocalStorage (якщо вони там є)
function loadCart(){
	const savedCart = localStorage.getItem("cart");
	if (savedCart) {
		try {
			const parsed = JSON.parse(savedCart);
			if (Array.isArray(parsed)) {
				cart = parsed;
			} else {
				cart = [];
			}
		} catch(error) {
			cart = [];
		}
	} else {
		cart = [];
	}
}



// Збереження товарів у LocalStorage
function saveCart(){
	localStorage.setItem("cart", JSON.stringify(cart));
}


// Змінюємо лічильник товарів у кошику на сайті (html)
function updateCart(){
	cartInfo.textContent = `Товарів у кошику: ${cart.length}`;
}






// Рендер (відображення карток товарів)
const productsContainer = document.getElementById("products-container");

function renderProducts(productsArray) {
	productsContainer.innerHTML = "";

	productsArray.forEach(function(product){
		const card = document.createElement("div");
		card.classList.add("product-card");

		card.innerHTML = `
			<h3>${product.title}</h3>
			<p class="product-category">Категорія: ${product.category}</p>
			<img src="${product.preview_image}">
			<p class="product-rating">Рейтинг: ${product.rating}</p>
			<p class="product-description">${product.description}</p>
			<p class="product-price">Ціна: ${product.price}₴</p>
			<button class="add-to-cart-btn" data-id="${product.id}">Додати до кошику</button>
		`;


		const addButton = card.querySelector(".add-to-cart-btn");
		addButton.addEventListener("click", function(){
			cart.push(product.id);
			saveCart();
			updateCart();
			console.log(cart);
		});


		productsContainer.appendChild(card);
	});
}

// Функція пошуку + фільтрації та відображення карток товарів
function filterAndRender() {
	const searchText = searchInput.value.toLowerCase().trim();
	const selectedCategory = categorySelect.value;

	const filteredProducts = products.filter(function(product){
		const title = product.title.toLowerCase();
		const description = product.description.toLowerCase();
		const matchesText = searchText === "" || title.includes(searchText) || description.includes(searchText);
		const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

		return matchesText && matchesCategory;
	});

	productsContainer.innerHTML = "";
	renderProducts(filteredProducts);
}



loadCart();
updateCart();
// Функція очищення кошика

filterAndRender();

// Оновлюємо каталог товарів при введені пошуку
searchInput.addEventListener("input", filterAndRender);

// Оновлюємо каталог товарів при виборі категорії (жанру)
categorySelect.addEventListener("change", filterAndRender);


































