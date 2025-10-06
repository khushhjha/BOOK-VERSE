// React Components for Enhanced Functionality
const { useState, useEffect, useCallback } = React;

// Enhanced Book Card Component
function EnhancedBookCard({ book, onFavorite, onAddToCart, isFavorite, isInCart }) {
    const [isHovered, setIsHovered] = useState(false);

    return React.createElement('div', {
        className: 'book-card',
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
        style: {
            transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
            transition: 'transform 0.3s ease'
        }
    }, [
        React.createElement('div', {
            key: 'cover',
            className: 'book-cover',
            style: {
                background: isHovered 
                    ? 'linear-gradient(45deg, #ff6b6b, #ffd93d)' 
                    : 'linear-gradient(45deg, #667eea, #764ba2)'
            }
        }, book.title),
        React.createElement('div', {
            key: 'info',
            className: 'book-info'
        }, [
            React.createElement('div', { key: 'title', className: 'book-title' }, book.title),
            React.createElement('div', { key: 'author', className: 'book-author' }, `by ${book.author}`),
            React.createElement('div', { key: 'price', className: 'book-price' }, `$${book.price}`),
            React.createElement('div', { key: 'actions', className: 'book-actions' }, [
                React.createElement('button', {
                    key: 'details',
                    className: 'btn btn-primary',
                    onClick: () => viewBookDetails(book.id)
                }, 'Details'),
                React.createElement('button', {
                    key: 'favorite',
                    className: `btn btn-favorite ${isFavorite ? 'active' : ''}`,
                    onClick: () => onFavorite(book.id)
                }, React.createElement('i', { className: 'fas fa-heart' })),
                React.createElement('button', {
                    key: 'cart',
                    className: 'btn btn-secondary',
                    onClick: () => onAddToCart(book.id),
                    disabled: isInCart
                }, isInCart ? 'In Cart' : 'Buy')
            ])
        ])
    ]);
}

// Interactive Search Component
function InteractiveSearch({ onSearch, suggestions = [] }) {
    const [query, setQuery] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleSearch = useCallback(() => {
        if (query.trim()) {
            onSearch(query);
            setShowSuggestions(false);
        }
    }, [query, onSearch]);

    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    }, [handleSearch]);

    return React.createElement('div', {
        className: 'search-container',
        style: { position: 'relative' }
    }, [
        React.createElement('div', { key: 'search-bar', className: 'search-bar' }, [
            React.createElement('input', {
                key: 'input',
                type: 'text',
                value: query,
                onChange: (e) => setQuery(e.target.value),
                onKeyPress: handleKeyPress,
                onFocus: () => setShowSuggestions(true),
                placeholder: 'Search books, authors, or categories...'
            }),
            React.createElement('button', {
                key: 'button',
                onClick: handleSearch
            }, React.createElement('i', { className: 'fas fa-search' }))
        ]),
        showSuggestions && suggestions.length > 0 && React.createElement('div', {
            key: 'suggestions',
            className: 'search-suggestions',
            style: {
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                background: 'white',
                border: '1px solid #ddd',
                borderRadius: '0 0 10px 10px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                zIndex: 1000
            }
        }, suggestions.map((suggestion, index) => 
            React.createElement('div', {
                key: index,
                className: 'suggestion-item',
                style: {
                    padding: '10px',
                    cursor: 'pointer',
                    borderBottom: index < suggestions.length - 1 ? '1px solid #eee' : 'none'
                },
                onClick: () => {
                    setQuery(suggestion);
                    onSearch(suggestion);
                    setShowSuggestions(false);
                },
                onMouseEnter: (e) => e.target.style.background = '#f5f5f5',
                onMouseLeave: (e) => e.target.style.background = 'white'
            }, suggestion)
        ))
    ]);
}

