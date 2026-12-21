import React from 'react';
import EnteteBoutique from './Entetedeboutique';
import MessageAccueil from './Messageaccueil';
import ResumeCatalogue from './Resumecatalogue';
import Catalogue from './catalogue';

function App() {
  const listProduits = [
    { id: 1, nom: "Ordinateur portable", categorie: "Ordinateurs", prix: 8500, disponible: true, enPromotion: true },
    { id: 2, nom: "Clavier mécanique", categorie: "Accessoires", prix: 650, disponible: true, enPromotion: false },
    { id: 3, nom: "Écran 27 pouces", categorie: "Écrans", prix: 2200, disponible: false, enPromotion: false },
    { id: 4, nom: "Souris sans fil", categorie: "Accessoires", prix: 300, disponible: true, enPromotion: true }
  ];

  const total = listProduits.length;
  const dispo = listProduits.filter(item => item.disponible === true).length;

  return (
    <div style={{ width: '80%', margin: '0 auto' }}>
      <EnteteBoutique 
        nomBoutique="InfoTech" 
        slogan="Votre équipement, notre expertise" 
        couleurFond="#1E3A8A" 
      />
      <MessageAccueil nomClient="Adam" />
      <ResumeCatalogue 
        nombreProduits={total} 
        nombreDisponibles={dispo} 
      />
      <Catalogue produits={listProduits} />
    </div>
  );
}

export default App;