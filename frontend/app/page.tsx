import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">
          🚀 Frontend MVC - Sistema de Usuários
        </h1>

        <div className="bg-white p-8 rounded-lg shadow-lg max-w-3xl">
          <p className="text-lg text-gray-700 mb-6">
            Este é um exemplo didático de frontend consumindo uma API MVC em TypeScript
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Link
              href="/users"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg flex flex-col items-center"
            >
              <span className="text-2xl mb-2">👥</span>
              <span>Ver Usuários</span>
            </Link>

            <Link
              href="/users/create"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-6 rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg flex flex-col items-center"
            >
              <span className="text-2xl mb-2">➕</span>
              <span>Criar Usuário</span>
            </Link>
          </div>

          <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-4 text-lg">📡 Endpoints da API:</h3>
            <div className="grid grid-cols-1 gap-3 text-left">
              <div className="p-3 bg-gray-100 rounded-lg">
                <div className="font-mono text-sm">
                  <span className="text-green-600 font-bold">GET</span> http://localhost:3000/api
                </div>
                <div className="text-gray-600 text-sm mt-1">Informações da API</div>
              </div>

              <div className="p-3 bg-gray-100 rounded-lg">
                <div className="font-mono text-sm">
                  <span className="text-green-600 font-bold">GET</span> http://localhost:3000/api/users
                </div>
                <div className="text-gray-600 text-sm mt-1">Listar todos os usuários</div>
              </div>

              <div className="p-3 bg-gray-100 rounded-lg">
                <div className="font-mono text-sm">
                  <span className="text-blue-600 font-bold">POST</span> http://localhost:3000/api/users
                </div>
                <div className="text-gray-600 text-sm mt-1">Criar novo usuário</div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-2">✅ Status do Sistema:</h4>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span>Frontend: http://localhost:3001</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span>Backend: http://localhost:3000</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span>API: Conectada</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <a
              href="http://localhost:3000/api"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
            >
              🔗 Testar API no Navegador
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}