// Reading List Component
function ReadingList({ books, onRemove }) {
    const [sortBy, setSortBy] = useState('title');
    const [filterBy, setFilterBy] = useState('all');

    const sortedAndFilteredBooks = books
        .filter(book => filterBy === 'all' || book.category === filterBy)
        .sort((a, b) => {
            switch(sortBy) {
                case 'title': return a.title.localeCompare(b.title);
                case 'author': return a.author.localeCompare(b.author);
                case 'price': return a.price - b.price;
                default: return 0;
            }
        });

    const categories = [...new Set(books.map(book => book.category))];

    return React.createElement('div', { className: 'reading-list' }, [
        React.createElement('div', { key: 'controls', className: 'list-controls', style: { marginBottom: '2rem' } }, [
            React.createElement('select', {
                key: 'sort',
                value: sortBy,
                onChange: (e) => setSortBy(e.target.value),
                style: { marginRight: '1rem', padding: '8px', borderRadius: '5px' }
            }, [
                React.createElement('option', { key: 'title', value: 'title' }, 'Sort by Title'),
                React.createElement('option', { key: 'author', value: 'author' }, 'Sort by Author'),
                React.createElement('option', { key: 'price', value: 'price' }, 'Sort by Price')
            ]),
            React.createElement('select', {
                key: 'filter',
                value: filterBy,
                onChange: (e) => setFilterBy(e.target.value),
                style: { padding: '8px', borderRadius: '5px' }
            }, [
                React.createElement('option', { key: 'all', value: 'all' }, 'All Categories'),
                ...categories.map(cat => 
                    React.createElement('option', { key: cat, value: cat }, 
                        cat.charAt(0).toUpperCase() + cat.slice(1)
                    )
                )
            ])
        ]),
        React.createElement('div', { key: 'books', className: 'books-grid' },
            sortedAndFilteredBooks.map(book =>
                React.createElement('div', { key: book.id, className: 'book-card' }, [
                    React.createElement('div', { key: 'cover', className: 'book-cover' }, book.title),
                    React.createElement('div', { key: 'info', className: 'book-info' }, [
                        React.createElement('div', { key: 'title', className: 'book-title' }, book.title),
                        React.createElement('div', { key: 'author', className: 'book-author' }, `by ${book.author}`),
                        React.createElement('div', { key: 'price', className: 'book-price' }, `$${book.price}`),
                        React.createElement('button', {
                            key: 'remove',
                            className: 'btn btn-secondary',
                            onClick: () => onRemove(book.id),
                            style: { width: '100%', marginTop: '1rem' }
                        }, 'Remove from List')
                    ])
                ])
            )
        )
    ]);
}

// Book Recommendation Engine
function BookRecommendations({ currentBook, allBooks, onBookSelect }) {
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        if (currentBook && allBooks) {
            // Simple recommendation logic based on category and author
            const recs = allBooks
                .filter(book => 
                    book.id !== currentBook.id && 
                    (book.category === currentBook.category || book.author === currentBook.author)
                )
                .slice(0, 3);
            setRecommendations(recs);
        }
    }, [currentBook, allBooks]);

    if (recommendations.length === 0) return null;

    return React.createElement('div', { className: 'recommendations' }, [
        React.createElement('h3', { key: 'title' }, 'You might also like:'),
        React.createElement('div', { key: 'recs', className: 'recommendations-grid', style: { display: 'flex', gap: '1rem', marginTop: '1rem' } },
            recommendations.map(book =>
                React.createElement('div', {
                    key: book.id,
                    className: 'recommendation-card',
                    style: {
                        background: 'white',
                        padding: '1rem',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                        flex: 1
                    },
                    onClick: () => onBookSelect(book)
                }, [
                    React.createElement('div', { key: 'title', style: { fontWeight: 'bold', marginBottom: '0.5rem' } }, book.title),
                    React.createElement('div', { key: 'author', style: { color: '#666', fontSize: '0.9rem' } }, book.author),
                    React.createElement('div', { key: 'price', style: { color: '#ff6b6b', fontWeight: 'bold', marginTop: '0.5rem' } }, `$${book.price}`)
                ])
            )
        )
    ]);
}

