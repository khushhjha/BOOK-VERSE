// Book Library Data with More Books
const booksData = {
    recent: [
        { id: 1, title: "The Seven Moons of Maali Almeida", author: "Shehan Karunatilaka", price: 24.99, category: "recent", image: "the seven moon of mali almedia.jpg" },
        { id: 2, title: "Book Lovers", author: "Emily Henry", price: 19.99, category: "recent", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1638867089i/58690308.jpg" },
        { id: 3, title: "The Atlas Six", author: "Olivie Blake", price: 22.99, category: "recent", image: "the atlas six.jpg" },
        { id: 28, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", price: 21.99, category: "recent", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1636978687i/58784475.jpg" }
    ],
    fiction: [
        { id: 4, title: "The Midnight Library", author: "Matt Haig", price: 18.99, category: "fiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1602190253i/52578297.jpg" },
        { id: 5, title: "Klara and the Sun", author: "Kazuo Ishiguro", price: 21.99, category: "fiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1603206535i/54120408.jpg" },
        { id: 6, title: "The Invisible Life of Addie LaRue", author: "V.E. Schwab", price: 20.99, category: "fiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1584633432i/50623864.jpg" },
        { id: 29, title: "The Song of Achilles", author: "Madeline Miller", price: 19.99, category: "fiction", image: "the song of Achillies.jpg" },
        { id: 30, title: "Where the Crawdads Sing", author: "Delia Owens", price: 18.99, category: "fiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1582135294i/36809135.jpg" }
    ],
    nonfiction: [
        { id: 7, title: "Sapiens", author: "Yuval Noah Harari", price: 23.99, category: "nonfiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg" },
        { id: 8, title: "Educated", author: "Tara Westover", price: 19.99, category: "nonfiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1506026635i/35133922.jpg" },
        { id: 9, title: "Atomic Habits", author: "James Clear", price: 17.99, category: "nonfiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1535115320i/40121378.jpg" },
        { id: 31, title: "Becoming", author: "Michelle Obama", price: 22.99, category: "nonfiction", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1528206996i/38746485.jpg" },
        { id: 32, title: "The Power of Now", author: "Eckhart Tolle", price: 16.99, category: "nonfiction", image: "the power of now.jpg" }
    ],
    romance: [
        { id: 10, title: "And Then There Was You", author: "Kara Isaac", price: 16.99, category: "romance", image: "and then there was you.jpg" },
        { id: 11, title: "The Summer I Turned Pretty", author: "Jenny Han", price: 15.99, category: "romance", image: "the summer i turned pretty.avif" },
        { id: 12, title: "Soul Searching", author: "Tonya Bolden", price: 18.99, category: "romance", image: "soul searching.jpg" },
        { id: 33, title: "Great Big Beautiful Life", author: "Emily Henry", price: 17.99, category: "romance", image: "great big beautiful life.jpg" },
        { id: 42, title: "Onyx Storm", author: "Rebecca Yarros", price: 19.99, category: "romance", image: "onyx storm.jpg" }
    ],
    thriller: [
        { id: 13, title: "Gone Girl", author: "Gillian Flynn", price: 19.99, category: "thriller", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1554086139i/19288043.jpg" },
        { id: 14, title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", price: 21.99, category: "thriller", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327868566i/2429135.jpg" },
        { id: 15, title: "The Silent Patient", author: "Alex Michaelides", price: 20.99, category: "thriller", image: "the silent patient.jpeg" },
        { id: 34, title: "Big Little Lies", author: "Liane Moriarty", price: 18.99, category: "thriller", image: "big little lies.jpg" },
        { id: 35, title: "The Woman in the Window", author: "A.J. Finn", price: 19.99, category: "thriller", image: "the woman in the window.jpg" }
    ],
    scientific: [
        { id: 16, title: "A Brief History of Time", author: "Stephen Hawking", price: 22.99, category: "scientific", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1333578746i/3869.jpg" },
        { id: 17, title: "The Elegant Universe", author: "Brian Greene", price: 24.99, category: "scientific", image: "the elegant universe.jpg" },
        { id: 18, title: "Cosmos", author: "Carl Sagan", price: 21.99, category: "scientific", image: "cosmos.jpg" },
        { id: 36, title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", price: 18.99, category: "scientific", image: "astrophysics for people in hurry.webp" }
    ],
    novels: [
        { id: 19, title: "To Kill a Mockingbird", author: "Harper Lee", price: 17.99, category: "novels", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg" },
        { id: 20, title: "1984", author: "George Orwell", price: 16.99, category: "novels", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1532714506i/40961427.jpg" },
        { id: 21, title: "Pride and Prejudice", author: "Jane Austen", price: 15.99, category: "novels", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320399351i/1885.jpg" },
        { id: 37, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 14.99, category: "novels", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1490528560i/4671.jpg" },
        { id: 38, title: "Jane Eyre", author: "Charlotte Brontë", price: 16.99, category: "novels", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1557343311i/10210.jpg" }
    ],
    study: [
        { id: 22, title: "Campbell Biology", author: "Jane B. Reece", price: 89.99, category: "study", image: "camphell book.jpg" },
        { id: 23, title: "Calculus: Early Transcendentals", author: "James Stewart", price: 79.99, category: "study", image: "calculas.jpeg" },
        { id: 24, title: "Organic Chemistry", author: "David R. Klein", price: 84.99, category: "study", image: "organic chemistry.jpg" },
        { id: 39, title: "Physics for Scientists and Engineers", author: "Raymond A. Serway", price: 92.99, category: "study", image: "physics.jpg" }
    ],
    programming: [
        { id: 25, title: "Data Structure", author: "Thomas H. Cormen", price: 34.99, category: "programming", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387741681i/108986.jpg" },
        { id: 26, title: "JavaScript", author: "Douglas Crockford", price: 29.99, category: "programming", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/2998152.jpg" },
        { id: 27, title: "Python", author: "Eric Matthes", price: 32.99, category: "programming", image: "python.jpg" },
        { id: 40, title: "Java", author: "Joshua Bloch", price: 28.99, category: "programming", image: "java.jpg" },
        { id: 41, title: "Design Pattern", author: "Gang of Four", price: 39.99, category: "programming", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348027904i/85009.jpg" }
    ]
};

const authorsData = [
    {
        id: 1,
        name: "Stephen King",
        bio: "Stephen King is an American author of horror, supernatural fiction, suspense, crime, science-fiction, and fantasy novels. His books have sold more than 350 million copies worldwide.",
        books: ["The Shining", "IT", "Pet Sematary", "The Stand"]
    },
    {
        id: 2,
        name: "J.K. Rowling",
        bio: "British author best known for writing the Harry Potter fantasy series. The books have won multiple awards and sold more than 500 million copies worldwide.",
        books: ["Harry Potter Series", "The Casual Vacancy", "Cormoran Strike Series"]
    },
    {
        id: 3,
        name: "Agatha Christie",
        bio: "English writer known for her detective novels, especially those featuring Hercule Poirot and Miss Jane Marple. She is the best-selling novelist of all time.",
        books: ["Murder on the Orient Express", "And Then There Were None", "The Murder of Roger Ackroyd"]
    },
    {
        id: 4,
        name: "George Orwell",
        bio: "English novelist and essayist, journalist and critic. His work is characterized by lucid prose, social criticism, opposition to totalitarianism.",
        books: ["1984", "Animal Farm", "Homage to Catalonia", "Down and Out in Paris and London"]
    },
    {
        id: 5,
        name: "Harper Lee",
        bio: "American novelist widely known for her novel To Kill a Mockingbird. She won the Pulitzer Prize for Fiction in 1961 and received the Presidential Medal of Freedom in 2007.",
        books: ["To Kill a Mockingbird", "Go Set a Watchman"]
    },
    {
        id: 6,
        name: "Jane Austen",
        bio: "English novelist known primarily for her six major novels, which interpret, critique and comment upon the British landed gentry at the end of the 18th century.",
        books: ["Pride and Prejudice", "Sense and Sensibility", "Emma", "Mansfield Park"]
    }
];

// State Management
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';

// DOM Elements
const authorsGrid = document.getElementById('authors-grid');
const favoritesGrid = document.getElementById('favorites-grid');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const favCount = document.getElementById('fav-count');
const cartCount = document.getElementById('cart-count');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const modal = document.getElementById('book-modal');
const modalBody = document.getElementById('modal-body');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Clear stored user data to show login again
    localStorage.removeItem('bookverse_user');
    checkAuthentication();
    displayAllCategorySections();
    displayAuthors();
    updateCounters();
    setupEventListeners();
});

// Authentication Functions
function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('bookverse_user');
    if (isLoggedIn) {
        showMainWebsite();
    } else {
        showAuthModal();
    }
}

function showAuthModal() {
    document.getElementById('auth-modal').style.display = 'flex';
    document.getElementById('main-website').style.display = 'none';
}

function showMainWebsite() {
    document.getElementById('auth-modal').style.display = 'none';
    document.getElementById('main-website').style.display = 'block';
}

function showSignup() {
    document.getElementById('signup-form').style.display = 'block';
    document.getElementById('login-form').style.display = 'none';
}

function showLogin() {
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    if (name && email && password) {
        const userData = { name, email, signupDate: new Date().toISOString() };
        localStorage.setItem('bookverse_user', JSON.stringify(userData));
        showOrderConfirmation(`Welcome to BookVerse, ${name}! 🎉`, 'success');
        showMainWebsite();
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (email && password) {
        const userData = { email, loginDate: new Date().toISOString() };
        localStorage.setItem('bookverse_user', JSON.stringify(userData));
        showOrderConfirmation('Welcome back to BookVerse! 📚', 'success');
        showMainWebsite();
    }
}



// Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('href').substring(1);
            showSection(section);
        });
    });

    // Search
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Modal
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Checkout
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    
    // Logout (optional - add logout button to nav if needed)
    // document.getElementById('logout-btn').addEventListener('click', logout);
}

// Display Functions
function displayAllCategorySections() {
    Object.keys(booksData).forEach(category => {
        const gridId = `${category}-books-grid`;
        const grid = document.getElementById(gridId);
        if (grid) {
            grid.innerHTML = booksData[category].map(book => createBookCard(book)).join('');
        }
    });
}

function createBookCard(book) {
    const isFavorite = favorites.some(fav => fav.id === book.id);
    const isInCart = cart.some(item => item.id === book.id);
    
    const gradients = [
        'linear-gradient(45deg, #667eea, #764ba2)',
        'linear-gradient(45deg, #f093fb, #f5576c)',
        'linear-gradient(45deg, #4facfe, #00f2fe)',
        'linear-gradient(45deg, #43e97b, #38f9d7)',
        'linear-gradient(45deg, #fa709a, #fee140)',
        'linear-gradient(45deg, #a8edea, #fed6e3)',
        'linear-gradient(45deg, #ff9a9e, #fecfef)',
        'linear-gradient(45deg, #ffecd2, #fcb69f)',
        'linear-gradient(45deg, #a18cd1, #fbc2eb)',
        'linear-gradient(45deg, #ff6b6b, #ffd93d)',
        'linear-gradient(45deg, #74b9ff, #0984e3)',
        'linear-gradient(45deg, #fd79a8, #e84393)',
        'linear-gradient(45deg, #fdcb6e, #e17055)',
        'linear-gradient(45deg, #6c5ce7, #a29bfe)',
        'linear-gradient(45deg, #00b894, #00cec9)',
        'linear-gradient(45deg, #e17055, #fdcb6e)',
        'linear-gradient(45deg, #fd79a8, #fdcb6e)',
        'linear-gradient(45deg, #74b9ff, #fd79a8)',
        'linear-gradient(45deg, #00cec9, #55a3ff)',
        'linear-gradient(45deg, #a29bfe, #fd79a8)',
        'linear-gradient(45deg, #ffeaa7, #fab1a0)',
        'linear-gradient(45deg, #ff7675, #fd79a8)',
        'linear-gradient(45deg, #55a3ff, #74b9ff)',
        'linear-gradient(45deg, #81ecec, #74b9ff)',
        'linear-gradient(45deg, #fab1a0, #fd79a8)',
        'linear-gradient(45deg, #00b894, #55a3ff)',
        'linear-gradient(45deg, #e17055, #74b9ff)',
        'linear-gradient(45deg, #ff9ff3, #f368e0)',
        'linear-gradient(45deg, #54a0ff, #2e86de)',
        'linear-gradient(45deg, #5f27cd, #341f97)',
        'linear-gradient(45deg, #00d2d3, #01a3a4)',
        'linear-gradient(45deg, #ff6348, #ff3838)',
        'linear-gradient(45deg, #c44569, #f8b500)',
        'linear-gradient(45deg, #40407a, #706fd3)',
        'linear-gradient(45deg, #33d9b2, #218c74)',
        'linear-gradient(45deg, #ff5252, #ff1744)',
        'linear-gradient(45deg, #3742fa, #2f3542)',
        'linear-gradient(45deg, #7bed9f, #70a1ff)',
        'linear-gradient(45deg, #ff6b81, #ee5a52)',
        'linear-gradient(45deg, #a4b0be, #57606f)'
    ];
    
    const gradient = gradients[book.id % gradients.length];
    
    return `
        <div class="book-card">
            <div class="book-cover-3d">
                <img src="${book.image}" alt="${book.title}" class="book-image" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'; this.nextElementSibling.style.background='${gradient}'">
                <div class="book-fallback" style="display:none; background: ${gradient}">${book.title}</div>
            </div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-author">by ${book.author}</div>
                <div class="book-price">$${book.price}</div>
                <div class="book-actions">
                    <button class="btn btn-primary" onclick="viewBookDetails(${book.id})">View Details</button>
                    <button class="btn btn-favorite ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${book.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="btn btn-secondary" onclick="addToCart(${book.id})" ${isInCart ? 'disabled' : ''}>
                        ${isInCart ? 'In Cart' : 'Buy'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function displayAuthors() {
    const authorPhotos = {
        'Stephen King': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        'J.K. Rowling': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/J._K._Rowling_2010.jpg/200px-J._K._Rowling_2010.jpg',
        'Agatha Christie': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Agatha_Christie.png/200px-Agatha_Christie.png',
        'George Orwell': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
        'Harper Lee': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
        'Jane Austen': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face'
    };
    
    authorsGrid.innerHTML = authorsData.map(author => `
        <div class="author-card">
            <div class="author-photo-container">
                <img src="${authorPhotos[author.name] || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face'}" alt="${author.name}" class="author-photo-img">
            </div>
            <div class="author-name">${author.name}</div>
            <div class="author-bio">${author.bio}</div>
            <div class="author-books">
                <strong>Notable Works:</strong> ${author.books.join(', ')}
            </div>
        </div>
    `).join('');
}

function displayFavorites() {
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p style="text-align: center; color: #666;">No favorites yet. Add some books to your favorites!</p>';
    } else {
        favoritesGrid.innerHTML = favorites.map(book => createBookCard(book)).join('');
    }
}

function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Your cart is empty.</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.title}</strong><br>
                    <small>by ${item.author}</small>
                </div>
                <div>
                    <span>$${item.price}</span>
                    <button class="btn btn-secondary" onclick="removeFromCart(${item.id})" style="margin-left: 1rem;">Remove</button>
                </div>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = total.toFixed(2);
}

// Utility Functions
function getAllBooks() {
    return Object.values(booksData).flat();
}

function findBookById(id) {
    return getAllBooks().find(book => book.id === id);
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.authors-section, .favorites-section, .cart-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Load section-specific content
    switch(sectionName) {
        case 'authors':
            displayAuthors();
            break;
        case 'favorites':
            displayFavorites();
            break;
        case 'cart':
            displayCart();
            break;
    }

    // Scroll to section
    if (sectionName !== 'home') {
        document.getElementById(sectionName).scrollIntoView({ behavior: 'smooth' });
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Book Actions
function toggleFavorite(bookId) {
    const book = findBookById(bookId);
    if (!book) return;

    const existingIndex = favorites.findIndex(fav => fav.id === bookId);
    
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
    } else {
        favorites.push(book);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateCounters();
    
    displayAllCategorySections();
}

function addToCart(bookId) {
    const book = findBookById(bookId);
    if (!book || cart.some(item => item.id === bookId)) return;

    cart.push(book);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounters();
    
    // Show success message
    showOrderConfirmation(`"${book.title}" has been added to your cart!`);
    
    displayAllCategorySections();
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounters();
    displayCart();
    
    displayAllCategorySections();
}

function viewBookDetails(bookId) {
    const book = findBookById(bookId);
    if (!book) return;

    const isFavorite = favorites.some(fav => fav.id === bookId);
    const isInCart = cart.some(item => item.id === bookId);

    modalBody.innerHTML = `
        <h2>${book.title}</h2>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Category:</strong> ${book.category.charAt(0).toUpperCase() + book.category.slice(1)}</p>
        <p><strong>Price:</strong> $${book.price}</p>
        <div style="margin-top: 2rem;">
            <button class="btn btn-favorite ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${book.id}); closeModal();">
                <i class="fas fa-heart"></i> ${isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
            <button class="btn btn-secondary" onclick="addToCart(${book.id}); closeModal();" ${isInCart ? 'disabled' : ''} style="margin-left: 1rem;">
                ${isInCart ? 'Already in Cart' : 'Add to Cart'}
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    const allBooks = getAllBooks();
    const results = allBooks.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
    );

    alert(`Found ${results.length} books matching "${query}": ${results.map(b => b.title).join(', ')}`);
}

function checkout() {
    if (cart.length === 0) {
        showOrderConfirmation('Your cart is empty!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const confirmed = confirm(`Proceed with purchase of ${cart.length} items for $${total.toFixed(2)}?`);
    
    if (confirmed) {
        showOrderConfirmation('🎉 Order Confirmed! Thank you for your purchase! Your books will be delivered digitally.', 'success');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCounters();
        displayCart();
        displayAllCategorySections();
    }
}

function updateCounters() {
    favCount.textContent = favorites.length;
    cartCount.textContent = cart.length;
}

// Order Confirmation Function
function showOrderConfirmation(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.order-notification');
    if (existing) existing.remove();
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `order-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

// Scroll Functions
function scrollBooks(category, direction) {
    const grid = document.getElementById(`${category}-books-grid`);
    const scrollAmount = 300;
    
    if (direction === 'left') {
        grid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}