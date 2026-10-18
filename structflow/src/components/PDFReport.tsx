import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import {Result} from '@/../types/assessment';

Font.register({
  family: 'Open Sans',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/opensans/v18/mem8YaGs126MiZpBA-UFVZ0e.ttf' },
    { src: 'https://fonts.gstatic.com/s/opensans/v18/mem5YaGs126MiZpBA-UNirkOUuhs.ttf', fontWeight: 600 }
  ]
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Open Sans'
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Open Sans',
    fontWeight: 'bold'
  },
  section: {
    marginBottom: 10
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold'
  },
  item: {
    marginBottom: 5,
    fontSize: 12
  },
  divider: {
    borderBottom: '1px solid #e2e8f0',
    marginVertical: 15
  }
});

interface PDFReportProps {
  results: Result[];
  overall: number;
}

export const PDFReport = ({ results, overall }: PDFReportProps) => (
  <Document>
    <Page style={styles.page}>
      <Text style={styles.header}>Relatório de Autoavaliação</Text>
      <Text style={styles.item}>Data: {new Date().toLocaleDateString()}</Text>
      
      <View style={styles.section}>
        <Text style={styles.title}>Média Geral: {overall.toFixed(2)}%</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.title}>Desempenho por Área</Text>
        {results.map((result) => (
          <Text key={result.name} style={styles.item}>
            â€¢ {result.name}: {result.percentage.toFixed(2)}%
          </Text>
        ))}
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.title}>Oportunidades de Crescimento</Text>
        {results.filter(t => t.areasToImprove.length > 0).map(topic => (
          <View key={topic.name} style={{ marginBottom: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>{topic.name}:</Text>
            {topic.areasToImprove.map((item, idx) => (
              <Text key={idx} style={styles.item}>
                - {item.question} (Pontuação: {item.score})
              </Text>
            ))}
          </View>
        ))}
      </View>
    </Page>
  </Document>
);
