'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types/user';
import { userService } from '@/services/api';

interface UserFormProps {
    user?: User;
    isEdit?: boolean;
}

export default function UserForm({ user, isEdit = false }: UserFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        email: user?.email || '',
        name: user?.name || '',
        age: user?.age ? user.age.toString() : '',
        ...(isEdit && { isActive: user?.isActive ?? true }),
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            console.log('Form submitted with data:', formData);

            // Prepara os dados para envio
            const dataToSend: any = {
                email: formData.email.trim(),
                name: formData.name.trim(),
            };

            // Adiciona age apenas se não for string vazia
            if (formData.age.trim() !== '') {
                const ageNum = parseInt(formData.age, 10);
                if (!isNaN(ageNum) && ageNum > 0) {
                    dataToSend.age = ageNum;
                }
            }

            if (isEdit) {
                dataToSend.isActive = formData.isActive;
            }

            console.log('Data to send to API:', dataToSend);

            if (isEdit && user) {
                await userService.updateUser(user.id, dataToSend);
                alert('Usuário atualizado com sucesso!');
            } else {
                await userService.createUser(dataToSend);
                alert('Usuário criado com sucesso!');
            }

            router.push('/users');
            router.refresh();
        } catch (err: any) {
            console.error('Form submission error:', err);

            // Tenta extrair mensagens de erro detalhadas
            if (err.response?.data?.errors) {
                const validationErrors = err.response.data.errors
                    .map((e: any) => `${e.field}: ${e.message}`)
                    .join(', ');
                setError(`Erros de validação: ${validationErrors}`);
            } else {
                setError(err.message || 'Ocorreu um erro ao processar a requisição');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">
                {isEdit ? 'Editar Usuário' : 'Novo Usuário'}
            </h2>

            {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded border border-red-300">
                    <strong>Erro:</strong> {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nome *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Digite o nome completo"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="exemplo@email.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Idade (opcional)
                    </label>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="1"
                        max="120"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Digite a idade ou deixe em branco"
                    />
                    <p className="text-xs text-gray-500 mt-1">Deixe em branco se não quiser informar</p>
                </div>

                {isEdit && (
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="isActive"
                            id="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="isActive" className="ml-2 block text-sm text-gray-700">
                            Ativo
                        </label>
                    </div>
                )}

                <div className="flex space-x-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Salvando...' : isEdit ? 'Atualizar' : 'Criar'}
                    </button>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
}