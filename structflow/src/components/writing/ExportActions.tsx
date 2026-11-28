import { useRef, useState } from 'react';
import { Download, Printer } from 'lucide-react';

export default function ExportActions({ title, body, print = true }: { title: string; body: string; print?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const downloading = useRef(false);
  async function download() {
    if (downloading.current || !body.trim()) return;
    downloading.current = true;
    setBusy(true); setError('');
    try {
      const { createSpeechPdf } = await import('./SpeechExport');
      const blob = await createSpeechPdf(title, body);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${title.trim().replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').replace(/[. ]+$/g, '').slice(0, 100) || 'meu-discurso'}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch {
      setError('Não foi possível gerar o PDF. Tente novamente ou use Imprimir e escolha salvar como PDF.');
    } finally { downloading.current = false; setBusy(false); }
  }
  return <>
    <button type="button" disabled={busy || !body.trim()} onClick={download}><Download size={17} />{busy ? 'Gerando PDF…' : 'Baixar PDF'}</button>
    {print && <button type="button" disabled={!body.trim()} onClick={() => window.print()}><Printer size={17} />Imprimir</button>}
    {error && <p role="alert">{error}</p>}
  </>;
}
