import { Document, Page, Text, StyleSheet, pdf } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { paddingTop: 48, paddingBottom: 54, paddingHorizontal: 48, fontFamily: 'Helvetica', fontSize: 12, lineHeight: 1.65, color: '#182323' },
  title: { fontSize: 21, fontFamily: 'Helvetica-Bold', lineHeight: 1.3, marginBottom: 22 },
  paragraph: { marginBottom: 12 },
  pageNumber: { position: 'absolute', bottom: 25, left: 48, right: 48, textAlign: 'center', fontSize: 9, color: '#666666' },
});

export async function createSpeechPdf(title: string, body: string) {
  return pdf(<Document title={title.trim() || 'Meu discurso'} language="pt-BR">
    <Page size="A4" style={styles.page}>
      {title.trim() && <Text style={styles.title}>{title.trim()}</Text>}
      {body.split(/\r?\n\s*\r?\n/u).filter(paragraph => paragraph.trim()).map((paragraph, index) =>
        <Text key={index} style={styles.paragraph} orphans={2} widows={2}>{paragraph}</Text>)}
      <Text fixed style={styles.pageNumber} render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
    </Page>
  </Document>).toBlob();
}
