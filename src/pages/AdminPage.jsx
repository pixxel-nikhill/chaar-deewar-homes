import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Upload,
  Image as ImageIcon,
  Building2,
  Inbox,
  Settings,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ArrowLeft,
  ExternalLink,
  RefreshCw,
  HardDrive,
  Star,
} from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import {
  apiGet,
  apiJson,
  apiUpload,
  getAdminToken,
  setAdminToken,
  resolveMediaUrl,
  API_BASE_URL,
} from '../lib/api.js';
import { compressImageClient } from '../lib/compressClient.js';
import { STATUS_PRESETS, JAIPUR_NEIGHBORHOODS, formatBytes } from '../lib/constants.js';
import StatusBadge from '../components/StatusBadge.jsx';

const EMPTY_FORM = {
  name: '',
  shortSummary: '',
  description: '',
  price: '',
  priceLabel: '',
  listingType: 'Sale',
  statusBadge: 'Available',
  location: '',
  neighborhood: 'Malviya Nagar',
  areaSqft: '',
  bhk: '',
  bathrooms: '',
  floor: '',
  facing: '',
  furnishing: 'Semi-Furnished',
  parking: '',
  yearBuilt: '',
  highlights: '',
  amenities: '',
  nearbyLandmarks: '',
  featured: true,
  images: [],
};

