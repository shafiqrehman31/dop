import React, { useState, useEffect } from 'react';
import { 
  Save, Upload, Image, Check, AlertCircle, RefreshCw, 
  Trash2, Plus, Sparkles, FileText, Globe
} from 'lucide-react';
import { CmsContent } from '../../types';
import { updateCms, uploadAsset } from '../../services/api';
import { compressImage } from '../../utils/imageOptimizer';

interface CmsEditorProps {
  cms: CmsContent;
  onCmsUpdated: (updated: CmsContent) => void;
}

export const CmsEditor: React.FC<CmsEditorProps> = ({ cms, onCmsUpdated }) => {
  const [formData, setFormData] = useState<CmsContent>(cms);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isUploadingFavicon, setIsUploadingFavicon] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    if (cms) {
      setFormData(cms);
    }
  }, [cms]);

  const handleInputChange = (field: keyof CmsContent, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleStatChange = (statKey: keyof CmsContent['stats'], value: string) => {
    setFormData((prev) => ({
      ...prev,
      stats: { ...prev.stats, [statKey]: value },
    }));
  };

  const handleCaseResultChange = (
    index: number,
    field: 'name' | 'city' | 'amount' | 'summary',
    value: string
  ) => {
    const updated = [...(formData.caseResults || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, caseResults: updated }));
  };

  const handleServiceChange = (index: number, field: string, value: string) => {
    const updatedServices = [...formData.services];
    updatedServices[index] = { ...updatedServices[index], [field]: value };
    setFormData((prev) => ({ ...prev, services: updatedServices }));
  };

  const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
    const updatedFaqs = [...formData.faqs];
    updatedFaqs[index] = { ...updatedFaqs[index], [field]: value };
    setFormData((prev) => ({ ...prev, faqs: updatedFaqs }));
  };

  const handleAddFaq = () => {
    setFormData((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id: `faq-${Date.now()}`,
          question: 'New Question Title',
          answer: 'Detailed legal explanation here...',
        },
      ],
    }));
  };

  const handleDeleteFaq = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

  // Logo file upload handler with automatic high-res compression & instant permanent save
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingLogo(true);
    setSaveStatus(null);
    try {
      // Compress to high-res, lightweight WebP/PNG (~20KB) so it permanently fits in storage
      const dataUrl = await compressImage(file, 380, 120);
      const updated = { ...formData, logoUrl: dataUrl };
      setFormData(updated);
      onCmsUpdated(updated);
      
      // Save permanently to both client and server immediately
      await updateCms(updated);
      await uploadAsset('logo', dataUrl);
      setSaveStatus('✓ Brand logo uploaded, permanently saved, and published live across the site!');
    } catch (err: any) {
      setSaveStatus(err.message || 'Error processing logo image.');
    } finally {
      setIsUploadingLogo(false);
      // Reset input value to allow re-uploading same file
      e.target.value = '';
    }
  };

  // Favicon file upload handler
  const handleFaviconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingFavicon(true);
    setSaveStatus(null);
    try {
      const dataUrl = await compressImage(file, 64, 64);
      const updated = { ...formData, faviconUrl: dataUrl };
      setFormData(updated);
      onCmsUpdated(updated);

      // Update runtime document favicon
      let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = dataUrl;

      // Save permanently to both client and server immediately
      await updateCms(updated);
      await uploadAsset('favicon', dataUrl);
      setSaveStatus('✓ Favicon uploaded, permanently saved, and applied live!');
    } catch (err: any) {
      setSaveStatus(err.message || 'Error processing favicon.');
    } finally {
      setIsUploadingFavicon(false);
      e.target.value = '';
    }
  };

  const handleRemoveLogo = async () => {
    const updated = { ...formData, logoUrl: '' };
    setFormData(updated);
    onCmsUpdated(updated);
    await updateCms(updated);
    setSaveStatus('✓ Custom logo removed and default brand emblem restored live.');
  };

  const handleRemoveFavicon = async () => {
    const updated = { ...formData, faviconUrl: '' };
    setFormData(updated);
    onCmsUpdated(updated);
    await updateCms(updated);
    setSaveStatus('✓ Custom favicon removed and default restored.');
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus(null);
    try {
      const updated = await updateCms(formData);
      onCmsUpdated(updated);
      setSaveStatus('✓ All website content, copy, and branding permanently saved and published live!');
    } catch (err: any) {
      setSaveStatus(err.message || 'Error updating CMS content');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSaveAll} className="space-y-8 text-slate-100 max-w-5xl">
      
      {/* Title & Save Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-display">
            Content Management System (CMS) & Assets
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Edit live website copy, hero messaging, phone & hours, fee percentage, case results, and brand assets.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Publishing Changes...' : 'Save & Publish Live'}</span>
        </button>
      </div>

      {saveStatus && (
        <div className="p-3.5 bg-blue-950/80 border border-blue-800 rounded-xl text-xs text-blue-300 flex items-center justify-between">
          <span>{saveStatus}</span>
          <button type="button" onClick={() => setSaveStatus(null)} className="text-blue-400 hover:text-white">✕</button>
        </div>
      )}

      {/* SECTION 1: Logo & Favicon Upload */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Image className="w-4 h-4 text-blue-400" />
            <span>Brand Assets: Logo & Favicon Upload</span>
          </h3>
          <p className="text-xs text-slate-400">
            Upload custom company mark and browser tab icon. Changes appear instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Logo Uploader */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">Website Header Logo</span>
              <span className="text-[11px] text-slate-500 font-mono">PNG / SVG / WebP</span>
            </div>

            <div className="h-24 bg-slate-900/80 rounded-lg border border-slate-800 flex items-center justify-center p-3">
              {formData.logoUrl ? (
                <img
                  src={formData.logoUrl}
                  alt="Custom Website Logo"
                  className="max-h-full max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-xs text-slate-500">Using Default SVG Wordmark</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploadingLogo ? 'Uploading...' : 'Choose Logo File'}</span>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/svg+xml, image/webp"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>

              {formData.logoUrl && (
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  className="p-2 text-red-400 hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
                  title="Remove Custom Logo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-[10px] text-slate-500">Recommended size: 240×60px transparent PNG</p>
          </div>

          {/* Favicon Uploader */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">Browser Favicon</span>
              <span className="text-[11px] text-slate-500 font-mono">ICO / PNG / SVG</span>
            </div>

            <div className="h-24 bg-slate-900/80 rounded-lg border border-slate-800 flex items-center justify-center p-3">
              {formData.faviconUrl ? (
                <img
                  src={formData.faviconUrl}
                  alt="Custom Favicon"
                  className="w-10 h-10 object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-xs text-slate-500">Using Default Favicon</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploadingFavicon ? 'Uploading...' : 'Choose Favicon File'}</span>
                <input
                  type="file"
                  accept="image/x-icon, image/png, image/svg+xml"
                  onChange={handleFaviconUpload}
                  className="hidden"
                />
              </label>

              {formData.faviconUrl && (
                <button
                  type="button"
                  onClick={handleRemoveFavicon}
                  className="p-2 text-red-400 hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
                  title="Remove Custom Favicon"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-[10px] text-slate-500">Recommended size: 64×64px square icon</p>
          </div>

        </div>
      </div>

      {/* SECTION 2: General Site, Contact & Regulatory Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
          Contact, Opening Hours & Company Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Website Brand Name</label>
            <input
              type="text"
              value={formData.siteName}
              onChange={(e) => handleInputChange('siteName', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Company Legal Name</label>
            <input
              type="text"
              value={formData.companyName || ''}
              onChange={(e) => handleInputChange('companyName', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Top Bar Phone Number</label>
            <input
              type="text"
              value={formData.contactPhone}
              onChange={(e) => handleInputChange('contactPhone', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Opening Hours</label>
            <input
              type="text"
              value={formData.openingHours || ''}
              onChange={(e) => handleInputChange('openingHours', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">WhatsApp Number (international digits)</label>
            <input
              type="text"
              value={formData.whatsappNumber || ''}
              onChange={(e) => handleInputChange('whatsappNumber', e.target.value)}
              placeholder="447700900123"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Official Claims Email</label>
            <input
              type="email"
              value={formData.contactEmail}
              onChange={(e) => handleInputChange('contactEmail', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">SRA / FCA Number</label>
            <input
              type="text"
              value={formData.sraNumber || ''}
              onChange={(e) => handleInputChange('sraNumber', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Company Registration Number</label>
            <input
              type="text"
              value={formData.companyNumber || ''}
              onChange={(e) => handleInputChange('companyNumber', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-slate-300 block mb-1">Consultation Office Address</label>
            <input
              type="text"
              value={formData.officeAddress}
              onChange={(e) => handleInputChange('officeAddress', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* SECTION 3: Hero Section Copy */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
          Homepage Hero & Fee Percentage
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Top Hero Kicker</label>
            <input
              type="text"
              value={formData.heroBadge}
              onChange={(e) => handleInputChange('heroBadge', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Primary Display Headline</label>
            <input
              type="text"
              value={formData.heroHeadline}
              onChange={(e) => handleInputChange('heroHeadline', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Value Proposition Subtitle</label>
            <textarea
              rows={3}
              value={formData.heroSubtitle}
              onChange={(e) => handleInputChange('heroSubtitle', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Primary CTA Button Text</label>
              <input
                type="text"
                value={formData.ctaText}
                onChange={(e) => handleInputChange('ctaText', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">
                Client Keep Percentage (% — e.g. 75 means 25% fee)
              </label>
              <input
                type="number"
                min={50}
                max={95}
                value={formData.clientKeepPercentage || 75}
                onChange={(e) => handleInputChange('clientKeepPercentage', Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Live Social Proof, Reviews & 3 Case Results */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-6">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
          Trust Signals, Reviews & 3 Real Case Results
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Client Rating</label>
            <input
              type="text"
              value={formData.stats.clientRating}
              onChange={(e) => handleStatChange('clientRating', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Tenants Helped</label>
            <input
              type="text"
              value={formData.tenantsHelped || ''}
              onChange={(e) => handleInputChange('tenantsHelped', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Review Platform</label>
            <input
              type="text"
              value={formData.reviewPlatform || ''}
              onChange={(e) => handleInputChange('reviewPlatform', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Review Count Label</label>
            <input
              type="text"
              value={formData.reviewCount || ''}
              onChange={(e) => handleInputChange('reviewCount', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Review Link URL</label>
            <input
              type="url"
              value={formData.reviewUrl || ''}
              onChange={(e) => handleInputChange('reviewUrl', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Total Recovered</label>
            <input
              type="text"
              value={formData.stats.claimsRecovered}
              onChange={(e) => handleStatChange('claimsRecovered', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Average Payout</label>
            <input
              type="text"
              value={formData.stats.averagePayout}
              onChange={(e) => handleStatChange('averagePayout', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono"
            />
          </div>
        </div>

        {/* 3 Case Results Editor */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            3 Real Case Results (Name, City, £ Amount)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(formData.caseResults || []).slice(0, 3).map((item, idx) => (
              <div key={item.id || idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleCaseResultChange(idx, 'name', e.target.value)}
                  placeholder="Client Name"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-semibold"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.city}
                    onChange={(e) => handleCaseResultChange(idx, 'city', e.target.value)}
                    placeholder="City"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
                  />
                  <input
                    type="text"
                    value={item.amount}
                    onChange={(e) => handleCaseResultChange(idx, 'amount', e.target.value)}
                    placeholder="£3,600"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-bold font-mono"
                  />
                </div>
                <textarea
                  rows={3}
                  value={item.summary}
                  onChange={(e) => handleCaseResultChange(idx, 'summary', e.target.value)}
                  placeholder="Short case outcome summary"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 5: FAQs Manager */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white">Frequently Asked Questions Editor</h3>
            <p className="text-xs text-slate-400">Manage questions and answers displayed to prospective tenants.</p>
          </div>
          <button
            type="button"
            onClick={handleAddFaq}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Question</span>
          </button>
        </div>

        <div className="space-y-4">
          {formData.faqs.map((faq, idx) => (
            <div key={faq.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => handleFaqChange(idx, 'question', e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-semibold focus:outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => handleDeleteFaq(idx)}
                  className="p-1.5 text-red-400 hover:bg-red-950/40 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => handleFaqChange(idx, 'answer', e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 6: Legal Regulatory Disclaimer */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-3">
        <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
          Footer Legal & SRA Regulatory Disclaimer
        </h3>
        <textarea
          rows={3}
          value={formData.legalDisclaimer}
          onChange={(e) => handleInputChange('legalDisclaimer', e.target.value)}
          className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Bottom Save Button */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-lg transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Publishing...' : 'Save & Publish Live'}</span>
        </button>
      </div>

    </form>
  );
};
