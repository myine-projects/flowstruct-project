import { useRef, useState } from 'react';
import { Download, Printer, Send } from 'lucide-react';
import { shareMessage, whatsappUrl } from '@/lib/writing';

export default function ExportActions({ title, body, print = true }: { title: string; body: string; print?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const downloading = useRef(false);
  async function download() {
    if (downloading.current || !body.trim()) return;
    downloading.current = true;
    setBusy(true); setError(''); setInfo('');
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
  async function share() {
    setError(''); setInfo('');
    const message = shareMessage(title, body, window.location.origin);
    const url = whatsappUrl(message);
    if (url) { window.open(url, '_blank', 'noopener,noreferrer'); return; }
    // Texto longo demais para um link: usa o compartilhamento do aparelho ou a área de transferência.
    try {
      if (navigator.share) { await navigator.share({ text: message }); return; }
      await navigator.clipboard.writeText(message);
      setInfo('Seu texto é longo para um link, então foi copiado. Abra a conversa no WhatsApp e cole.');
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === 'AbortError') return;
      setError('Não foi possível compartilhar. Use Copiar texto ou Baixar PDF.');
    }
  }
  return <>
    <button type="button" disabled={busy || !body.trim()} onClick={download}><Download size={17} />{busy ? 'Gerando PDF…' : 'Baixar PDF'}</button>
    {print && <button type="button" disabled={!body.trim()} onClick={() => window.print()}><Printer size={17} />Imprimir</button>}
    <button type="button" disabled={!body.trim()} onClick={share}><Send size={17} />Enviar pelo WhatsApp</button>
    {info && <p role="status">{info}</p>}
    {error && <p role="alert">{error}</p>}
  </>;
}
