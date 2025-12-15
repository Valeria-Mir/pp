import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './component_css/SearchBar.css';
import { allProducts, allCategories } from '../data';

function SearchBar() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (query.length === 0) {
            setResults([]);
            return;
        }

        setIsLoading(true);
        const timer = setTimeout(() => {
            const searchQuery = query.toLowerCase().trim();

            // Ищем в товарах
            const productResults = allProducts.filter(item =>
                item.name.toLowerCase().includes(searchQuery) ||
                item.category.toLowerCase().includes(searchQuery) ||
                item.description.toLowerCase().includes(searchQuery)
            ).map(product => ({
                ...product,
                type: 'product',
                displayName: `${product.name} (${product.category})`
            }));

            // Ищем в категориях
            const categoryResults = allCategories.filter(item =>
                item.name.toLowerCase().includes(searchQuery)
            ).map(category => ({
                ...category,
                type: 'category',
                displayName: `${category.name} (категория)`
            }));

            // Объединяем результаты (без сортировки)
            const allResults = [...productResults, ...categoryResults];

            setResults(allResults.slice(0, 10));
            setIsLoading(false);
        }, 300);

        return () => clearTimeout(timer);
    }, [query]);

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const handleResultClick = (result) => {
        // Переходим на страницу товара/категории
        navigate(result.path);
        setQuery('');
        setResults([]);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (results.length > 0) {
            handleResultClick(results[0]); // Переходим к первому результату
        }
    };

    return (
        <div className="search-container">
            <form onSubmit={handleSearchSubmit} className="search-bar">
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    placeholder="Поиск товаров и категорий..."
                    className="search-input"
                />
            </form>

            {results.length > 0 && (
                <div className="search-results">
                    {results.map((result, index) => (
                        <div
                            key={result.id + '-' + result.type}
                            className="search-result-item"
                            onClick={() => handleResultClick(result)}
                        >
                            <div className="result-name">{result.displayName}</div>
                            <div className="result-type">
                                {result.type === 'product' ? 'Товар' : 'Категория'}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SearchBar;