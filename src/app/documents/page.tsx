'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Trash2, 
  ShieldCheck, 
  Plus, 
  CheckCircle2, 
  X 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PetDoc {
  id: string;
  name: string;
  category: 'vaccination' | 'medical' | 'prescription' | 'lab' | 'id';
  date: string;
  size: string;
  url: string;
}

export default function DocumentsPage() {
  const { activePet } = usePetCare();
  const [modalOpen, setModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<PetDoc | null>(null);

  const [docs, setDocs] = useState<PetDoc[]>([
    {
      id: 'doc-1',
      name: 'Rabies_3Year_Certificate_2025.pdf',
      category: 'vaccination',
      date: '10 May 2025',
      size: '1.2 MB',
      url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 'doc-2',
      name: 'Comprehensive_Blood_Panel_Results.pdf',
      category: 'lab',
      date: '15 Aug 2025',
      size: '2.4 MB',
      url: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 'doc-3',
      name: 'Microchip_Registration_AKC.pdf',
      category: 'id',
      date: '12 Jan 2025',
      size: '850 KB',
      url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
    },
  ]);

  const [newDocName, setNewDocName] = useState('');
  const [newCategory, setNewCategory] = useState<'vaccination' | 'medical' | 'prescription' | 'lab' | 'id'>('medical');

  if (!activePet) return null;

  const handleUploadMock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;

    const newDoc: PetDoc = {
      id: `doc-${Date.now()}`,
      name: newDocName.endsWith('.pdf') ? newDocName : `${newDocName}.pdf`,
      category: newCategory,
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      size: '1.5 MB',
      url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
    };

    setDocs([newDoc, ...docs]);
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
    setModalOpen(false);
    setNewDocName('');
  };

  const handleDelete = (id: string) => {
    setDocs(docs.filter((d) => d.id !== id));
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Encrypted Document Vault
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Medical Documents
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Store and preview vaccination certificates, lab results, prescriptions, and microchip papers.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Vaccines', count: docs.filter(d => d.category === 'vaccination').length, icon: '💉' },
            { label: 'Lab Reports', count: docs.filter(d => d.category === 'lab').length, icon: '🔬' },
            { label: 'Prescriptions', count: docs.filter(d => d.category === 'prescription').length, icon: '💊' },
            { label: 'Medical Notes', count: docs.filter(d => d.category === 'medical').length, icon: '📋' },
            { label: 'ID / Chip', count: docs.filter(d => d.category === 'id').length, icon: '🏷️' },
          ].map((cat, i) => (
            <FloatingCard key={i} className="p-3.5 text-center flex flex-col items-center justify-center">
              <span className="text-xl mb-1">{cat.icon}</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{cat.label}</span>
              <span className="text-[10px] text-slate-400 font-semibold">{cat.count} files</span>
            </FloatingCard>
          ))}
        </div>

        {/* Documents Table / Grid */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Stored Documents ({docs.length})
          </h2>

          <div className="space-y-2.5">
            {docs.map((doc) => (
              <FloatingCard key={doc.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate max-w-sm">
                      {doc.name}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Uploaded on {doc.date} • {doc.size}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => setPreviewDoc(doc)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>

        {/* Upload Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Upload Pet Document
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUploadMock} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Document Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DHPP_Booster_Proof_2026.pdf"
                    value={newDocName}
                    onChange={(e) => setNewDocName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Document Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="vaccination">💉 Vaccination Certificate</option>
                    <option value="lab">🔬 Diagnostic Lab Results</option>
                    <option value="prescription">💊 Veterinary Prescription</option>
                    <option value="medical">📋 Clinical Exam Report</option>
                    <option value="id">🏷️ Microchip / Kennel Registration</option>
                  </select>
                </div>

                {/* File Dropzone Area */}
                <div className="p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-center space-y-2 bg-slate-50 dark:bg-slate-800/40">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="font-bold text-slate-700 dark:text-slate-300">
                    Click to browse or drop file here
                  </p>
                  <p className="text-[10px] text-slate-400">
                    PDF, JPG, PNG up to 25MB (Encrypted in Supabase Storage)
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                  >
                    Upload Document
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Document Preview Modal */}
        {previewDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {previewDoc.name}
                  </h3>
                  <span className="text-xs text-slate-400">
                    Verified Document • {previewDoc.date}
                  </span>
                </div>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sample Document Graphic Preview */}
              <div className="w-full h-80 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewDoc.url}
                  alt={previewDoc.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-end gap-2">
                <a
                  href={previewDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Original</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
