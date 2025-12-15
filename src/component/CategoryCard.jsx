import React from 'react';
import { useNavigate } from 'react-router-dom';
import './component_css/CategoryCard.css';

function CategoryCard({ image, title, description, onClick }) {
    const navigate = useNavigate();

    // Карта соответствия заголовков и маршрутов
    const routeMap = {
        'Радиаторы отопления': '/radiators',
        'Трубопровод и фитинги': '/tyboprovods',
        'Сантехника': '/cantexnika',
        'Тёплый пол': '/pol',
        'Насосное оборудование': '/nasos',
        'Фильтры': '/filri',
        'Измерительные приборы': '/izmeritelnii',
        'Коллекторные системы': '/ksistem',
        'Расширительные баки': '/rBaki',
        'Трубопроводная арматура': '/TyboprovodArmatyra',
        'Канализация и отведение': '/kanalizacia'
    };

    const handleClick = (e) => {
        e.preventDefault();

        // Вызываем переданный onClick (если есть)
        if (onClick) {
            onClick({ image, title, description });
        }

        // Находим маршрут для категории
        const route = routeMap[title];
        if (route) {
            navigate(route);
        } else {
            console.warn(`Маршрут не найден для категории: ${title}`);
            // Можно перенаправить на главную или страницу каталога
            navigate('/catalog');
        }
    };

    return (
        <div className="category-card" onClick={handleClick} role="button" tabIndex={0}>
            <div className="category-image">
                <img src={image} alt={title} />
            </div>
            <div className="category-content">
                <h3 className="category-title">{title}</h3>
                {description && <p className="category-description">{description}</p>}
            </div>
        </div>
    );
}

export default CategoryCard;