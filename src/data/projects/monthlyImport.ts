import { Database } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const monthlyImport: Project = {
  slug: 'importacao-mensal-de-dados',
  category: 'data',
  icon: Database,
  title: l('Importação Mensal de Dados (ETL)', 'Monthly Data Import (ETL)'),
  categoryLabel: l('Integração de dados', 'Data integration'),
  summary: l(
    'Rotina ETL que lê planilhas recebidas, valida e converte os campos, descarta e registra as linhas inválidas e insere os registros em lote no PostgreSQL, arquivando o arquivo processado.',
    'ETL routine that reads received spreadsheets, validates and converts fields, discards and logs invalid rows and inserts records in batches into PostgreSQL, archiving the processed file.',
  ),
  technologies: ['Python', 'Pandas', 'PostgreSQL'],
  problem: l(
    'Dados mensais chegavam em planilhas, com formatos inconsistentes, e precisavam ser conferidos e carregados no banco associando-os a registros já existentes.',
    'Monthly data arrived in spreadsheets with inconsistent formats and had to be checked and loaded into the database, matched with existing records.',
  ),
  solution: l(
    'O script lê a planilha como texto, carrega do banco a associação de identificadores, valida e converte cada campo, separa as linhas inválidas (com registro do motivo), insere as válidas em lotes paginados com confirmação ao final e move a planilha para a pasta de processados com timestamp.',
    'The script reads the spreadsheet as text, loads the identifier mapping from the database, validates and converts each field, separates invalid rows (logging the reason), inserts valid ones in paged batches with a final commit and moves the spreadsheet to a processed folder with a timestamp.',
  ),
  architecture: [
    { title: l('Leitura', 'Reading'), description: l('Pandas lê tudo como texto para não perder zeros nem formatos.', 'Pandas reads everything as text so zeros and formats are not lost.') },
    { title: l('Validação', 'Validation'), description: l('Conversão de tipos e regras por campo; linhas inválidas registradas.', 'Type conversion and per-field rules; invalid rows logged.') },
    { title: l('Carga', 'Load'), description: l('PostgreSQL: inserção em lotes com `execute_values` e commit.', 'PostgreSQL: batch inserts with `execute_values` and commit.') },
    { title: l('Arquivamento', 'Archiving'), description: l('Move o arquivo para processados com data e hora.', 'Moves the file to processed with date and time.') },
  ],
  features: ls(
    ['Validação e conversão de campos', 'Registro das linhas rejeitadas com o motivo', 'Inserção em lote paginada', 'Fechamento seguro da conexão', 'Arquivamento do arquivo processado'],
    ['Field validation and conversion', 'Logging of rejected rows with the reason', 'Paged batch insertion', 'Safe connection closing', 'Archiving of the processed file'],
  ),
  screens: [
    {
      id: 'resumo',
      kind: 'dashboard',
      windowTitle: l('Resumo da validação', 'Validation summary'),
      caption: l('Linhas lidas, válidas e rejeitadas (dados fictícios)', 'Rows read, valid and rejected (fictitious data)'),
      alt: l('Três indicadores (lidas, válidas e rejeitadas) e um gráfico de barras por tipo de erro', 'Three indicators (read, valid and rejected) and a bar chart by error type'),
      kpis: [
        { label: l('Lidas', 'Read'), value: '500' },
        { label: l('Válidas', 'Valid'), value: '482' },
        { label: l('Rejeitadas', 'Rejected'), value: '18' },
      ],
      bars: [9, 5, 3, 1],
      barsLabel: l('Rejeições por tipo', 'Rejections by type'),
    },
    {
      id: 'erros',
      kind: 'table',
      windowTitle: l('erros_validacao.log', 'validation_errors.log'),
      caption: l('Linhas rejeitadas e motivo', 'Rejected rows and reason'),
      alt: l('Tabela com número da linha, campo e motivo da rejeição', 'Table with row number, field and rejection reason'),
      columns: ls(['Linha', 'Campo', 'Motivo'], ['Row', 'Field', 'Reason']),
      rows: [
        ['12', 'valor', 'Formato inválido'],
        ['47', 'data', 'Data inexistente'],
        ['131', 'id', 'Sem correspondência'],
        ['204', 'valor', 'Formato inválido'],
      ],
    },
    {
      id: 'carga',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('Carga', 'Load'),
      caption: l('Inserção em lote e arquivamento', 'Batch insert and archiving'),
      alt: l('Log da carga em lotes e do arquivamento do arquivo processado', 'Log of the batch load and the archiving of the processed file'),
      lines: [
        { text: 'associacoes carregadas: 1240', tone: 'info' },
        { text: 'validas=482 rejeitadas=18', tone: 'warn' },
        { text: 'inserindo lote 1/5 (100)', tone: 'ok' },
        { text: 'inserindo lote 5/5 (82)', tone: 'ok' },
        { text: 'commit realizado', tone: 'ok' },
        { text: 'arquivo movido para processados/20250301_1030', tone: 'info' },
      ],
    },
  ],
  challenges: ls(
    ['Manter zeros à esquerda e formatos ao ler planilhas', 'Garantir consistência com commit único ao final', 'Tornar os erros acionáveis para quem corrige a origem'],
    ['Keeping leading zeros and formats when reading spreadsheets', 'Ensuring consistency with a single final commit', 'Making errors actionable for whoever fixes the source'],
  ),
  outcomes: ls(
    ['Carga mensal padronizada e auditável', 'Problemas de qualidade visíveis na origem', 'Menos conferência manual'],
    ['Standardized, auditable monthly load', 'Quality issues made visible at the source', 'Less manual checking'],
  ),
  snippet: {
    language: 'python',
    title: l('Validação e inserção em lote', 'Validation and batch insert'),
    code: `import pandas as pd
from psycopg2.extras import execute_values


def clean(df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    df = df.copy()
    df["value"] = pd.to_numeric(df["value"].str.replace(",", "."), errors="coerce")
    invalid = df[df["value"].isna()]
    return df.dropna(subset=["value"]), invalid


def load(conn, rows: list[tuple]) -> None:
    with conn.cursor() as cur:
        execute_values(cur, "INSERT INTO records (id, value) VALUES %s", rows, page_size=100)
    conn.commit()
`,
  },
  demos: ['integracao-de-dados'],
}
