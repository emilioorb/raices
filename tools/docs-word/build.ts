import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  LevelFormat,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  TabStopType,
  Table,
  TableCell,
  TableOfContents,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from "docx";

type Block =
  | { kind: "heading"; level: 1 | 2 | 3; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "figure"; caption: string; path: string }
  | { kind: "note"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "table"; header: string[]; rows: string[][] };

interface DocumentSpec {
  source: string;
  output: string;
  label: string;
  shortTitle: string;
  version?: string;
  withContents?: boolean;
}

const HERE = dirname(fileURLToPath(import.meta.url));
const PROJECT = resolve(HERE, "../..");
const OUT_DIR = resolve(PROJECT, "docs/word");

const COLOR = { blue: "1B4154", orange: "F15B30", orangeText: "CD441A", ink: "1F2A30", muted: "5F6F78", line: "D5DDE1", band: "F3F6F7" };
const FONT = { text: "Bitter", strong: "Bitter Bold", code: "Consolas" };
const PAGE = { width: 12240, height: 15840, margin: 1440 };
const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;
const LOGO = { data: readFileSync(resolve(HERE, "assets/logo.png")), ratio: 0 };
const LOCKUP = { data: readFileSync(resolve(HERE, "assets/cover-lockup.png")), ratio: 0 };

const COVER = {
  author: "Emilio José Rodríguez Briceño",
  degree: "Licenciatura en Ingeniería en Tecnologías de la Información y Comunicación Empresarial",
  university: "Universidad Invenio",
  course: "Trabajo Comunal Universitario",
  client: "Centro Diurno Asociación Coraje y Esperanza",
  supervisor: "Grettel Cruz Ramírez",
  date: "4 de diciembre de 2026",
};

const DOCUMENTS: DocumentSpec[] = [
  { source: "docs/srs.md", output: "Raices - SRS.docx", label: "Especificación de requisitos de software", shortTitle: "SRS", version: "Versión 1.0", withContents: true },
  { source: "docs/evaluacion.md", output: "Raices - Evaluacion del proyecto.docx", label: "Evaluación del proyecto", shortTitle: "Evaluación del proyecto" },
  { source: "docs/aprobaciones/plantilla-ciclo.md", output: "Raices - Aprobacion de ciclo.docx", label: "Aprobación de ciclo", shortTitle: "Aprobación de ciclo" },
];

function pngRatio(data: Buffer): number {
  return data.readUInt32BE(16) / data.readUInt32BE(20);
}

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

const isTableLine = (line: string): boolean => line.trim().startsWith("|");
const isSeparator = (line: string): boolean => /^\|[\s:|-]+\|$/.test(line.trim());
const ORDERED = /^\d+\.\s+/;
const BULLET = /^-\s+/;

// Las notas que hablan del archivo fuente son para quien mantiene la plantilla, no para quien firma.
const isInternalNote = (text: string): boolean => text.includes(".md");

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (line === "") {
      index += 1;
      continue;
    }
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    if (heading) {
      blocks.push({ kind: "heading", level: heading[1].length as 1 | 2 | 3, text: heading[2] });
      index += 1;
      continue;
    }
    const comment = /^<!--\s*(.*?)\s*-->$/.exec(line);
    if (comment) {
      if (!isInternalNote(comment[1])) blocks.push({ kind: "note", text: comment[1] });
      index += 1;
      continue;
    }
    if (isTableLine(line)) {
      const tableLines: string[] = [];
      while (index < lines.length && isTableLine(lines[index])) {
        tableLines.push(lines[index]);
        index += 1;
      }
      const [header, ...rest] = tableLines.filter((row) => !isSeparator(row)).map(splitRow);
      blocks.push({ kind: "table", header, rows: rest });
      continue;
    }
    const marker = ORDERED.test(line) ? ORDERED : BULLET.test(line) ? BULLET : null;
    if (marker) {
      const items: string[] = [];
      while (index < lines.length && marker.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(marker, ""));
        index += 1;
      }
      blocks.push({ kind: "list", ordered: marker === ORDERED, items });
      continue;
    }
    const figure = /^!\[(.*)\]\((.*)\)$/.exec(line);
    if (figure) {
      blocks.push({ kind: "figure", caption: figure[1], path: figure[2] });
      index += 1;
      continue;
    }
    const soloBold = /^\*\*([^*]+)\*\*$/.exec(line);
    blocks.push(soloBold ? { kind: "heading", level: 3, text: soloBold[1] } : { kind: "paragraph", text: line });
    index += 1;
  }
  return blocks;
}

