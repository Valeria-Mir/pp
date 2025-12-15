import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import './component_css/Header.css';

function Header() {
    return (
        <div className='header'>
            <div className="header-nav">
                <a href="#catalog" className="catalog-link">
                    Каталог
                </a>
                <a
                    href="https://ozon.ru/t/quFeaef"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Заказы
                </a>
            </div>
            <SearchBar />
        </div>
    );
}

export default Header;