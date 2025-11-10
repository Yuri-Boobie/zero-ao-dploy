'use client';
import RestauranteCard from '../components/RestauranteCard';

export default function Home() {
  // Array de exemplo com dados dos restaurantes
  const restaurantes = [
    {
      id: 1,
      nome: "Restaurante do Chef",
      tipo: "Contemporâneo",
      avaliacao: 4.8,
      tempoDePreparo: 45,
      taxaDeEntrega: 8.50,
      imagemUrl: "https://via.placeholder.com/400x300"
    },
    {
      id: 2,
      nome: "Pizza Express",
      tipo: "Pizzaria",
      avaliacao: 4.5,
      tempoDePreparo: 30,
      taxaDeEntrega: 6.00,
      imagemUrl: "https://via.placeholder.com/400x300"
    },
    {
      id: 3,
      nome: "Sushi House",
      tipo: "Japonês",
      avaliacao: 4.7,
      tempoDePreparo: 40,
      taxaDeEntrega: 7.00,
      imagemUrl: "https://via.placeholder.com/400x300"
    },
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Restaurantes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurantes.map((restaurante) => (
          <RestauranteCard
            key={restaurante.id}
            {...restaurante}
          />
        ))}
      </div>
    </main>
  );
}