interface RunStyle {
  size?: number;
  color?: string;
  bold?: boolean;
  italics?: boolean;
}

function inlineRuns(text: string, style: RunStyle = {}): TextRun[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    .filter((part) => part !== "")
    .map((part) => {
      if (part.startsWith("**")) return new TextRun({ ...style, text: part.slice(2, -2), bold: true });
      if (part.startsWith("`")) return new TextRun({ ...style, text: part.slice(1, -1), font: FONT.code });
      return new TextRun({ ...style, text: part });
    });
}

function columnWidths(header: string[], rows: string[][]): number[] {
  const weights = header.map((title, column) => {
    const longest = Math.max(title.length, ...rows.map((row) => (row[column] ?? "").length));
    const longestWord = Math.max(...[title, ...rows.map((row) => row[column] ?? "")].flatMap((cell) => cell.split(/\s+/).map((word) => word.length)));
    const minimum = title === "Firma" || title === "Fecha" ? 16 : 10;
    return Math.max(Math.min(longest, 46), longestWord + 2, minimum);
  });
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const widths = weights.map((weight) => Math.floor((weight / total) * CONTENT_WIDTH));
  widths[widths.length - 1] += CONTENT_WIDTH - widths.reduce((sum, width) => sum + width, 0);
  return widths;
}

const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: "auto" };
const RULE = { style: BorderStyle.SINGLE, size: 4, color: COLOR.line };
const STRONG_RULE = { style: BorderStyle.SINGLE, size: 10, color: COLOR.blue };
const BODY_BORDERS = { top: NO_BORDER, bottom: RULE, left: NO_BORDER, right: NO_BORDER };
const HEADER_BORDERS = { top: STRONG_RULE, bottom: STRONG_RULE, left: NO_BORDER, right: NO_BORDER };
const LAST_BORDERS = { top: NO_BORDER, bottom: STRONG_RULE, left: NO_BORDER, right: NO_BORDER };
const CELL_MARGINS = { top: 70, bottom: 70, left: 110, right: 110 };

function tableBlock(header: string[], rows: string[][]): Table {
  const widths = columnWidths(header, rows);
  const isFieldTable = header.length === 2 && header[0] === "Campo";
  const isSignature = header.includes("Firma");
  const cell = (text: string, column: number, style: RunStyle, borders: typeof BODY_BORDERS): TableCell =>
    new TableCell({
      width: { size: widths[column], type: WidthType.DXA },
      borders,
      margins: CELL_MARGINS,
      verticalAlign: VerticalAlign.TOP,
      children: [new Paragraph({ spacing: { before: 0, after: 0, line: 252 }, children: inlineRuns(text, { size: 18, ...style }) })],
    });
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: header.map((title, column) => cell(title, column, { color: COLOR.blue, bold: true }, HEADER_BORDERS)),
  });
  const bodyRows = rows.map(
    (row, rowIndex) =>
      new TableRow({
        cantSplit: true,
        height: isSignature ? { value: 1100, rule: "atLeast" } : undefined,
        children: header.map((_, column) =>
          cell(row[column] ?? "", column, isFieldTable && column === 0 ? { bold: true, color: COLOR.blue } : {}, rowIndex === rows.length - 1 ? LAST_BORDERS : BODY_BORDERS),
        ),
      }),
  );
  const borders = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER, insideHorizontal: NO_BORDER, insideVertical: NO_BORDER };
  return new Table({ width: { size: CONTENT_WIDTH, type: WidthType.DXA }, columnWidths: widths, borders, rows: [headerRow, ...bodyRows] });
}

