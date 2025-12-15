
import React from 'react';
import CategoryCard from './CategoryCard';
import './component_css/CategoriesGrid.css';

function CategoriesGrid({ categories, onCategoryClick }) {
    return (
        <div className="categories-grid">
            {categories.map((category, index) => (
                <CategoryCard
                    key={index}
                    image={category.image}
                    title={category.title}
                    description={category.description}
                    onClick={() => onCategoryClick(category)}
                />
            ))}
        </div>
    );
}

export default CategoriesGrid;