# BookVerse 📚

A comprehensive book library website featuring authentication, book categories, author biographies, favorites system, and shopping cart functionality.

## Features

### 🔐 Authentication System
- **User Registration** - Secure signup with name, email, and password
- **User Login** - Access control to protect the website
- **Session Management** - Persistent login state using localStorage

### 📖 Book Categories
- **Recently Added Books** - Latest additions to the library
- **Fiction** - Imaginative and creative literature
- **Non-Fiction** - Factual and informational books
- **Romance** - Love stories and romantic novels
- **Thrillers** - Suspenseful and exciting books
- **Scientific** - Science and research publications
- **Classic Novels** - Timeless literary works
- **Study Materials** - Educational and academic books
- **Programming** - Technical and coding books

### 👨‍💼 Authors Bibliography
- **6 Featured Authors** with professional photos
- **Detailed Biographies** - Stephen King, J.K. Rowling, Agatha Christie, George Orwell, Harper Lee, Jane Austen
- **Notable Works** - Complete list of each author's famous books
- **Professional Layout** - Clean card-based design with author photos

### ⭐ Interactive Features
- **Favorites System** - Save books to your personal favorites list
- **Shopping Cart** - Add books for purchase with total calculation
- **Search Functionality** - Search by title, author, or category
- **Book Details Modal** - Detailed view of each book
- **Responsive Design** - Works on all device sizes
- **Horizontal Scrolling** - Smooth book browsing experience

### 🛒 Shopping System
- **Add to Cart** - One-click book purchasing
- **Remove Items** - Easy cart management
- **Total Calculation** - Real-time price updates
- **Order Confirmation** - Success notifications with pastel styling

## Technology Stack

### Frontend
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with pastel colors, gradients, and animations
- **JavaScript ES6+** - Interactive functionality and state management
- **Font Awesome** - Professional icons throughout the interface
- **Google Fonts** - Inter font family for modern typography

### Styling Features
- **Pastel Color Scheme** - Soft, reading-friendly color palette
- **3D Book Effects** - Realistic book cover animations on hover
- **Gradient Backgrounds** - Beautiful color transitions
- **Responsive Grid Layout** - Adapts to all screen sizes
- **Professional Footer** - Contact information and social links

## File Structure

```
BOOK LIBRARY/
├── index.html              # Main HTML file with authentication modal
├── styles.css              # CSS styling with pastel theme
├── script.js               # JavaScript functionality and book data
├── react-components.js     # React components (optional)
├── package.json            # Project dependencies
├── README.md              # Project documentation
└── [book-images]          # Local book cover images
    ├── and then there was you.jpg
    ├── the summer i turned pretty.avif
    ├── soul searching.jpg
    ├── python.jpg
    ├── java.jpg
    └── [other book covers...]
```

## Getting Started

### Option 1: Direct Browser Opening
1. Open `index.html` in your web browser
2. Sign up or log in to access the library
3. Start exploring books!

### Option 2: Local Server (Recommended)
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser to `http://localhost:3000`

## Usage Guide

### Authentication
- **First Visit** - Sign up with your name, email, and password
- **Returning Users** - Log in with your credentials
- **Automatic Access** - Stay logged in across browser sessions

### Navigation
- **Home** - Landing page with search functionality
- **Authors Bibliography** - View featured author profiles with photos
- **Favorites** - Access your saved favorite books
- **Cart** - Review and purchase selected books

### Book Management
- **Browse Categories** - Scroll through different book sections
- **View Details** - Click any book to see detailed information
- **Add to Favorites** - Click the heart icon to save books
- **Add to Cart** - Click "Buy" to add books for purchase
- **Search** - Use the search bar to find specific books

### Shopping Features
- **Cart Management** - Add/remove books from your cart
- **Real-time Totals** - See updated prices as you shop
- **Order Confirmation** - Get success notifications after purchase

## Data Storage

The application uses localStorage to persist:
- User authentication status
- Favorite books list
- Shopping cart contents
- User preferences

## Book Collection

### Categories Include:
- **40+ Books** across 9 different categories
- **Local Images** - High-quality book cover images
- **Mixed Sources** - Combination of local files and online images
- **Fallback System** - Gradient backgrounds if images fail to load

### Featured Authors:
- **Stephen King** - Horror and supernatural fiction
- **J.K. Rowling** - Fantasy (Harry Potter series)
- **Agatha Christie** - Mystery and detective fiction
- **George Orwell** - Dystopian and political fiction
- **Harper Lee** - Classic American literature
- **Jane Austen** - Regency romance and social commentary

## Customization

### Adding New Books
Edit the `booksData` object in `script.js`:

```javascript
const booksData = {
    category: [
        {
            id: uniqueId,
            title: "Book Title",
            author: "Author Name",
            price: 19.99,
            category: "category",
            image: "book-cover.jpg"
        }
    ]
};
```

### Adding New Authors
Edit the `authorsData` array in `script.js`:

```javascript
const authorsData = [
    {
        id: uniqueId,
        name: "Author Name",
        bio: "Author biography...",
        books: ["Book 1", "Book 2"]
    }
];
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contact Information

- **Email:** khushijha671@gmail.com
- **Phone:** +91 8447472354
- **Social Media:** Facebook, Twitter, Instagram links in footer

## License

MIT License - feel free to use this project for learning and development.

## Future Enhancements

- User reviews and ratings system
- Advanced filtering and sorting options
- Reading progress tracking
- Social sharing features
- Mobile app version
- Payment gateway integration
- Book recommendations based on preferences

---

**Happy Reading! 📚✨**

*BookVerse - Your ultimate destination for discovering amazing books across all genres.*