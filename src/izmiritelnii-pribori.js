import React, { useState } from "react";
import './App.css';
import './Filter_kategorii.css';
import HeroBannerKategoria from "./component/hero-banner-kategoria";
import Tovar from "./component/Tovar";

function AppIzmiritelnii() {
    const [selectedCategory, setSelectedCategory] = useState('coxhii-water');
    const allProducts = [
        {
            id: 3,
            category: 'coxhii-water',
            image: "/img/izmiritelnii-pribori/pribor3.jpg",
            title: "Счетчик воды Норма СТВ-50,65,80,100 Х для холодной воды",
            chena: "16 223,70 руб-22 061,68 руб.",
            specs: [
                "Диаметр условный (DN)	50",
                "Назначение	Промышленный",
                "Класс защиты от воды и пыли	IP54",
                "Строительная длина L, мм	200",
                "Максимальный расход, м³/ч	30",
                "Номинальный расход, м³/ч	15",
                "Минимальный расход, м³/ч	0.54",
                "Рабочее давление, МПа	1.6",
                "Рабочая среда	Холодная вода",
                "Максимальная температура рабочей среды, С°	50",
                "Тип соединения	Фланец",
                "Конструктивное исполнение	Стандартное",
                "Серия	СТВХ(Г)",
                "Производитель	Норма ИС",
                "Межповерочный интервал, лет	6",
                "Срок службы, лет	12",
                "Срок гарантии производителя, лет	1"
            ]
        },
        {
            id: 4,
            category: 'coxhii-water',
            image: "/img/izmiritelnii-pribori/pribor4.jpg",
            title: "Счетчик воды Норма СВКМ-25/32/40 Х (холодн/горячий. с КМЧ)",
            chena: "5 830 руб-11 229,59 руб.",
            specs: [
                "Диаметр условный (DN)	25",
                "Назначение	Общедомовой",
                "Строительная длина L, мм	160",
                "Максимальный расход, м³/ч	7",
                "Номинальный расход, м³/ч	3.5",
                "Минимальный расход, м³/ч	0.07",
                "Рабочее давление, МПа	1",
                "Рабочая среда	Холодная и горячая вода",
                "Максимальная температура рабочей среды, С°	95",
                "Номинальный диаметр резьбы	G1",
                "Тип соединения	Штуцер",
                "Конструктивное исполнение	Стандартное",
                "Серия	СВКМ",
                "Производитель	Норма ИС",
                "Межповерочный интервал, лет	6",
                "Срок службы, лет	12",
                "Срок гарантии производителя, лет	3"
            ]
        },
        {
            id: 6,
            category: 'coxhii-water',
            image: "/img/izmiritelnii-pribori/pribor6.jpg",
            title: "Счетчик воды Декаст ВСКМ 90-25,32,40,50(универс. с КМЧ) многоструйный",
            chena: "8 106,38 руб-22 940,05 руб.",
            specs: [
                "Диаметр условный (DN)	25",
                "Номинальный диаметр (DN)	25",
                "Номинальное давление (PN)	16",
                "Степень защиты	IP67",
                "Назначение	Общедомовой",
                "Область применения	Универсальный",
                "Строительная длина L, мм	260",
                "Максимальный расход, м³/ч	7",
                "Номинальный расход, м³/ч	3.5",
                "Минимальный расход, м³/ч	0.07",
                "Рабочее давление, МПа	1.6",
                "Рабочая среда	Холодная и горячая вода",
                "Максимальная температура рабочей среды, С°	120",
                "Номинальный диаметр резьбы	G1",
                "Тип соединения	Штуцер",
                "Конструктивное исполнение	Стандартное",
                "Серия	ВСКМ 90",
                "Производитель	Decast Metronic",
                "Страна-производитель	Россия",
                "Срок службы, лет	12",
                "Срок гарантии производителя, лет	3",
                "Гарантийный срок хранения, лет	1"
            ]
        },
        {
            id: 7,
            category: 'coxhii-water',
            image: "/img/izmiritelnii-pribori/pribor7.jpg",
            title: "Счетчик воды Декаст ВСКМ-15 ДГ (80/110 мм, с КМЧ)",
            chena: "670 руб-886,76 руб.",
            specs: [
                "Диаметр условный (DN)	15",
                "Номинальный диаметр (DN)	15",
                "Номинальное давление (PN)	16",
                "Степень защиты	IP67",
                "Назначение	Бытовой",
                "Область применения	Универсальный",
                "Строительная длина L, мм	110",
                "Рабочее давление, МПа	1.6",
                "Рабочая среда	Холодная и горячая вода",
                "Максимальная температура рабочей среды, С°	95",
                "Тип соединения	Штуцер",
                "Конструктивное исполнение	Импульсный выход",
                "Серия	ВСКМ",
                "Производитель	Decast Metronic",
                "Страна-производитель	Россия"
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
            <HeroBannerKategoria title="Измерительные приборы" />

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <form>
                    <select
                        id="izmeritelnye_kategoria"
                        name="izmeritelnye_kategoria"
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
                        <option value="coxhii-water">Счетчики воды</option>
                        {/* Добавьте другие категории когда они появятся:
                        <option value="manometry">Манометры</option>
                        <option value="termometry">Термометры</option>
                        <option value="schetchiki-tepla">Счетчики тепла</option>
                        <option value="datchiki">Дачтики</option>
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

export default AppIzmiritelnii;