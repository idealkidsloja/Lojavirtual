import React from "react";
// Removemos Search daqui
import { ShoppingCart, User, Heart } from "lucide-react"; 
import "../assets/styles.css";

function Navbar() {
  return (
    <header> 
      
      {/* 1. Lado Esquerdo: Logo e Estrela/Feedback */}
      <div className="navbar-logo-group">
        {/* Usaremos um <span> simples por enquanto, pois a logo está faltando */}
        <span className="text-2xl font-bold text-purple-500">IdealKids</span>
        <span className="text-gray-400 text-sm">⭐ Mais de 2.000 famílias satisfeitas</span>
      </div>

      {/* 2. Lado Direito: Links + Busca + Ícones - Tudo agrupado! */}
      <div className="navbar-right-group"> 
          
          {/* Links de Navegação */}
          <nav>
            <a href="/">Início</a>
            <a href="/produtos">Produtos</a>
            <a href="/sobre">Sobre Nós</a>
            <a href="/conforto-infantil">Conforto Infantil</a>
            <a href="/dicas-de-moda">Dicas de Moda</a>
          </nav>

          {/* Busca e Ícones */}
          <div className="navbar-actions-group">
            
            {/* Campo de busca */}
            <input 
                type="search" 
                placeholder="Buscar roupinhas..."
                className="navbar-search-input"
            />

            {/* Ícones */}
            <div className="navbar-icons-group">
              <Heart />
              <User />
              <ShoppingCart />
            </div>
          </div>
      </div>

    </header>
  );
}

export default Navbar;