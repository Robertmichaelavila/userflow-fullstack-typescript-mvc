import { userService } from '@/services/api';
import UserForm from '@/components/UserForm';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditUserPage({ params }: PageProps) {
    const resolvedParams = await params;
    const user = await userService.getUser(parseInt(resolvedParams.id));

    if (!user) {
        return (
            <div className="text-center py-8">
                <h2 className="text-2xl font-bold text-red-500">Usuário não encontrado</h2>
                <p className="mt-2">O usuário solicitado não existe.</p>
            </div>
        );
    }

    return <UserForm user={user} isEdit={true} />;
}