export default function AdminPage() {
  const { settings, properties, refreshSettings, refreshProperties, dbConnected } = useSite();

  const [token, setToken] = useState(getAdminToken());
  const [adminUser, setAdminUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(Boolean(getAdminToken()));

  // Login state
  const [loginEmail, setLoginEmail] = useState('admin@chaardeewarhomes.in');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState('properties'); // properties | brand | inquiries | reviews
  const [stats, setStats] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [reviewsList, setReviewsList] = useState([]);
  const [toast, setToast] = useState(null); // { type: 'success'|'error', text }

  // Property Editor state
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [compressionSummary, setCompressionSummary] = useState([]);
  const [savingProperty, setSavingProperty] = useState(false);

  // Brand / Logo / 3 Contact Numbers state
  const [brandForm, setBrandForm] = useState({
    brandName: settings.brandName,
    subtitle: settings.subtitle,
    tagline: settings.tagline,
    officeAddress: settings.officeAddress,
    officeHours: settings.officeHours,
    email: settings.email,
    contactNumbers: settings.contactNumbers || [],
  });
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [logoCompression, setLogoCompression] = useState(null);
  const [savingBrand, setSavingBrand] = useState(false);

  const showToast = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const loadAdminData = useCallback(async () => {
    try {
      const [statsRes, inquiriesRes, reviewsRes] = await Promise.all([
        apiGet('/api/admin/stats', { auth: true }),
        apiGet('/api/admin/inquiries', { auth: true }),
        apiGet('/api/admin/reviews', { auth: true }),
      ]);
      setStats(statsRes);
      setInquiries(inquiriesRes.inquiries || []);
      setReviewsList(reviewsRes.reviews || []);
    } catch (err) {
      if (err.status === 401) {
        setAdminToken('');
        setToken('');
        setAdminUser(null);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function verify() {
      if (!token) {
        setAuthChecking(false);
        return;
      }
      try {
        const res = await apiGet('/api/admin/me', { auth: true });
        if (active) {
          setAdminUser(res.admin);
          await loadAdminData();
        }
      } catch {
        if (active) {
          setAdminToken('');
          setToken('');
          setAdminUser(null);
        }
      } finally {
        if (active) setAuthChecking(false);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [token, loadAdminData]);

  useEffect(() => {
    setBrandForm({
      brandName: settings.brandName || 'Chaar Deewar Homes',
      subtitle: settings.subtitle || 'Resale Flat Advisory',
      tagline: settings.tagline || 'Expert Advice. Confident Decisions.',
      officeAddress: settings.officeAddress || '',
      officeHours: settings.officeHours || '',
      email: settings.email || '',
      contactNumbers: (settings.contactNumbers || []).slice(0, 3),
    });
  }, [settings]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginBusy(true);
    try {
      const res = await apiJson('/api/admin/login', 'POST', {
        email: loginEmail,
        password: loginPassword,
      });
      setAdminToken(res.token);
      setToken(res.token);
      setAdminUser(res.admin);
      setLoginPassword('');
      await loadAdminData();
    } catch (err) {
      setLoginError(err.message || 'Sign in failed.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    setToken('');
    setAdminUser(null);
  };

  const openNewPropertyForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setCompressionSummary([]);
    setFormOpen(true);
  };

  const openEditPropertyForm = (prop) => {
    setEditingId(prop._id);
    setForm({
      name: prop.name || '',
      shortSummary: prop.shortSummary || '',
      description: prop.description || '',
      price: prop.price ? String(prop.price) : '',
      priceLabel: prop.priceLabel || '',
      listingType: prop.listingType || 'Sale',
      statusBadge: prop.statusBadge || 'Available',
      location: prop.location || '',
      neighborhood: prop.neighborhood || 'Malviya Nagar',
      areaSqft: prop.areaSqft || '',
      bhk: prop.bhk || '',
      bathrooms: prop.bathrooms || '',
      floor: prop.floor || '',
      facing: prop.facing || '',
      furnishing: prop.furnishing || '',
      parking: prop.parking || '',
      yearBuilt: prop.yearBuilt || '',
      highlights: Array.isArray(prop.highlights) ? prop.highlights.join('\n') : '',
      amenities: Array.isArray(prop.amenities) ? prop.amenities.join(', ') : '',
      nearbyLandmarks: Array.isArray(prop.nearbyLandmarks) ? prop.nearbyLandmarks.join('\n') : '',
      featured: prop.featured !== false,
      images: prop.images || [],
    });
    setCompressionSummary([]);
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compress in browser -> upload -> Sharp compresses again -> stored in MongoDB Atlas!
  const handlePropertyImagesUpload = async (e) => {
    const rawFiles = Array.from(e.target.files || []);
    if (rawFiles.length === 0) return;

    setUploadingImages(true);
    try {
      const formData = new FormData();
      const rawSizes = [];

      for (const file of rawFiles) {
        rawSizes.push(file.size);
        const compressedClientFile = await compressImageClient(file, {
          maxWidth: 1600,
          maxHeight: 1200,
          quality: 0.82,
        });
        formData.append('images', compressedClientFile);
      }
      formData.append('kind', 'property');
      formData.append('alt', form.name || 'Chaar Deewar Homes Jaipur Residence');

      const res = await apiUpload('/api/admin/images', formData);
      const uploaded = (res.images || []).map((img, i) => ({
        ...img,
        rawBrowserSize: rawSizes[i] || img.originalSize,
      }));

      setForm((prev) => ({
        ...prev,
        images: [
          ...prev.images,
          ...uploaded.map(({ imageId, url, alt }) => ({
            imageId,
            url: resolveMediaUrl(url),
            alt,
          })),
        ],
      }));
      setCompressionSummary((prev) => [...prev, ...uploaded]);
      showToast(
        'success',
        `Compressed & stored ${uploaded.length} image(s) directly in MongoDB Atlas!`
      );
      await loadAdminData();
    } catch (err) {
      showToast('error', err.message || 'Image upload failed. Check MongoDB Atlas connection.');
    } finally {
      setUploadingImages(false);
      e.target.value = '';
    }
  };

  const removeImageFromForm = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSaveProperty = async (e) => {
    e.preventDefault();
    setSavingProperty(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price) || 0,
        images: (form.images || []).map((img) => ({
          ...img,
          url:
            API_BASE_URL && typeof img.url === 'string' && img.url.startsWith(`${API_BASE_URL}/api/`)
              ? img.url.slice(API_BASE_URL.length)
              : img.url,
        })),
        highlights: form.highlights.split('\n').map((s) => s.trim()).filter(Boolean),
        amenities: form.amenities.split(',').map((s) => s.trim()).filter(Boolean),
        nearbyLandmarks: form.nearbyLandmarks.split('\n').map((s) => s.trim()).filter(Boolean),
      };

      if (editingId) {
        await apiJson(`/api/admin/properties/${editingId}`, 'PUT', payload, { auth: true });
        showToast('success', 'Property updated successfully!');
      } else {
        await apiJson('/api/admin/properties', 'POST', payload, { auth: true });
        showToast('success', 'New property published successfully!');
      }

      setFormOpen(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      await Promise.all([refreshProperties(), loadAdminData()]);
    } catch (err) {
      showToast('error', err.message || 'Unable to save property.');
    } finally {
      setSavingProperty(false);
    }
  };

  const handleDeleteProperty = async (prop) => {
    if (!window.confirm(`Delete "${prop.name}" and its stored Atlas images?`)) return;
    try {
      await apiJson(`/api/admin/properties/${prop._id}`, 'DELETE', {}, { auth: true });
      showToast('success', 'Property removed.');
      await Promise.all([refreshProperties(), loadAdminData()]);
    } catch (err) {
      showToast('error', err.message || 'Failed to delete property.');
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    setLogoCompression(null);
    try {
      const originalSize = file.size;
      const clientCompressed = await compressImageClient(file, {
        maxWidth: 1000,
        maxHeight: 500,
        quality: 0.9,
      });
      const fd = new FormData();
      fd.append('logo', clientCompressed);
      const res = await apiUpload('/api/admin/logo', fd);
      setLogoCompression({
        originalSize,
        compressedSize: res.logo?.compressedSize || clientCompressed.size,
      });
      await refreshSettings();
      showToast('success', 'Website logo compressed & updated live across the entire site!');
      await loadAdminData();
    } catch (err) {
      showToast('error', err.message || 'Logo upload failed.');
    } finally {
      setUploadingLogo(false);
      e.target.value = '';
    }
  };

  const handleResetLogo = async () => {
    try {
      await apiJson('/api/admin/settings', 'PUT', { resetLogo: true }, { auth: true });
      await refreshSettings();
      showToast('success', 'Restored default light Chaar Deewar Homes logo.');
    } catch (err) {
      showToast('error', err.message || 'Could not reset logo.');
    }
  };

  const updateContactLine = (idx, field, value) => {
    setBrandForm((prev) => {
      const list = [...prev.contactNumbers];
      list[idx] = { ...list[idx], [field]: value };
      return { ...prev, contactNumbers: list };
    });
  };

  const handleSaveBrandSettings = async (e) => {
    e.preventDefault();
    setSavingBrand(true);
    try {
      await apiJson('/api/admin/settings', 'PUT', brandForm, { auth: true });
      await refreshSettings();
      showToast('success', 'Brand settings & 3 contact lines saved!');
    } catch (err) {
      showToast('error', err.message || 'Unable to save brand settings.');
    } finally {
      setSavingBrand(false);
    }
  };

  const handleInquiryStatus = async (id, status) => {
    try {
      await apiJson(`/api/admin/inquiries/${id}`, 'PATCH', { status }, { auth: true });
      await loadAdminData();
      showToast('success', `Marked inquiry as ${status}.`);
    } catch (err) {
      showToast('error', err.message || 'Failed to update inquiry.');
    }
  };

  const handleDeleteInquiry = async (id) => {
    try {
      await apiJson(`/api/admin/inquiries/${id}`, 'DELETE', {}, { auth: true });
      await loadAdminData();
      showToast('success', 'Inquiry deleted.');
    } catch (err) {
      showToast('error', err.message || 'Failed to delete inquiry.');
    }
  };

  const handleToggleReview = async (rev) => {
    try {
      await apiJson(`/api/admin/reviews/${rev._id}`, 'PATCH', { approved: !rev.approved }, { auth: true });
      await loadAdminData();
      showToast('success', rev.approved ? 'Review hidden.' : 'Review published.');
    } catch (err) {
      showToast('error', err.message || 'Failed to update review.');
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await apiJson(`/api/admin/reviews/${id}`, 'DELETE', {}, { auth: true });
      await loadAdminData();
      showToast('success', 'Review deleted.');
    } catch (err) {
      showToast('error', err.message || 'Failed to delete review.');
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#F7F3ED] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#133227]" />
      </div>
    );
  }

  // ==================== ADMIN LOGIN VIEW ====================
  if (!token || !adminUser) {
    return (
      <div className="min-h-screen bg-[#F7F3ED] paper-texture flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#C0A573]/70 shadow-editorial p-8 sm:p-10">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block mb-5">
              <img
                src={settings.logoUrl || '/images/logo-light-navbar.png'}
                alt="Chaar Deewar Homes"
                className="h-12 w-auto mx-auto object-contain"
              />
            </Link>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C7E4B]">
              Restricted Studio
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#133227]">
              Admin Sign In
            </h1>
            <p className="mt-1 text-xs text-[#53625B]">
              Manage properties, compressed Atlas images, website logo, and your 3 advisor lines.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1B4436] transition-colors"
            >
              {loginBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-3.5 h-3.5 text-[#D9C398]" />}
              {loginBusy ? 'Signing In...' : 'Enter Admin Studio'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E3DBCD] flex items-center justify-between text-xs text-[#53625B]">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-[#133227]">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#9C7E4B]">
              Default: .env
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ADMIN STUDIO DASHBOARD ====================
  return (
    <div className="min-h-screen bg-[#F7F3ED] paper-texture pb-20">
      {/* Admin Top Header */}
      <header className="bg-[#133227] text-[#FBF9F5] border-b border-[#C0A573]/50 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link to="/" className="bg-[#F7F3ED] px-2.5 py-1 border border-[#C0A573]/60 shrink-0">
              <img
                src={settings.logoUrl || '/images/logo-light-navbar.png'}
                alt="Chaar Deewar Homes"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <div className="hidden sm:block min-w-0">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#D9C398]">Admin Studio</p>
              <p className="text-xs text-[#F7F3ED]/80 truncate">{adminUser.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9C398] border border-[#C0A573]/40 hover:bg-[#1B4436] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] bg-[#0B241B] text-[#FBF9F5] border border-[#C0A573]/30 hover:border-[#C0A573] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 shadow-floating border flex items-center gap-2.5 text-sm max-w-md w-[90vw] bg-[#133227] text-[#FBF9F5] border-[#C0A573]">
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#D9C398] shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 space-y-8">
        {/* Atlas Connection Banner */}
        {!dbConnected && (
          <div className="p-5 bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed">
              <p className="font-semibold">Preview Mode — MongoDB Atlas URL not configured yet</p>
              <p className="mt-0.5 text-xs text-amber-900">
                Copy <code className="px-1.5 py-0.5 bg-amber-100 rounded">.env.example</code> to{' '}
                <code className="px-1.5 py-0.5 bg-amber-100 rounded">.env</code>, add your real{' '}
                <code className="px-1.5 py-0.5 bg-amber-100 rounded">MONGODB_URI</code>, restart the
                server, and run <code className="px-1.5 py-0.5 bg-amber-100 rounded">npm run seed</code>{' '}
                to enable persistent properties, compressed Atlas images, and logo uploads.
              </p>
            </div>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Building2, label: 'Properties', value: stats?.properties ?? properties.length },
            { icon: ImageIcon, label: 'Atlas Images', value: stats?.images ?? 0 },
            {
              icon: HardDrive,
              label: 'Space Saved',
              value: formatBytes(stats?.storageSavedBytes ?? 0),
            },
            { icon: Inbox, label: 'New Inquiries', value: stats?.newInquiries ?? 0 },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-[#FFFFFF] border border-[#E3DBCD] p-5 shadow-soft">
              <div className="flex items-center justify-between text-[#9C7E4B]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">{label}</span>
                <Icon className="w-4 h-4" />
              </div>
              <p className="mt-2 font-serif text-3xl font-semibold text-[#133227] tabular-nums">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E3DBCD]">
          {[
            { id: 'properties', label: 'Properties', icon: Building2 },
            { id: 'brand', label: 'Website Logo & 3 Numbers', icon: Settings },
            { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
            { id: 'reviews', label: `Reviews (${reviewsList.length})`, icon: Star },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-[#133227] text-[#133227] bg-[#FFFFFF]'
                  : 'border-transparent text-[#53625B] hover:text-[#133227]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* ==================== TAB 1: PROPERTIES ==================== */}
        {activeTab === 'properties' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-medium text-[#133227]">
                  Manage Listings
                </h2>
                <p className="text-xs text-[#53625B]">
                  Upload photos (automatically compressed to WebP before saving into MongoDB Atlas).
                </p>
              </div>
              <button
                type="button"
                onClick={openNewPropertyForm}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#1B4436] transition-colors"
              >
                <Plus className="w-4 h-4 text-[#D9C398]" />
                Add New Property
              </button>
            </div>

            {/* Add / Edit Form */}
            {formOpen && (
              <form
                onSubmit={handleSaveProperty}
                className="bg-[#FFFFFF] border border-[#C0A573] shadow-editorial p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-[#E3DBCD] pb-4">
                  <h3 className="font-serif text-3xl font-medium text-[#133227]">
                    {editingId ? 'Edit Property' : 'Publish New Property'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="text-xs uppercase tracking-[0.16em] text-[#53625B] hover:text-[#133227]"
                  >
                    Cancel
                  </button>
                </div>

                {/* Primary required fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Property Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Aarav Greens Residency — 3 BHK Resale"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Location (Full Address / Road) *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g., Model Town Road, Malviya Nagar, Jaipur"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Price Label *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.priceLabel}
                      onChange={(e) => setForm({ ...form, priceLabel: e.target.value })}
                      placeholder="₹1.38 Cr or ₹45,000 / mo"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Numeric Price (optional)
                    </label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="13800000"
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Listing Type
                    </label>
                    <select
                      value={form.listingType}
                      onChange={(e) => setForm({ ...form, listingType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    >
                      <option value="Sale">Resale (For Sale)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Jaipur Locality
                    </label>
                    <select
                      value={form.neighborhood}
                      onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    >
                      {JAIPUR_NEIGHBORHOODS.map((a) => (
                        <option key={a.name} value={a.name}>
                          {a.name}
                        </option>
                      ))}
                      <option value="Other Jaipur Area">Other Jaipur Area</option>
                    </select>
                  </div>
                </div>

                {/* Status Badge Selector + Custom Badge Input */}
                <div className="p-4 bg-[#F7F3ED] border border-[#E3DBCD] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#133227]">
                      Status Badge *
                    </label>
                    <StatusBadge status={form.statusBadge || 'Available'} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {STATUS_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setForm({ ...form, statusBadge: preset })}
                        className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] border transition-colors ${
                          form.statusBadge === preset
                            ? 'bg-[#133227] text-[#D9C398] border-[#133227]'
                            : 'bg-[#FFFFFF] text-[#53625B] border-[#E3DBCD] hover:border-[#C0A573]'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    required
                    value={form.statusBadge}
                    onChange={(e) => setForm({ ...form, statusBadge: e.target.value })}
                    placeholder="Or type custom badge text (e.g., Price Revised, Exclusive)"
                    className="w-full sm:max-w-sm px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-xs"
                  />
                </div>

                {/* Descriptions */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Short Summary (for cards)
                    </label>
                    <input
                      type="text"
                      value={form.shortSummary}
                      onChange={(e) => setForm({ ...form, shortSummary: e.target.value })}
                      placeholder="1–2 crisp sentences summarizing the home..."
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                      Full Description *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Share complete details about layout, ventilation, society, ownership status..."
                      className="w-full px-3.5 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Compressed Image Uploader (MongoDB Atlas) */}
                <div className="p-5 bg-[#F7F3ED] border border-dashed border-[#C0A573] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#133227]">
                        Property Images (Auto-Compressed → MongoDB Atlas)
                      </p>
                      <p className="text-[11px] text-[#53625B] mt-0.5">
                        Dual WebP compression (browser + server Sharp) shrinks multi-MB photos down
                        to ~80–180 KB each so your Atlas storage stays ultra-light and pages load fast.
                      </p>
                    </div>
                    <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer hover:bg-[#1B4436] transition-colors shrink-0">
                      {uploadingImages ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4 text-[#D9C398]" />
                      )}
                      {uploadingImages ? 'Compressing...' : 'Upload Images'}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePropertyImagesUpload}
                        disabled={uploadingImages}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {/* Compression Savings Log */}
                  {compressionSummary.length > 0 && (
                    <div className="p-3 bg-[#E7EFEA] border border-[#1B4436]/20 space-y-1 text-xs text-[#133227]">
                      <p className="font-semibold">Latest Atlas Compression Report:</p>
                      {compressionSummary.map((item, i) => {
                        const savedPct =
                          item.rawBrowserSize > 0
                            ? Math.max(0, Math.round((1 - item.compressedSize / item.rawBrowserSize) * 100))
                            : item.savingsPercent;
                        return (
                          <p key={i} className="tabular-nums">
                            • {formatBytes(item.rawBrowserSize)} →{' '}
                            <strong>{formatBytes(item.compressedSize)}</strong> ({savedPct}% smaller,{' '}
                            {item.width}×{item.height} WebP)
                          </p>
                        );
                      })}
                    </div>
                  )}

                  {/* Image Thumbnails */}
                  {form.images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                      {form.images.map((img, idx) => (
                        <div
                          key={`${img.url}-${idx}`}
                          className="relative group aspect-[4/3] overflow-hidden border border-[#E3DBCD] bg-[#FFFFFF]"
                        >
                          <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                          {idx === 0 && (
                            <span className="absolute top-1.5 left-1.5 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] bg-[#133227] text-[#D9C398]">
                              Cover
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => removeImageFromForm(idx)}
                            className="absolute top-1.5 right-1.5 p-1 bg-red-700 text-white opacity-90 hover:opacity-100"
                            title="Remove image"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Optional Property Specs */}
                <details className="border border-[#E3DBCD] p-4 bg-[#FBF9F5]">
                  <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.18em] text-[#133227]">
                    Additional Specifications, Amenities &amp; Landmarks (Optional)
                  </summary>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      ['bhk', 'Configuration', '3 BHK + Study'],
                      ['areaSqft', 'Super Area', '2,040 sq. ft.'],
                      ['bathrooms', 'Bathrooms', '3 Baths'],
                      ['floor', 'Floor', '5th of 9 Floors'],
                      ['facing', 'Facing', 'East Facing'],
                      ['furnishing', 'Furnishing', 'Semi-Furnished'],
                      ['parking', 'Parking', '2 Covered Stilt'],
                      ['yearBuilt', 'Year Built', '2021'],
                    ].map(([key, label, ph]) => (
                      <div key={key}>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                          {label}
                        </label>
                        <input
                          type="text"
                          value={form[key]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                          placeholder={ph}
                          className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                        Highlights (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={form.highlights}
                        onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                        placeholder="Corner sunlit flat&#10;Clear title & NOC ready"
                        className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                        Amenities (comma separated)
                      </label>
                      <textarea
                        rows={3}
                        value={form.amenities}
                        onChange={(e) => setForm({ ...form, amenities: e.target.value })}
                        placeholder="24x7 Security, Lift, Power Backup, Piped Gas"
                        className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                        Nearby Landmarks (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={form.nearbyLandmarks}
                        onChange={(e) => setForm({ ...form, nearbyLandmarks: e.target.value })}
                        placeholder="4 mins to Nursery Circle&#10;8 mins to Mall of Jaipur"
                        className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs"
                      />
                    </div>
                  </div>
                </details>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="px-5 py-3 border border-[#E3DBCD] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#53625B]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingProperty || uploadingImages}
                    className="inline-flex items-center gap-2 px-7 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1B4436] disabled:opacity-60"
                  >
                    {savingProperty && <Loader2 className="w-4 h-4 animate-spin" />}
                    {editingId ? 'Save Changes' : 'Publish Property'}
                  </button>
                </div>
              </form>
            )}

            {/* Existing Properties List */}
            <div className="space-y-4">
              {properties.map((prop) => (
                <div
                  key={prop._id || prop.slug}
                  className="bg-[#FFFFFF] border border-[#E3DBCD] p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between shadow-soft"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={
                        prop.images?.[0]?.url ||
                        'https://images.unsplash.com/photo-1758448755952-42b404bc6f39?auto=format&fit=crop&w=400&q=70'
                      }
                      alt={prop.name}
                      className="h-20 w-28 object-cover border border-[#E3DBCD] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <StatusBadge status={prop.statusBadge} />
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A8780]">
                          {prop.listingType} · {prop.images?.length || 0} photos
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[#133227] truncate">
                        {prop.name}
                      </h3>
                      <p className="text-xs text-[#53625B] truncate">
                        {prop.location} · <strong className="text-[#133227]">{prop.priceLabel}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <Link
                      to={`/properties/${prop.slug || prop._id}`}
                      target="_blank"
                      className="p-2.5 border border-[#E3DBCD] text-[#53625B] hover:text-[#133227] hover:border-[#C0A573]"
                      title="Open property page"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEditPropertyForm(prop)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#E3DBCD] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#133227] hover:border-[#C0A573]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProperty(prop)}
                      className="p-2.5 border border-red-200 text-red-700 hover:bg-red-50"
                      title="Delete property"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: WEBSITE LOGO & 3 CONTACT NUMBERS ==================== */}
        {activeTab === 'brand' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Logo Uploader Card */}
            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E3DBCD] p-6 sm:p-8 shadow-soft space-y-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4B]">
                  Brand Identity
                </p>
                <h2 className="mt-1 font-serif text-3xl font-medium text-[#133227]">
                  Upload Website Logo
                </h2>
                <p className="mt-1 text-xs text-[#53625B] leading-relaxed">
                  Uploaded logos are automatically compressed to crisp WebP and saved directly in
                  MongoDB Atlas. They update immediately across your header, loader, and footer.
                </p>
              </div>

              <div className="p-6 bg-[#F7F3ED] border border-[#C0A573]/50 flex items-center justify-center min-h-[150px]">
                <img
                  src={settings.logoUrl || '/images/logo-light-navbar.png'}
                  alt="Active Website Logo"
                  className="max-h-24 w-auto object-contain"
                />
              </div>

              {logoCompression && (
                <div className="p-3 bg-[#E7EFEA] border border-[#1B4436]/20 text-xs text-[#133227] tabular-nums">
                  Logo compressed: {formatBytes(logoCompression.originalSize)} →{' '}
                  <strong>{formatBytes(logoCompression.compressedSize)}</strong> in MongoDB Atlas.
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <label className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer hover:bg-[#1B4436]">
                  {uploadingLogo ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4 text-[#D9C398]" />
                  )}
                  {uploadingLogo ? 'Compressing Logo...' : 'Upload New Logo'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={uploadingLogo}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleResetLogo}
                  className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#E3DBCD] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#53625B] hover:text-[#133227]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Restore Default
                </button>
              </div>
            </div>

            {/* 3 Call / WhatsApp Numbers & Office Settings */}
            <form
              onSubmit={handleSaveBrandSettings}
              className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3DBCD] p-6 sm:p-8 shadow-soft space-y-6"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4B]">
                  Floating Call &amp; WhatsApp Buttons
                </p>
                <h2 className="mt-1 font-serif text-3xl font-medium text-[#133227]">
                  Manage 3 Advisor Numbers
                </h2>
                <p className="mt-1 text-xs text-[#53625B]">
                  These 3 numbers appear when visitors click either floating button (Call / WhatsApp),
                  in the footer, and on every property page.
                </p>
              </div>

              <div className="space-y-4">
                {[0, 1, 2].map((idx) => {
                  const row = brandForm.contactNumbers[idx] || {
                    label: `Line ${idx + 1}`,
                    role: 'Property Advisor',
                    displayPhone: '',
                    phone: '',
                    whatsapp: '',
                  };
                  return (
                    <div key={idx} className="p-4 bg-[#FBF9F5] border border-[#E3DBCD] space-y-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#133227]">
                        Advisor Number {idx + 1}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={row.label || ''}
                          onChange={(e) => updateContactLine(idx, 'label', e.target.value)}
                          placeholder="Label (e.g., Senior Advisor)"
                          className="px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs"
                        />
                        <input
                          type="text"
                          value={row.role || ''}
                          onChange={(e) => updateContactLine(idx, 'role', e.target.value)}
                          placeholder="Role (e.g., Site Visits)"
                          className="px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs"
                        />
                        <input
                          type="text"
                          value={row.displayPhone || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateContactLine(idx, 'displayPhone', val);
                            updateContactLine(idx, 'phone', val.replace(/[^\d+]/g, ''));
                          }}
                          placeholder="Display Phone (+91 98290 XXXXX)"
                          className="px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs tabular-nums"
                        />
                        <input
                          type="text"
                          value={row.whatsapp || ''}
                          onChange={(e) =>
                            updateContactLine(idx, 'whatsapp', e.target.value.replace(/\D/g, ''))
                          }
                          placeholder="WhatsApp Digits (9198290XXXXX)"
                          className="px-3 py-2 bg-[#FFFFFF] border border-[#E3DBCD] text-xs tabular-nums"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E3DBCD]">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={brandForm.officeAddress}
                    onChange={(e) => setBrandForm({ ...brandForm, officeAddress: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF9F5] border border-[#E3DBCD] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                    Office Hours
                  </label>
                  <input
                    type="text"
                    value={brandForm.officeHours}
                    onChange={(e) => setBrandForm({ ...brandForm, officeHours: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF9F5] border border-[#E3DBCD] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={brandForm.email}
                    onChange={(e) => setBrandForm({ ...brandForm, email: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF9F5] border border-[#E3DBCD] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#53625B] mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={brandForm.tagline}
                    onChange={(e) => setBrandForm({ ...brandForm, tagline: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FBF9F5] border border-[#E3DBCD] text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingBrand}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1B4436] disabled:opacity-60"
              >
                {savingBrand && <Loader2 className="w-4 h-4 animate-spin" />}
                Save Brand &amp; Numbers
              </button>
            </form>
          </div>
        )}

        {/* ==================== TAB 3: INQUIRIES ==================== */}
        {activeTab === 'inquiries' && (
          <div className="bg-[#FFFFFF] border border-[#E3DBCD] shadow-soft overflow-hidden">
            <div className="p-6 border-b border-[#E3DBCD]">
              <h2 className="font-serif text-3xl font-medium text-[#133227]">
                Client Inquiries &amp; Visit Requests
              </h2>
            </div>
            {inquiries.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#53625B]">
                No inquiries received yet. Requests submitted from property pages and the Contact
                page appear here.
              </div>
            ) : (
              <div className="divide-y divide-[#E3DBCD]">
                {inquiries.map((inq) => (
                  <div
                    key={inq._id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-[#133227]">{inq.name}</p>
                        <span className="text-xs text-[#9C7E4B] tabular-nums">{inq.phone}</span>
                        <span className="px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-[#F7F3ED] border border-[#E3DBCD] text-[#53625B]">
                          {inq.inquiryType}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#1B4436]">
                        Property: {inq.propertyName}
                      </p>
                      {inq.message && <p className="text-xs text-[#53625B]">{inq.message}</p>}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={inq.status}
                        onChange={(e) => handleInquiryStatus(inq._id, e.target.value)}
                        className="px-2.5 py-1.5 bg-[#FBF9F5] border border-[#E3DBCD] text-xs"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Closed">Closed</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq._id)}
                        className="p-2 border border-red-200 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {/* ==================== TAB 4: REVIEWS MODERATION ==================== */}
        {activeTab === 'reviews' && (
          <div className="bg-[#FFFFFF] border border-[#E3DBCD] shadow-soft overflow-hidden">
            <div className="p-6 border-b border-[#E3DBCD]">
              <h2 className="font-serif text-3xl font-medium text-[#133227]">
                Client Star Reviews
              </h2>
              <p className="text-xs text-[#53625B] mt-1">
                Reviews submitted on the homepage appear here for moderation.
              </p>
            </div>
            {reviewsList.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#53625B]">
                No database reviews yet. Connect MongoDB Atlas and run seed or wait for client submissions.
              </div>
            ) : (
              <div className="divide-y divide-[#E3DBCD]">
                {reviewsList.map((rev) => (
                  <div
                    key={rev._id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[#133227]">{rev.name}</span>
                        <span className="text-xs text-[#C0A573] font-semibold">
                          {'★'.repeat(rev.rating)}
                          {'☆'.repeat(5 - rev.rating)}
                        </span>
                        <span className="text-xs text-[#53625B]">· {rev.locality}</span>
                        <span className="px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-[#F7F3ED] border border-[#E3DBCD] text-[#53625B]">
                          {rev.transactionType}
                        </span>
                        {!rev.approved && (
                          <span className="px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-amber-100 text-amber-800">
                            Hidden
                          </span>
                        )}
                      </div>
                      {rev.title && <p className="text-sm font-medium text-[#133227]">{rev.title}</p>}
                      <p className="text-xs text-[#53625B] leading-relaxed">{rev.comment}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleReview(rev)}
                        className="px-3 py-1.5 border border-[#E3DBCD] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#133227] hover:border-[#C0A573]"
                      >
                        {rev.approved ? 'Hide' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(rev._id)}
                        className="p-2 border border-red-200 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