function signatureBlock(header: string[], rows: string[][]): Table {
  const field = (row: string[], name: string): string => row[header.indexOf(name)] ?? "";
  const columns = Math.max(rows.length, 2);
  const width = Math.floor(CONTENT_WIDTH / columns);
  const line = (text: string, style: RunStyle = {}): Paragraph => new Paragraph({ spacing: { before: 0, after: 20 }, children: inlineRuns(text, { size: 19, ...style }) });
  const signer = (row: string[] | undefined): TableCell =>
    new TableCell({
      width: { size: width, type: WidthType.DXA },
      borders: { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER },
      margins: { top: 0, bottom: 0, left: 0, right: 500 },
      children: row
        ? [
            new Paragraph({ spacing: { before: 1300, after: 0 }, children: [] }),
            new Paragraph({ spacing: { before: 0, after: 20 }, border: { top: { style: BorderStyle.SINGLE, size: 6, color: COLOR.ink, space: 6 } }, children: [new TextRun({ text: field(row, "Nombre") || "Nombre:", bold: true, size: 20 })] }),
            line(field(row, "Cargo"), { color: COLOR.muted }),
            line(field(row, "Parte"), { color: COLOR.muted }),
            new Paragraph({ spacing: { before: 260, after: 0 }, children: [new TextRun({ text: "Fecha: ______ / ______ / ____________", size: 19 })] }),
          ]
        : [new Paragraph({ children: [] })],
    });
  const borders = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER, insideHorizontal: NO_BORDER, insideVertical: NO_BORDER };
  return new Table({
    width: { size: width * columns, type: WidthType.DXA },
    columnWidths: Array.from({ length: columns }, () => width),
    borders,
    rows: [new TableRow({ cantSplit: true, children: Array.from({ length: columns }, (_, index) => signer(rows[index])) })],
  });
}

function coverLine(label: string, value: string): Paragraph[] {
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 30 }, children: [new TextRun({ text: label.toUpperCase(), size: 15, color: COLOR.muted, characterSpacing: 24 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 }, children: [new TextRun({ text: value, size: 22 })] }),
  ];
}

function coverPage(title: string, spec: DocumentSpec): (Paragraph | TableOfContents)[] {
  const [name, subject] = title.includes(":") ? title.split(/:\s*/, 2) : [title, ""];
  const contents = spec.withContents
    ? [
        new Paragraph({ spacing: { before: 0, after: 240 }, children: [new TextRun({ text: "Contenido", font: FONT.strong, size: 30, color: COLOR.blue })] }),
        new TableOfContents("Contenido", { hyperlink: true, headingStyleRange: "1-1" }),
        new Paragraph({ children: [new PageBreak()] }),
      ]
    : [];
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 1300, after: 800 }, children: [new ImageRun({ type: "png", data: LOCKUP.data, transformation: { width: 380, height: Math.round(380 / LOCKUP.ratio) } })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 120 }, children: [new TextRun({ text: spec.label.toUpperCase(), font: FONT.strong, size: 18, color: COLOR.orangeText, characterSpacing: 30 })] }),
    new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, children: [new TextRun({ text: name })] }),
    ...(subject ? [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 }, children: [new TextRun({ text: subject, size: 26, color: COLOR.blue })] })] : []),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 360, after: 500 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: COLOR.orange, space: 1 } }, indent: { left: 3900, right: 3900 }, children: [] }),
    ...coverLine("Autor", COVER.author),
    ...coverLine("Carrera", COVER.degree),
    ...coverLine("Universidad", COVER.university),
    ...coverLine("Curso", COVER.course),
    ...coverLine("Institución beneficiaria", COVER.client),
    ...coverLine("Supervisora", COVER.supervisor),
    ...coverLine("Fecha", spec.version ? `${COVER.date} · ${spec.version}` : COVER.date),
    new Paragraph({ children: [new PageBreak()] }),
    ...contents,
  ];
}

type Flow = Paragraph | Table | TableOfContents;

// Figura al estilo APA 7: número en negrita, título en cursiva y la imagen debajo.
function figureBlock(caption: string, path: string, source: string): Paragraph[] {
  const [number, title] = caption.split(/\.\s+/, 2);
  const data = readFileSync(resolve(PROJECT, dirname(source), path));
  const width = 600;
  return [
    new Paragraph({ keepNext: true, spacing: { before: 200, after: 30 }, children: [new TextRun({ text: number, bold: true })] }),
    new Paragraph({ keepNext: true, spacing: { before: 0, after: 140 }, children: [new TextRun({ text: title ?? "", italics: true })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 240 }, children: [new ImageRun({ type: "png", data, transformation: { width, height: Math.round(width / pngRatio(data)) } })] }),
  ];
}

