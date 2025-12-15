import React, { useState } from "react";
import './App.css';
import './Filter_kategorii.css';
import HeroBannerKategoria from "./component/hero-banner-kategoria";
import Tovar from "./component/Tovar";

function AppKanalizacia() {
    const [selectedCategory, setSelectedCategory] = useState('V_kanal');
    const allProducts = [
        {
            id: 1,
            category: 'V_kanal',
            image: "/img/tyboprovodnai_armatyra/14_armayra.jpg",
            title: "Крестовина двухплоскостная 110х110 (90°) Политэк",
            chena: "471,85 руб.",
            specs: [
                "Диаметр трубы, мм.	110",
                "Тип системы	Внутренняя",
                "Угол изгиба,°	90°",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Серый",
                "Материал корпуса	Полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 2,
            category: 'V_kanal',
            image: "/img/tyboprovodnai_armatyra/15_armatyra.jpg",
            title: "Муфта ремонтная ПП 110 Политэк",
            chena: "124,61 руб.",
            specs: [
                "Диаметр трубы, мм.	110",
                "Тип системы	Внутренняя",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Серый",
                "Материал корпуса	Полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 3,
            category: 'V_kanal',
            image: "/img/tyboprovodnai_armatyra/16_armatyra.jpg",
            title: "Отвод ПП 110 (87°) с фронтальным выходом 50 Политэк",
            chena: "300,46 руб.",
            specs: [
                "Тип отвода	Фронт",
                "Тип системы	Внутренняя",
                "Угол изгиба,°	90°",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Серый",
                "Материал корпуса	Полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 4,
            category: 'V_kanal',
            image: "/img/tyboprovodnai_armatyra/17_armatyra.jpg",
            title: "Труба ПП 110х (0.15,0.25,0.5,0.75,1,1.5,2,3)м (2,7мм) Политэк",
            chena: "141,22 руб.- 1 048,07 руб.",
            specs: [
                "Тип системы	Внутренняя",
                "Длина, м	0.15",
                "Диаметр трубы, мм.	110",
                "Строительная длина L, мм	150",
                "Толщина стенки, мм	2.7",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Серый",
                "Материал корпуса	Полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 5,
            category: 'N_kanal',
            image: "/img/tyboprovodnai_armatyra/18_armatyra.jpg",
            title: "Муфта наружная двухрастр. 200",
            chena: "1 153,65 руб.",
            specs: [

                "Диаметр трубы, мм.	200",
                "Тип системы	Наружная",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Оранжевый",
                "Материал корпуса	полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 6,
            category: 'N_kanal',
            image: "/img/tyboprovodnai_armatyra/19_armatyra.jpg",
            title: "Отвод наружный 160х90° Политэк",
            chena: "637,30 руб.",
            specs: [

                "Диаметр трубы, мм.	160",
                "Тип системы	Наружная",
                "Угол изгиба,°	90°",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Оранжевый",
                "Материал корпуса	полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 7,
            category: 'N_kanal',
            image: "/img/tyboprovodnai_armatyra/20_armatyra.jpg",
            title: "Тройник наружный 200х200х90°",
            chena: "2 633,62 руб.",
            specs: [
                "Диаметр трубы, мм.	200",
                "Тип системы	Наружная",
                "Угол изгиба,°	90°",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Оранжевый",
                "Материал корпуса	полипропилен",
                "Срок службы, лет	50"
            ]
        },
        {
            id: 8,
            category: 'N_kanal',
            image: "/img/tyboprovodnai_armatyra/21_armatyra.jpg",
            title: "Труба наружная 160х3,0м Политэк (4,9мм)",
            chena: "2 981,12 руб.",
            specs: [
                "Тип системы	Наружная",
                "Длина, м	2",
                "Диаметр трубы, мм.	160",
                "Строительная длина L, мм	2000",
                "Толщина стенки, мм	4.9",
                "Максимальная температура рабочей среды, С°	95",
                "Цвет	Оранжевый",
                "Материал корпуса	Полипропилен",
                "Срок службы, лет	50"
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
            <HeroBannerKategoria title="Канализация и отведение" />

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <form>
                    <select
                        id="pol_kategoria"
                        name="pol_kategoria"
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
                        <option value="V_kanal">Внутренняя канализация полипропилен</option>
                        <option value="N_kanal">Наружная канализация полипропилен</option>


                        {/* Добавьте другие категории когда они появятся:
                        <option value="elektricheskiy">Электрический</option>
                        <option value="infrakrasnyy">Инфракрасный</option>
                        <option value="aksessuary">Аксессуары</option>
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

export default AppKanalizacia;