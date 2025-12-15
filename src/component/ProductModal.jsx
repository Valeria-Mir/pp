// component/ProductModal.jsx
import React from 'react';
import './component_css/ProductModal.css';

function ProductModal({ product, isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>

                <div className="modal-body">
                    <div className="modal-image">
                        <img src={product.image} alt={product.title} />
                    </div>

                    <div className="modal-info">
                        <h2 className="modal-title">{product.title}</h2>

                        <div className="modal-price-section">
                            <h3>Цена:</h3>
                            <p className="modal-price">{product.chena}</p>
                        </div>

                        {product.description && (
                            <div className="modal-description-section">
                                <h3>Описание:</h3>
                                <p className="modal-description">{product.description}</p>
                            </div>
                        )}

                        <div className="modal-specifications">
                            <h3>Характеристики:</h3>
                            {product.specs && product.specs.length > 0 ? (
                                <ul>
                                    {product.specs.map((spec, index) => (
                                        <li key={index}>
                                            {spec}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                            <ul>
                                <li><strong>В наличии:</strong> Есть</li>

                            </ul>  )}
                        </div>

                        <div className="modal-actions">
                            <button className="btn-primary"> <a
                                href="https://ozon.ru/t/quFeaef"
                                target="_blank"
                                rel="noopener noreferrer"
                            >Добавить в корзину</a></button>
                            <button className="btn-secondary" onClick={onClose}>Закрыть</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductModal;