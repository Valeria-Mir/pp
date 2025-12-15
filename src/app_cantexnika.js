import React, { useState } from "react";
import './App.css';
import './Filter_kategorii.css';
import HeroBannerKategoria from "./component/hero-banner-kategoria";
import Tovar from "./component/Tovar";

function AppCantexnika() {
    const [selectedCategory, setSelectedCategory] = useState('ynitaz');
    const allProducts = [
        {
            id: 1,
            category: 'ynitaz',
            image: "/img/cantexnika/ynitazz.jpg",
            title: "Унитаз-компакт Santeri Версия белый (арматура и сиденье, косой выпуск)",
            chena: "8 267,88 руб",
            specs: [
                "Направление выпуска	Косой",
                "Объем смывн. бачка, л	6",
                "Подвод воды	Нижний",
                "Режим слива воды	3/6",
                "Организация смывающего потока	Каскадная (прямой смыв)",
                "Механизм слива	Механический",
                "Форма	Овальная",
                "Установка	Напольный",
                "Цвет	Белый",
                "Исполнение	Белый",
                "Серия	Версия",
                "Сиденье с микролифтом 	Нет",
                "Производитель	Santeri",
                "Срок гарантии производителя, лет	8"

            ]
        },
        {
            id: 2,
            category: 'ynitaz',
            image: "/img/cantexnika/ynitaz2.jpg",
            title: "Унитаз-компакт Santeri Pro белый (арматура и сиденье, горизонт. выпуск)",
            chena: "6 862,35 руб",
            specs: [
                "Направление выпуска	Горизонтальный",
                "Объем смывн. бачка, л	6",
                "Подвод воды	Нижний",
                "Режим слива воды	3/6",
                "Организация смывающего потока	Каскадная (прямой смыв)",
                "Механизм слива	Механический",
                "Форма	Овальная",
                "Установка	Напольный",
                "Цвет	Белый",
                "Исполнение	Белый",
                "Серия	Pro",
                "Сиденье с микролифтом 	Нет",
                "Производитель	Santeri",
                "Срок гарантии производителя, лет	8"
            ]
        },
        {
            id: 3,
            category: 'ynitaz',
            image: "/img/cantexnika/ymivalnik.jpg",
            title: "Умывальник Santeri Воротынский 57 белый (без пьедестала)",
            chena: "2 410,46 руб",
            specs: [
                "Форма	Полукруглая",
                "Установка	На пьедестал",
                "Цвет	Белый",
                "Серия	Воротынский",
                "Срок гарантии производителя, лет	5"
            ]
        },
    ];

    // Фильтруем товары по выбранной категории
    const filteredProducts = allProducts.filter(product => product.category === selectedCategory);

    // Функция для обработки изменения категории
    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    return(
        <div className="App_radiation">
            <HeroBannerKategoria title="Сантехника" />

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <form>
                    <select
                        id="cantexnika_kategoria"
                        name="cantexnika_kategoria"
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        style={{
                            padding: '12px 24px',
                            fontSize: '16px',
                            border: '2px solid #AACAFF',
                            borderRadius: '8px',
                            backgroundColor: 'white',
                            color: '#044278',
                            cursor: 'pointer',
                            minWidth: '300px',
                            maxWidth: '400px',
                            width: '100%'
                        }}
                    >
                        <option value="ynitaz">Унитазы</option>
                        {/* Добавьте другие категории когда они появятся:
                        <option value="rakoviny">Раковины</option>
                        <option value="smesiteli">Смесители</option>
                        <option value="vanny">Ванны</option>
                        */}
                    </select>
                </form>
            </div>

            <div className='products-grid'>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <Tovar
                            key={product.id}
                            image={product.image}
                            title={product.title}
                            chena={product.chena}
                            description={product.description}
                            product={product}
                            specs={product.specs}
                        />
                    ))
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '40px',
                        gridColumn: '1 / -1'
                    }}>
                        <h3>Товары для выбранной категории скоро появятся</h3>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AppCantexnika;