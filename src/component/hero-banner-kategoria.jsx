import { useNavigate } from "react-router-dom";
import React from "react";
import './component_css/hero-banner-kategoria.css';
function HeroBannerKategoria({ title }) {
    const navigate = useNavigate();
    const handleBackClick = () => {
        navigate(-1);
    };
    return(
        <div className='hero-baner'>
            <div className="Acta-button2">
                <button  className='cta-button'   onClick={handleBackClick}>
                    ← Назад к категориям
                </button>
            </div>
            <h3 className="hero-baner-title">{title}</h3>

        </div>
    )
}

export default HeroBannerKategoria