// component/Tovar.jsx
import React, { useState } from "react";
import './component_css/Tovar.css';
import ProductModal from "./ProductModal";

function Tovar({image, title, chena, onClick, description, product,specs}){
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleCardClick = () => {
        if (onClick) {
            onClick();
        }
        setIsModalOpen(true);
    };

    const productData = product || {
        id: Math.random(),
        image,
        title,
        chena,
        description,
        specs: specs || []
    };

    return(
        <>
            <div className='Tovar tovar-card' onClick={handleCardClick}>
                <div className='category-image'>
                    <img src={image} alt={title}/>
                </div>
                <div className='InformTovar'>
                    <h3 className='title_Tovar'>{title}</h3>
                    <p className='chena_Tovar'>{chena}</p>
                    {description && <p className="tovar-description">{description}</p>}
                </div>
            </div>
            <ProductModal
                product={productData}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    )
}

export default Tovar;