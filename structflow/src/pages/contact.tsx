import CustomHead from '@/components/CustomHead';
import ContactForm from '@/components/ContactHome';

export default function ContactPage() {
  return (
    <>
      <CustomHead pageTitle="Contato" />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="mx-auto w-full max-w-5xl px-4">
          <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">Fale com a gente</h1>
          <p className="mb-6 text-center text-gray-600">
            Envie dúvidas, sugestões ou feedback sobre o StructFlow.
          </p>
        </div>
        <ContactForm />
      </div>
    </>
  );
}

