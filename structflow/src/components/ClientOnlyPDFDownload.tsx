'use client';

import { PDFDownloadLink } from '@react-pdf/renderer';
import { ReactNode } from 'react';

export default function ClientOnlyPDFDownload({
  document,
  fileName,
  children
}: {
  document: ReactNode;
  fileName: string;
  children: ReactNode;
}) {
  return (
    <PDFDownloadLink document={document} fileName={fileName}>
      {({ loading }) => (loading ? 'Preparando PDF...' : children)}
    </PDFDownloadLink>
  );
}