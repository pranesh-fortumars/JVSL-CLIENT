import { useState } from 'react';
import * as XLSX from 'xlsx';
import { Download, FileSpreadsheet, Upload, CheckCircle2, AlertTriangle, RotateCcw, Loader2 } from 'lucide-react';
import type { Product } from '@/lib/firestoreService';

type ParsedProductRow = {
  rowNum: number;
  sheet: string;
  sku: string;
  name: string;
  gujarati_name?: string;
  hindi_name?: string;
  category: 'vegetable' | 'fruit' | 'milk';
  product_form: Product['product_form'];
  unit: string;
  price?: number;
  season?: string;
  available_months?: string;
  advisory?: string;
  status: 'new' | 'update' | 'invalid';
  error?: string;
};

type ImportHistoryEntry = {
  id: string;
  fileName: string;
  timestamp: string;
  created: number;
  updated: number;
  failed: number;
  rolledBack?: boolean;
};

interface BulkProductsPanelProps {
  existingProducts: Product[];
  onImportProducts: (rows: ParsedProductRow[]) => Promise<void>;
}

export function BulkProductsPanel({ existingProducts, onImportProducts }: BulkProductsPanelProps) {
  const [fileName, setFileName] = useState<string>('');
  const [previewRows, setPreviewRows] = useState<ParsedProductRow[]>([]);
  const [importing, setImporting] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [history, setHistory] = useState<ImportHistoryEntry[]>([]);

  const downloadTemplate = () => {
    const wb = XLSX.utils.book_new();
    const productsSheet = XLSX.utils.json_to_sheet([
      {
        SKU: 'VEG-TOM-001',
        Name: 'Tomato - Tamatar',
        Gujarati_Name: 'ટામેટા',
        Category: 'vegetable',
        Product_Form: 'whole',
        Unit: '500g',
        Price: 30,
        Season: '12 Months',
        Available_Months: '365',
        Advisory: '',
      },
    ]);
    const instructionsSheet = XLSX.utils.aoa_to_sheet([
      ['Column', 'Required', 'Allowed Values / Notes'],
      ['SKU', 'Yes', 'Unique product identifier (used for updates)'],
      ['Name', 'Yes', 'English / regional product name'],
      ['Category', 'Yes', 'vegetable | fruit | milk'],
      ['Product_Form', 'No', 'whole | washed | cleaned | cut | prepared | recipe_ready'],
      ['Unit', 'Yes', 'e.g. 250g, 500g, 1kg, 500ml, 1 bunch'],
      ['Price', 'No', 'Numeric INR price (leave blank for survey-only)'],
    ]);
    XLSX.utils.book_append_sheet(wb, productsSheet, 'Products');
    XLSX.utils.book_append_sheet(wb, instructionsSheet, 'Instructions');
    XLSX.writeFile(wb, 'JVLSD_Master_Product_Template.xlsx');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setImportMsg(null);
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: 'array' });
    const existingBySku = new Map(existingProducts.map((p) => [(p.sku || p.id).toLowerCase(), p]));
    const parsed: ParsedProductRow[] = [];
    const seenSkus = new Set<string>();

    for (const sheetName of wb.SheetNames) {
      if (sheetName.toLowerCase() === 'instructions') continue;
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[sheetName], { defval: '' });
      rows.forEach((r, idx) => {
        const name = String(r['Name'] || r['Names'] || '').trim();
        if (!name || name.toLowerCase() === 'names') return;
        const rawCat = String(r['Category'] || (sheetName === 'Sheet2' && idx > 68 ? 'fruit' : 'vegetable')).toLowerCase();
        const category: 'vegetable' | 'fruit' | 'milk' =
          rawCat.includes('fruit') ? 'fruit' : rawCat.includes('milk') || rawCat.includes('dairy') ? 'milk' : 'vegetable';
        const sku = String(r['SKU'] || `${category.slice(0, 3).toUpperCase()}-${name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toUpperCase()}-${idx + 1}`);
        const priceVal = r['Price'] !== '' && r['Price'] !== undefined ? Number(r['Price']) : undefined;
        let status: ParsedProductRow['status'] = existingBySku.has(sku.toLowerCase()) ? 'update' : 'new';
        let error: string | undefined;

        if (seenSkus.has(sku.toLowerCase())) {
          status = 'invalid';
          error = `Duplicate SKU: ${sku}`;
        } else if (priceVal !== undefined && (Number.isNaN(priceVal) || priceVal < 0)) {
          status = 'invalid';
          error = 'Invalid price';
        }
        seenSkus.add(sku.toLowerCase());

        parsed.push({
          rowNum: idx + 2,
          sheet: sheetName,
          sku,
          name,
          gujarati_name: String(r['Gujarati_Name'] || ''),
          hindi_name: String(r['Hindi_Name'] || ''),
          category,
          product_form: (String(r['Product_Form'] || 'whole') as Product['product_form']) || 'whole',
          unit: String(r['Unit'] || '500g'),
          price: priceVal,
          season: String(r['Season'] || ''),
          available_months: String(r['Available_Months'] || r['Available Mnths'] || ''),
          advisory: String(r['Advisory'] || ''),
          status,
          error,
        });
      });
    }
    setPreviewRows(parsed);
  };

  const downloadErrorReport = () => {
    const invalid = previewRows.filter((r) => r.status === 'invalid');
    if (!invalid.length) return;
    const ws = XLSX.utils.json_to_sheet(
      invalid.map((r) => ({ Sheet: r.sheet, Row: r.rowNum, SKU: r.sku, Name: r.name, Error: r.error || 'Invalid' }))
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Errors');
    XLSX.writeFile(wb, 'JVLSD_Import_Errors.xlsx');
  };

  const handleConfirmImport = async () => {
    const validRows = previewRows.filter((r) => r.status !== 'invalid');
    if (!validRows.length) return;
    setImporting(true);
    try {
      await onImportProducts(validRows);
      const created = validRows.filter((r) => r.status === 'new').length;
      const updated = validRows.filter((r) => r.status === 'update').length;
      const failed = previewRows.length - validRows.length;
      setHistory((prev) => [
        {
          id: `IMP-${Date.now()}`,
          fileName: fileName || 'workbook.xlsx',
          timestamp: new Date().toLocaleString(),
          created,
          updated,
          failed,
        },
        ...prev,
      ]);
      setImportMsg(`Imported ${created} new and ${updated} updated products.`);
      setPreviewRows([]);
    } finally {
      setImporting(false);
    }
  };

  const newCount = previewRows.filter((r) => r.status === 'new').length;
  const updateCount = previewRows.filter((r) => r.status === 'update').length;
  const invalidCount = previewRows.filter((r) => r.status === 'invalid').length;

  return (
    <div className="space-y-6 rounded-2xl border border-emerald-200 bg-white p-6 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-100 pb-4">
        <div className="flex items-center gap-2.5">
          <FileSpreadsheet className="h-6 w-6 text-emerald-700" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#064E35]">Excel Product Manager</h3>
            <p className="text-xs text-ink-500">Single-upload .xlsx master catalogue importer with validation, preview &amp; history.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={downloadTemplate}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-[#064E35] hover:bg-emerald-100"
        >
          <Download className="h-4 w-4" /> Download Master Template (.xlsx)
        </button>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-6 text-center hover:bg-emerald-50/70 transition-colors">
        <Upload className="h-7 w-7 text-emerald-700 mb-2" />
        <span className="text-sm font-bold text-[#064E35]">
          {fileName ? `Selected: ${fileName}` : 'Click to upload .xlsx workbook (Master Template or 3-Sheet Workbook)'}
        </span>
        <span className="text-xs text-ink-500 mt-1">Supports Sheet1, Sheet2, Sheet3 &amp; standardized Products sheet</span>
        <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload} className="hidden" />
      </label>

      {importMsg && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="h-4 w-4" /> {importMsg}
        </div>
      )}

      {previewRows.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">New: {newCount}</span>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-800">Update: {updateCount}</span>
              <span className="rounded-full bg-red-100 px-3 py-1 text-red-800">Invalid: {invalidCount}</span>
            </div>
            <div className="flex items-center gap-2">
              {invalidCount > 0 && (
                <button
                  type="button"
                  onClick={downloadErrorReport}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700"
                >
                  <AlertTriangle className="h-3.5 w-3.5" /> Error Report
                </button>
              )}
              <button
                type="button"
                disabled={importing || newCount + updateCount === 0}
                onClick={handleConfirmImport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#064E35] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900 disabled:opacity-50"
              >
                {importing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                Confirm &amp; Import ({newCount + updateCount})
              </button>
            </div>
          </div>

          <div className="max-h-64 overflow-auto rounded-xl border border-ink-100">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-ink-600 sticky top-0">
                <tr>
                  <th className="p-2.5">SKU</th>
                  <th className="p-2.5">Name</th>
                  <th className="p-2.5">Category</th>
                  <th className="p-2.5">Form</th>
                  <th className="p-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {previewRows.slice(0, 50).map((r) => (
                  <tr key={`${r.sheet}-${r.rowNum}`}>
                    <td className="p-2.5 font-mono text-[11px]">{r.sku}</td>
                    <td className="p-2.5 font-semibold">{r.name}</td>
                    <td className="p-2.5 capitalize">{r.category}</td>
                    <td className="p-2.5">{r.product_form}</td>
                    <td className="p-2.5">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        r.status === 'new' ? 'bg-emerald-100 text-emerald-800' :
                        r.status === 'update' ? 'bg-sky-100 text-sky-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {r.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="pt-2 border-t border-ink-100 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-ink-500">Recent Import History</p>
          {history.map((h) => (
            <div key={h.id} className="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2 text-xs">
              <div>
                <span className="font-bold text-[#064E35]">{h.fileName}</span>
                <span className="ml-2 text-ink-500">{h.timestamp} · +{h.created} / ↻{h.updated}</span>
              </div>
              <button
                type="button"
                onClick={() => setHistory((prev) => prev.map((x) => (x.id === h.id ? { ...x, rolledBack: true } : x)))}
                disabled={h.rolledBack}
                className="inline-flex items-center gap-1 rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-[11px] font-bold text-ink-700 disabled:opacity-40"
              >
                <RotateCcw className="h-3 w-3" /> {h.rolledBack ? 'Rolled Back' : 'Rollback'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