function renderBlocks(blocks: Block[], spec: DocumentSpec): Flow[] {
  const children: Flow[] = [];
  let listInstance = 0;
  for (const block of blocks) {
    switch (block.kind) {
      case "heading":
        if (block.level === 1) children.push(...coverPage(block.text, spec));
        else children.push(new Paragraph({ heading: block.level === 2 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2, children: [new TextRun({ text: block.text })] }));
        break;
      case "paragraph":
        children.push(new Paragraph({ children: inlineRuns(block.text) }));
        break;
      case "note":
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 140, line: 252 },
            indent: { left: 200 },
            border: { left: { style: BorderStyle.SINGLE, size: 12, color: COLOR.orange, space: 8 } },
            children: inlineRuns(block.text, { size: 17, color: COLOR.muted }),
          }),
        );
        break;
      case "figure":
        children.push(...figureBlock(block.caption, block.path, spec.source));
        break;
      case "list":
        listInstance += 1;
        children.push(
          ...block.items.map(
            (item) =>
              new Paragraph({
                numbering: { reference: block.ordered ? "ordered" : "bullets", level: 0, instance: listInstance },
                spacing: { before: 0, after: 70 },
                children: inlineRuns(item),
              }),
          ),
        );
        break;
      case "table":
        children.push(block.header.includes("Firma") ? signatureBlock(block.header, block.rows) : tableBlock(block.header, block.rows), new Paragraph({ spacing: { before: 0, after: 80 }, children: [] }));
        break;
    }
  }
  return children;
}

function runningHeader(shortTitle: string): Header {
  return new Header({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH }],
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR.line, space: 6 } },
        children: [
          new ImageRun({ type: "png", data: LOGO.data, transformation: { width: 62, height: Math.round(62 / LOGO.ratio) } }),
          new TextRun({ children: [`\t${shortTitle}   `, PageNumber.CURRENT], size: 16, color: COLOR.muted }),
        ],
      }),
    ],
  });
}

function runningFooter(): Footer {
  return new Footer({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_WIDTH }],
        children: [
          new TextRun({ text: "Centro Diurno Asociación Coraje y Esperanza", size: 15, color: COLOR.muted }),
          new TextRun({ text: "\tTrabajo Comunal Universitario · Universidad Invenio", size: 15, color: COLOR.muted }),
        ],
      }),
    ],
  });
}

function headingStyle(size: number, before: number, after: number) {
  return { run: { font: FONT.strong, size, color: COLOR.blue }, paragraph: { spacing: { before, after }, keepNext: true } };
}

function buildDocument(spec: DocumentSpec): Document {
  const blocks = parseMarkdown(readFileSync(resolve(PROJECT, spec.source), "utf8"));
  const listLevel = (format: (typeof LevelFormat)[keyof typeof LevelFormat], text: string) => ({
    levels: [{ level: 0, format, text, alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 320 } } } }],
  });
  return new Document({
    creator: "Raíces",
    title: `Raíces: ${spec.label}`,
    fonts: [
      { name: FONT.text, data: readFileSync(resolve(HERE, "fonts/Bitter-Regular.ttf")) },
      { name: FONT.strong, data: readFileSync(resolve(HERE, "fonts/Bitter-Bold.ttf")) },
    ],
    styles: {
      default: {
        document: { run: { font: FONT.text, size: 21, color: COLOR.ink }, paragraph: { spacing: { before: 0, after: 140, line: 300 } } },
        title: headingStyle(52, 0, 120),
        heading1: headingStyle(30, 420, 160),
        heading2: headingStyle(22, 300, 110),
      },
    },
    numbering: {
      config: [
        { reference: "ordered", ...listLevel(LevelFormat.DECIMAL, "%1.") },
        { reference: "bullets", ...listLevel(LevelFormat.BULLET, "•") },
      ],
    },
    sections: [
      {
        properties: {
          titlePage: true,
          page: { size: { width: PAGE.width, height: PAGE.height }, margin: { top: PAGE.margin, bottom: PAGE.margin, left: PAGE.margin, right: PAGE.margin, header: 620, footer: 620 } },
        },
        headers: { default: runningHeader(`${spec.shortTitle} · Raíces`), first: new Header({ children: [] }) },
        footers: { default: runningFooter(), first: new Footer({ children: [] }) },
        children: renderBlocks(blocks, spec),
      },
    ],
  });
}

LOGO.ratio = pngRatio(LOGO.data);
LOCKUP.ratio = pngRatio(LOCKUP.data);
mkdirSync(OUT_DIR, { recursive: true });
for (const spec of DOCUMENTS) {
  const target = resolve(OUT_DIR, spec.output);
  writeFileSync(target, await Packer.toBuffer(buildDocument(spec)));
  console.log(target);
}
