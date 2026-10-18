// components/SpeechPDF.tsx
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';

interface DataType {
  title?: string;
  introduction?: string;
  development?: {
    topicTitle?: string;
    topicIntroduction?: string;
    scripture?: string;
    quote?: string;
    experience?: string;
    conclusion?: string;
  }[];
  conclusion?: string;
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginRight: 20,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 15,
  },
  topicTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2d3748',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#4a5568',
  },
  content: {
    fontSize: 12,
    marginBottom: 10,
    lineHeight: 1.4,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    marginVertical: 15,
  },
});

const SpeechPDF = ({ data }: { data: DataType }) => (
  <Document>
    <Page style={styles.page}>
      {/* Cabeçalho com logo */}
      <View style={styles.header}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image
          src="/StructFlowName.png" // Certifique-se de ter o arquivo na pasta public
          style={styles.logo}
        />
      </View>

      {/* Título centralizado */}
      <Text style={styles.title}>{data?.title || 'Título do Discurso'}</Text>

      {/* Introdução */}
      {data?.introduction && (
        <View style={styles.section}>
          <Text style={styles.subtitle}>Introdução:</Text>
          <Text style={styles.content}>{data.introduction}</Text>
        </View>
      )}

      {/* Desenvolvimento */}
      {data?.development?.map((topic, index: number) => (
        <View key={index} style={styles.section}>
          <View style={styles.divider} />

          <Text style={styles.topicTitle}>{`${index + 1}. ${topic.topicTitle || 'Título do Tópico'}`}</Text>
          
          {topic.topicIntroduction && (
            <View style={styles.section}>
              <Text style={styles.subtitle}>Introdução do Tópico:</Text>
              <Text style={styles.content}>{topic.topicIntroduction}</Text>
            </View>
          )}

          {topic.scripture && (
            <View style={styles.section}>
              <Text style={styles.subtitle}>Escritura:</Text>
              <Text style={styles.content}>{topic.scripture}</Text>
            </View>
          )}

          {topic.quote && (
            <View style={styles.section}>
              <Text style={styles.subtitle}>Citação:</Text>
              <Text style={styles.content}>{topic.quote}</Text>
            </View>
          )}

          {topic.experience && (
            <View style={styles.section}>
              <Text style={styles.subtitle}>Experiência Pessoal:</Text>
              <Text style={styles.content}>{topic.experience}</Text>
            </View>
          )}

          {topic.conclusion && (
            <View style={styles.section}>
              <Text style={styles.subtitle}>Conclusão do Tópico:</Text>
              <Text style={styles.content}>{topic.conclusion}</Text>
            </View>
          )}
        </View>
      ))}

      {/* Conclusão Final */}
      {data?.conclusion && (
        <View style={styles.section}>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>Conclusão do Discurso:</Text>
          <Text style={styles.content}>{data.conclusion}</Text>
        </View>
      )}
    </Page>
  </Document>
);


export default SpeechPDF;

