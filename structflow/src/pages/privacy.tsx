import CustomHead from '@/components/CustomHead';

export default function PrivacyPage() {
  return (
    <>
      <CustomHead pageTitle="Política de Privacidade" />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto w-full max-w-3xl rounded bg-white p-8 shadow">
          <h1 className="mb-4 text-3xl font-bold text-gray-800">Política de Privacidade</h1>
          <p className="mb-3 text-gray-700">
            O StructFlow não exige cadastro. Os discursos que você escreve ficam guardados apenas no navegador deste dispositivo e não são enviados aos nossos servidores.
          </p>
          <p className="mb-3 text-gray-700">
            Quem usar o mesmo navegador neste dispositivo pode ver esses textos. Para removê-los, exclua os discursos em Meus discursos ou limpe os dados do site no navegador. Para guardar uma cópia, baixe o PDF ou a cópia de segurança.
          </p>
          <p className="text-gray-700">
            Se você enviar uma mensagem pelo formulário de contato, usamos o nome, o e-mail e o texto informados somente para responder.
          </p>
        </div>
      </div>
    </>
  );
}

