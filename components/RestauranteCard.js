export default function RestauranteCard({ nome, tipo, avaliacao, tempoDePreparo, taxaDeEntrega, imagemUrl }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <img
          src={imagemUrl || 'https://via.placeholder.com/400x300'}
          alt={nome}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{nome}</h3>
        <div className="flex items-center mb-2">
          <span className="text-yellow-500 mr-1">★</span>
          <span className="text-gray-600">{avaliacao}</span>
        </div>
        <p className="text-gray-600 mb-2">{tipo}</p>
        <div className="flex justify-between text-sm text-gray-500">
          <span>{tempoDePreparo} min</span>
          <span>Taxa: R$ {taxaDeEntrega.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