// Enhanced Cart Component with React
function EnhancedCart({ items, onUpdateQuantity, onRemove, onCheckout }) {
    const [promoCode, setPromoCode] = useState('');
    const [discount, setDiscount] = useState(0);

    const subtotal = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const total = subtotal - discount;

    const applyPromoCode = () => {
        const codes = {
            'BOOK10': 0.1,
            'READER20': 0.2,
            'STUDENT15': 0.15
        };
        
        if (codes[promoCode.toUpperCase()]) {
            setDiscount(subtotal * codes[promoCode.toUpperCase()]);
            alert(`Promo code applied! ${(codes[promoCode.toUpperCase()] * 100)}% discount`);
        } else {
            alert('Invalid promo code');
        }
    };

    return React.createElement('div', { className: 'enhanced-cart' }, [
        React.createElement('div', { key: 'items', className: 'cart-items' },
            items.length === 0 
                ? React.createElement('p', { style: { textAlign: 'center', color: '#666' } }, 'Your cart is empty.')
                : items.map(item =>
                    React.createElement('div', { key: item.id, className: 'cart-item' }, [
                        React.createElement('div', { key: 'info' }, [
                            React.createElement('strong', {}, item.title),
                            React.createElement('br'),
                            React.createElement('small', {}, `by ${item.author}`)
                        ]),
                        React.createElement('div', { key: 'controls', style: { display: 'flex', alignItems: 'center', gap: '1rem' } }, [
                            React.createElement('span', { key: 'price' }, `$${item.price}`),
                            React.createElement('button', {
                                key: 'remove',
                                className: 'btn btn-secondary',
                                onClick: () => onRemove(item.id)
                            }, 'Remove')
                        ])
                    ])
                )
        ),
        items.length > 0 && React.createElement('div', { key: 'promo', className: 'promo-section', style: { margin: '2rem 0', padding: '1rem', background: 'white', borderRadius: '10px' } }, [
            React.createElement('h4', { key: 'title' }, 'Promo Code'),
            React.createElement('div', { key: 'input', style: { display: 'flex', gap: '0.5rem', marginTop: '0.5rem' } }, [
                React.createElement('input', {
                    key: 'code',
                    type: 'text',
                    value: promoCode,
                    onChange: (e) => setPromoCode(e.target.value),
                    placeholder: 'Enter promo code',
                    style: { flex: 1, padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }
                }),
                React.createElement('button', {
                    key: 'apply',
                    className: 'btn btn-primary',
                    onClick: applyPromoCode
                }, 'Apply')
            ])
        ]),
        React.createElement('div', { key: 'total', className: 'cart-total' }, [
            discount > 0 && React.createElement('div', { key: 'subtotal', style: { marginBottom: '0.5rem' } }, `Subtotal: $${subtotal.toFixed(2)}`),
            discount > 0 && React.createElement('div', { key: 'discount', style: { marginBottom: '0.5rem', color: '#ff6b6b' } }, `Discount: -$${discount.toFixed(2)}`),
            React.createElement('h3', { key: 'total' }, `Total: $${total.toFixed(2)}`),
            items.length > 0 && React.createElement('button', {
                key: 'checkout',
                className: 'btn btn-primary',
                onClick: () => onCheckout(total),
                style: { marginTop: '1rem' }
            }, 'Proceed to Checkout')
        ])
    ]);
}

// Initialize React Components
document.addEventListener('DOMContentLoaded', function() {
    // Enhanced search functionality
    const searchContainer = document.querySelector('.search-bar').parentElement;
    const allBooks = Object.values(booksData).flat();
    const suggestions = [...new Set([
        ...allBooks.map(book => book.title),
        ...allBooks.map(book => book.author),
        ...Object.keys(booksData)
    ])];

    // Replace search bar with React component
    ReactDOM.render(
        React.createElement(InteractiveSearch, {
            onSearch: (query) => {
                searchInput.value = query;
                performSearch();
            },
            suggestions: suggestions.slice(0, 5)
        }),
        searchContainer
    );
});

// Export for global use
window.ReactComponents = {
    EnhancedBookCard,
    InteractiveSearch,
    ReadingList,
    BookRecommendations,
    EnhancedCart
};