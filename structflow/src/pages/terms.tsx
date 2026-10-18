import CustomHead from '@/components/CustomHead';

export default function TermsPage() {
  return (
    <>
      <CustomHead pageTitle="Termos de Uso" />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto w-full max-w-3xl rounded bg-white p-8 shadow">
          <h1 className="mb-4 text-3xl font-bold text-gray-800">Termos de Uso</h1>
          <p className="mb-3 text-gray-700">
            Ao usar o StructFlow, você concorda em utilizar a plataforma de forma responsável, respeitando a legislação aplicável.
          </p>
          <p className="mb-3 text-gray-700">
            O conteúdo gerado e salvo é de responsabilidade do usuário. Atualizações nestes termos podem ocorrer para melhoria contínua do serviço.
          </p>
          <p className="text-gray-700">
            Em caso de dúvidas, entre em contato pela página de contato.
          </p>
        </div>
      </div>
    </>
  );
}

