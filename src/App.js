import './App.css';
import { Routes, Route } from 'react-router-dom';
import Header from "./component/header";
import CategoriesGrid from "./component/CategoriesGrid";
import { useState, useEffect } from 'react';
import AppRadiator from "./app_radiator";
import AppTyboprovod from "./app_tyboprovod";
import AppCantexnika from "./app_cantexnika";
import AppPol from "./toplii-pol";
import AppNasos from "./nasosnoe-oboryd";
import AppFiltri from "./filtri";
import AppIzmiritelnii from "./izmiritelnii-pribori";
import AppKCictem from "./kolektornii-cictem";
import AppBaki from "./rachiritelniibaki";
import AppTyboprovodArmatyra from "./tyboprovodnai_armatyra";
import AppKanalizacia from "./kanalizacia_otvedenie";
import { Link } from 'react-router-dom';

function App() {
    const [currentImage, setCurrentImage] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    const images = ['/img/hero1.png', '/img/hero2.png', '/img/hero3.png'];
    const words = ['надёжность', 'гарантия', 'разнообразие', 'качество', 'профессионализм'];
    const marqueeText = words.join('   •   ') + '   •   ' + words.join('   •   ');

    // Данные категорий
    const categories = [
        {
            image: '/img/radiator.jpg',
            title: 'Радиаторы отопления',
            description: 'секционные панельные'
        },
        {
            image: '/img/tyboprovod.jpg',
            title: 'Трубопровод и фитинги',
            description: 'ПП МП PE-X ПНД сталь латунь'
        },
        {
            image: '/img/cantexnika.jpg',
            title: 'Сантехника',
            description: 'фаянс ванны смесители'
        },
        {
            image: '/img/tyboprovod/polimernaa.jpg',
            title: 'Тёплый пол',
            description: 'Тёплый пол водяной '
        },
        {
            image: '/img/nasos_oboryd.jpg',
            title: 'Насосное оборудование',
            description: 'отопление станции дренаж'
        },
        {
            image: '/img/filtri/filte3.png',
            title: 'Фильтры',
            description: 'сетчатые колбы картриджи'
        },
        {
            image: '/img/armatyra.png',
            title: 'Трубопроводная арматура',
            description: 'краны задвижки клапаны'
        },
        {
            image: '/img/kanalizachia.jpg',
            title: 'Канализация и отведение',
            description: 'внутренняя наружная чугун'
        },
        {
            image: '/img/izmerit-prebor.jpg',
            title: 'Измерительные приборы',
            description: 'счетчики манометры термометры'
        },
        {
            image: '/img/korektornii-cictem.jpg',
            title: 'Коллекторные системы',
            description: 'коллекторы группы узлы'
        },
        {
            image: '/img/baki.jpg',
            title: 'Расширительные баки',
            description: 'отопление водоснабжение'
        }
    ];

    // Эффект для смены изображений
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [images.length]);

    // Обработчик клика по категории
    const handleCategoryClick = (category) => {
        console.log('Выбрана категория:', category.title);
    };
    useEffect(() => {
        // Запускаем анимацию при первой загрузке
        setHasAnimated(true);

        // Через 1 секунду (длительность анимации) помечаем как завершённую
        const timer = setTimeout(() => {
            setHasAnimated(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, [])

    // Главная страница
    const HomePage = () => (
        <>
            <div className="Hero">
                {images.map((src, index) => (
                    <img
                        key={index}
                        src={src}
                        alt={`Hero ${index + 1}`}
                        className={`hero-image ${index === currentImage ? 'active' : ''}`}
                    />
                ))}
                <div className="hero-overlay"></div>

                <div className={`hero-content ${hasAnimated ? 'animate-once' : ''}`}>
                    <h3 className="zg_hero">Инженерное, отопительное и сантехническое оборудование</h3>
                    <p className="hero-subtitle">Качественные решения для вашего комфорта и безопасности</p>
                    <button className="cta-button">
                        <a href="#catalog">
                            Посмотреть каталог
                        </a>
                    </button>
                </div>
            </div>

            {/* Бегущая строка */}
            <div className="marquee-section">
                <div className="marquee-container">
                    <div className="marquee-wrapper">
                        <span className="marquee-text">{marqueeText}</span>
                        <span className="marquee-text" aria-hidden="true">{marqueeText}</span>
                    </div>
                </div>
            </div>

            <div className="categories-section" id="catalog">
                <div className="container">
                    <h2 className="section-title">
                        Категории товаров
                    </h2>
                    <p className="section-subtitle">Широкий ассортимент продукции для всех ваших нужд</p>
                    <CategoriesGrid
                        categories={categories}
                        onCategoryClick={handleCategoryClick}
                    />
                </div>
            </div>
        </>
    );

    return (
        <div className="App">
            <Header/>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/radiators" element={<AppRadiator />} />
                <Route path="/catalog" element={<HomePage />} />
                <Route path="/tyboprovods" element={<AppTyboprovod />} />
                <Route path="/cantexnika" element={<AppCantexnika/>} />
                <Route path="/pol" element={<AppPol/>} />
                <Route path="/nasos" element={<AppNasos/>} />
                <Route path="/filri" element={<AppFiltri/>} />
                <Route path="/izmeritelnii" element={<AppIzmiritelnii/>} />
                <Route path="/ksistem" element={<AppKCictem/>} />
                <Route path="/rBaki" element={<AppBaki/>} />
                <Route path="/TyboprovodArmatyra" element={<AppTyboprovodArmatyra/>} />
                <Route path="/kanalizacia" element={<AppKanalizacia/>} />
            </Routes>
        </div>
    );
}

export default App;