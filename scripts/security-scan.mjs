#!/usr/bin/env node
/**
 * Verificador de dados sensíveis. Executar antes de qualquer publicação:
 *   npm run security:scan            -> código-fonte e configuração
 *   npm run security:scan -- dist    -> também o resultado do build
 * Retorna código de saída 1 se encontrar algo.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const targets = ['src', 'public', 'index.html', 'package.json', 'vite.config.ts', '.github', 'README.md', 'docs', ...process.argv.slice(2)]
const SKIP_DIRS = new Set(['node_modules', '.git', 'coverage'])
const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.css', '.html', '.svg', '.md', '.yml', '.yaml', '.txt'])
const FORBIDDEN_FILES = [/^\.env(\..+)?$/i, /\.(xlsx?|xlsm|csv|db|sqlite3?|bak|dump|pem|key|pfx|7z|zip|log)$/i]

// Contatos públicos informados pelo titular (src/config/site.config.ts): aceitos nesse arquivo e no
// build (dist), pois vêm dessa única fonte. Números fictícios de teste são aceitos em qualquer lugar.
const CONTACT_FILE = join('src', 'config', 'site.config.ts')
const FAKE_VALUES = new Set(['5511912345678', '+55 (11) 91234-5678'])
const CONTACT_VALUES = new Set()
{
  const configPath = join(root, CONTACT_FILE)
  if (existsSync(configPath)) {
    const source = readFileSync(configPath, 'utf8')
    for (const re of [/email:\s*'([^']+)'/, /number:\s*'(\d+)'/]) {
      const found = re.exec(source)
      if (found) CONTACT_VALUES.add(found[1])
    }
  }
}

/** `docs`: regras que também valem para a documentação (que cita termos proibidos de propósito). */
const RULES = [
  { name: 'CPF', re: /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/, docs: true },
  { name: 'CNPJ', re: /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/, docs: true },
  { name: 'Endereço IP', re: /(?<![\d.])(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?![\d.])/, docs: true, notInBundle: true },
  { name: 'Token/credencial', re: /(ghp_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[\w-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|sk-[A-Za-z0-9]{20,})/, docs: true },
  { name: 'Senha/segredo atribuído', re: /\b(password|passwd|senha|secret|api[_-]?key|token)\b\s*[:=]\s*['"][^'"\s]{4,}['"]/i, docs: true },
  { name: 'URL interna', re: /https?:\/\/[^\s'")]*(\.local\b|\.intra\b|\.internal\b|\.corp\b|\.gov\.br)/i, docs: false },
  { name: 'Identificador funcional', re: /\b(masp|matr[ií]cula|siape)\b/i, docs: false },
  { name: 'Referência institucional', re: /(secretaria de estado|governo do estado|minist[eé]rio|prefeitura|[oó]rg[aã]o p[uú]blico|previd[eê]nci)/i, docs: false },
  { name: 'Dados de folha/remuneração', re: /\b(folha de pagamento|holerite|contracheque|sal[aá]rio|servidores? (ativos?|inativos?))\b/i, docs: false },
  { name: 'E-mail', re: /[\w.+-]+@(?!example\.(com|org)\b)[\w-]+(\.[\w-]+)*\.[a-z]{2,}/i, docs: false, contact: true },
  { name: 'Telefone', re: /(\+?55\s?\(?\d{2}\)?\s?9?\d{4}-?\d{4}|55\d{2}9?\d{8})/, docs: false, contact: true },
]

const findings = []

// Termos específicos (nomes de órgãos, sistemas internos etc.) ficam em um arquivo LOCAL, ignorado pelo Git,
// para que esses nomes nunca apareçam no repositório. Um termo (ou expressão regular) por linha.
const LOCAL_TERMS_FILE = join(root, '.security-terms.local')
if (existsSync(LOCAL_TERMS_FILE)) {
  const terms = readFileSync(LOCAL_TERMS_FILE, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
  if (terms.length) RULES.push({ name: 'Termo local proibido', re: new RegExp(`(${terms.join('|')})`, 'i'), docs: true })
} else {
  console.warn('Aviso: .security-terms.local não encontrado; termos institucionais específicos não foram verificados.')
}

function walk(path) {
  const abs = join(root, path)
  if (!existsSync(abs)) return
  if (statSync(abs).isDirectory()) {
    for (const entry of readdirSync(abs)) {
      if (!SKIP_DIRS.has(entry)) walk(join(path, entry))
    }
    return
  }
  scanFile(path, abs)
}

function scanFile(path, abs) {
  const name = path.split(sep).pop() ?? ''
  if (FORBIDDEN_FILES.some((re) => re.test(name))) {
    findings.push({ file: path, line: 0, rule: 'Arquivo proibido no repositório', text: name })
    return
  }
  if (!TEXT_EXT.has(extname(name).toLowerCase())) return

  // O teste de privacidade dos cases enumera termos proibidos de propósito.
  const isDoc = path.endsWith('.md') || path.split(sep)[0] === 'docs' || path === join('src', 'data', 'data.test.ts')
  const contactsAllowed = path === CONTACT_FILE || path.split(sep)[0] === 'dist'
  const inBundle = path.split(sep)[0] === 'dist' && extname(name) === '.js'
  readFileSync(abs, 'utf8')
    .split(/\r?\n/)
    .forEach((text, i) => {
      for (const rule of RULES) {
        if (isDoc && !rule.docs) continue
        // Em JS minificado, números de desenhos SVG parecem IPs; o código-fonte já foi verificado.
        if (inBundle && rule.notInBundle) continue
        const match = rule.re.exec(text)
        if (!match || FAKE_VALUES.has(match[0])) continue
        if (rule.contact && contactsAllowed && CONTACT_VALUES.has(match[0])) continue
        findings.push({ file: path, line: i + 1, rule: rule.name, text: match[0].slice(0, 60) })
      }
    })
}

for (const target of targets) walk(target)

if (findings.length === 0) {
  console.log(`OK: nenhuma ocorrência sensível. Alvos verificados: ${targets.filter((t) => existsSync(join(root, t))).join(', ')}.`)
} else {
  console.error(`ATENÇÃO: ${findings.length} ocorrência(s) a revisar:\n`)
  for (const f of findings) console.error(`  ${f.file}:${f.line}  [${f.rule}]  ${f.text}`)
  process.exitCode = 1
}
