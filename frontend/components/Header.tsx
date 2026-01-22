import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-gray-800 text-white">
            <div className="container mx-auto px-4 py-4">
                <nav className="flex justify-between items-center">
                    <div className="text-xl font-bold">
                        <Link href="/">MVC Frontend</Link>
                    </div>
                    <div className="space-x-4">
                        <Link href="/" className="hover:text-gray-300">
                            Home
                        </Link>
                        <Link href="/users" className="hover:text-gray-300">
                            Usuários
                        </Link>
                        <Link href="/users/create" className="hover:text-gray-300">
                            Novo Usuário
                        </Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}