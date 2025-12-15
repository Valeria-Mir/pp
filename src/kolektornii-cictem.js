import React, { useState } from "react";
import './App.css';
import './Filter_kategorii.css';
import HeroBannerKategoria from "./component/hero-banner-kategoria";
import Tovar from "./component/Tovar";

function AppKCictem() {
    const [selectedCategory, setSelectedCategory] = useState('kolektor-groop');
    const allProducts = [
        {
            id: 3,
            category: 'kolektor-groop',
            image: "/img/pol/vodnii2.jpg",
            title: "Коллекторная группа STI СH4 для радиаторной разводки (4,5,6,7,8,9,10,11,12,13 вых.)",
            chena: "3 452,58 руб-7 251,30 руб.",
            specs: [
                "Модельный ряд	CH",
                "Строительная длина L, мм	250",
                "Количество выходов	4",
                "Межцентровое расстояние	180 - 250",
                "Максимальное рабочее давление, МПа	1",
                "Рабочая среда	Вода | Теплоноситель",
                "Максимальная температура рабочей среды, С°	110",
                "Номинальный диаметр резьбы	G1",
                "Присоединение отводов	3/4 евроконус",
                "Материал корпуса	Нержавеющая сталь [AISI 304]",
                "Срок гарантии производителя, лет	2"
            ]
        },
        {
            id: 4,
            category: 'smestitelnye-uzly', // Исправлено название категории
            image: "/img/nasosn-oboryd/poslednii-nasos.jpg",
            title: "Узел насосно-смесительный Е011-1, с термогол. и термостатом, без насоса",
            chena: "13 106,60 руб.",
            specs: [
                "Насосно-смесительный узел Е011-1 предназначен для создания в системе отопления здания открытого циркуляционного контура с пониженной температурой теплоносителя. Монтируется на коллекторной группе низкотемпературного контура. Подключается к высокотемпературному контуру системы отопления.",
                "Вес, кг	3,1",
                "Объем, м³	0,0098",
                "Количество в упаковке	4",
                "Единица измерения	шт",
                "Минимальный расход, м³/ч	4.5",
                "Рабочее давление, МПа	1",
                "Рабочая среда	вода / вода, гликоль",
                "Материал корпуса	нержавеющая сталь AISI 304",
                "Срок гарантии производителя, лет	1",
                "Максимальная температура рабочей среды, С°	90",
                "Номинальный диаметр резьбы	G1"
            ]
        },
        {
            id: 5,
            category: 'smestitelnye-uzly', // Исправлено название категории
            image: "/img/nasosnoe-oboryd.jpg",
            title: "Узел насосно-смесительный Е008-3, с термогол., без насоса",
            chena: "8 825,31 руб.",
            specs: [
                "Насосно-смесительный узел 008-3 предназначен для создания в системе отопления здания открытого циркуляционного контура с пониженной температурой теплоносителя. Монтируется на коллекторной группе низкотемпературного контура. Подключается к высокотемпературному контуру системы отопления.",
                "Вес, кг	2,62",
                "Объем, м³	0,01089",
                "Количество в упаковке	10",
                "Единица измерения	шт",
                "Минимальный расход, м³/ч	4.8",
                "Рабочее давление, МПа	1",
                "Рабочая среда	вода / вода, гликоль",
                "Материал корпуса	латунь",
                "Срок гарантии производителя, лет	1",
                "Максимальная температура рабочей среды, С°	90",
                "Номинальный диаметр резьбы	G1"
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
            <HeroBannerKategoria title="Коллекторные системы" />

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <form>
                    <select
                        id="kolektornye_kategoria"
                        name="kolektornye_kategoria"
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
                        <option value="kolektor-groop">Коллекторные группы</option>
                        <option value="smestitelnye-uzly">Смесительные узлы</option>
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

export default AppKCictem;