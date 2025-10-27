import React from 'react';
// Caminhos simplificados (Home.jsx em src/)
import image from "./assets/images/roupas-estrelas.jpeg"; 
import './assets/styles.css'; 

 // Dados para a seção de features/diferenciais
 // ... (após os Botões) ...

 // Definição de dados para a seção de features/diferenciais
 const features = [
     { value: '100%', label: 'Artesanal' },
     { value: 'Feito à mão', label: 'Com carinho' },
     { value: 'Vários tamanhos', label: 'Recém-nascido aos 15 anos' }
 ];
 // ...

export default function Home() {
    return (
        // 'page-content-wrapper' garante o espaçamento abaixo do Navbar
        <div className="page-content-wrapper bg-home"> 
            
            <div className="container-full-width">
                
                {/* O bloco das estrelas FOI REMOVIDO daqui. */}

                {/* Layout da Hero Section */}
                <section className="hero-section">
                    
                    {/* Texto */}
                    <div className="hero-text-content">
                        
                        <h1 className="text-hero-lg">
    <span className="text-dark block">Roupinhas</span><br />
    <span className="text-lilac block">Artesanais</span><br />
    <span className="text-dark block">Feitas com</span><br />
    <span className="text-pink block">Amor 💖</span>
</h1>
                        
                        <p className="hero-description text-gray">
                            Conforto, qualidade e muito carinho em cada peça. Do recém-nascido aos 15 anos, criamos roupinhas únicas para momentos especiais 🌸
                        </p>

                        {/* Botões */}
                        <div className="hero-buttons">
                            <button className="btn-primary">Ver Coleção</button>
                            <button className="btn-secondary">Nossa História</button>
                        </div>
                        
                        {/* Rodapé de Features/Diferenciais */}
                        <div className="hero-features-list">
                            {features.map((feature, index) => (
                                <div key={index} className="feature-item">
                                    <p className="text-lg font-bold text-lilac">{feature.value}</p>
                                    <p className="text-sm text-gray">{feature.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Imagem (Arredondada e com Sombra) */}
                    <div className="hero-image-container">
                        <div className="image-card-container"> 
                            <img
                                src={image}
                                alt="Roupinhas infantis"
                                className="image-only-rounded" 
                            />
                        </div>
                    </div>
                </section>
                
            </div>
        </div>
    );
}