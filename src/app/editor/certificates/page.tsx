'use client';

import { useState } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { Trash2, Plus, ExternalLink, Award } from 'lucide-react';
import FileUpload from '@/components/editor/FileUpload';

export default function CertificatesEditorPage() {
  const certificates = usePortfolioStore((state) => state.portfolioData?.certificates || []);
  const addCertificate = usePortfolioStore((state) => state.addCertificate);
  const deleteCertificate = usePortfolioStore((state) => state.deleteCertificate);
  const updateCertificate = usePortfolioStore((state) => state.updateCertificate);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [credential, setCredential] = useState('');
  const [image, setImage] = useState('');
  const [verificationLink, setVerificationLink] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;

    addCertificate({
      title: title.trim(),
      issuer: issuer.trim(),
      credential: credential.trim(),
      image: image.trim(),
      verificationLink: verificationLink.trim(),
    });

    setTitle('');
    setIssuer('');
    setCredential('');
    setImage('');
    setVerificationLink('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Certificates</h2>
          <p className="text-sm text-zinc-400">Manage certifications, courses, and credentials.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" /> Add Certificate
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Add Certificate</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Certificate Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="AWS Certified Solutions Architect"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Issuing Organization</label>
              <input
                type="text"
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="Amazon Web Services"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Credential ID (Optional)</label>
              <input
                type="text"
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder="AWS-12938ADF2"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-500 font-medium">Verification Link (Optional)</label>
              <input
                type="text"
                value={verificationLink}
                onChange={(e) => setVerificationLink(e.target.value)}
                placeholder="https://credly.com/aws-cert"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="max-w-xs">
            <FileUpload
              label="Certificate Image Cover"
              value={image}
              onChange={(url) => setImage(url)}
              accept="image/*"
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-805 text-zinc-350 rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer active:scale-[0.98] transition-all"
            >
              Save Certificate
            </button>
          </div>
        </form>
      )}

      {/* Certificates list */}
      <div className="space-y-4">
        {certificates.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-xl p-8 text-center text-zinc-500 text-sm">
            No certificates added yet. Click &quot;Add Certificate&quot; above.
          </div>
        ) : (
          certificates.map((cert) => (
            <div
              key={cert.id}
              className="p-5 bg-zinc-900/20 border border-zinc-850 rounded-xl group hover:border-zinc-800 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-12 h-12 rounded object-cover border border-zinc-800"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded bg-zinc-900 border border-zinc-850 flex items-center justify-center text-blue-500 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-white text-sm">{cert.title}</h4>
                    <p className="text-xs text-zinc-450">Issued by {cert.issuer}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteCertificate(cert.id)}
                  className="p-1.5 rounded-lg bg-red-950/10 hover:bg-red-950/30 text-red-400 border border-red-900/0 hover:border-red-900/30 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 pt-2 border-t border-zinc-850/50">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Credential ID</label>
                    <input
                      type="text"
                      value={cert.credential}
                      onChange={(e) => updateCertificate(cert.id, { credential: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 font-semibold uppercase">Verification URL</label>
                    <input
                      type="text"
                      value={cert.verificationLink}
                      onChange={(e) => updateCertificate(cert.id, { verificationLink: e.target.value })}
                      className="w-full bg-zinc-950/40 border border-zinc-900 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-zinc-800"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
