import CustomHead from '@/components/CustomHead';

export default function PrivacyPage() {
  return (
    <>
      <CustomHead pageTitle="Política de Privacidade" />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto w-full max-w-3xl rounded bg-white p-8 shadow">
          <h1 className="mb-4 text-3xl font-bold text-gray-800">Política de Privacidade</h1>
          <p className="mb-3 text-gray-700">
            O StructFlow coleta apenas os dados necessários para autenticação, funcionamento da plataforma e melhoria da experiência.
          </p>
          <p className="mb-3 text-gray-700">
            Seus dados não são compartilhados com terceiros fora dos serviços essenciais de infraestrutura, como autenticação e banco de dados.
          </p>
          <p className="text-gray-700">
            Você pode solicitar atualização ou remoção de dados entrando em contato com nossa equipe.
          </p>
        </div>
      </div>
    </>
  );
}

