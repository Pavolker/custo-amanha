
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-secondary shadow-lg">
      <div className="container mx-auto px-4 py-6 md:px-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-cyan">
          Custo do Amanhã
        </h1>
        <p className="text-md text-brand-light mt-1">
          Ferramenta para simular o impacto futuro de decisões tecnológicas.
        </p>
      </div>
    </header>
  );
};

export default Header;
