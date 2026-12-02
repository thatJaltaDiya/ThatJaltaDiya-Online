import React, { useState, useEffect } from 'react';
import { Settings, AlertTriangle, Trash2, Save, CheckCircle2, Store, FileText } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import { api } from '../../services/api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

const POLICY_FIELDS = [
  {
    key: 'returnPolicyText',
    label: 'Return & Refund Policy',
    placeholder: 'Leave blank to use the default Return & Cancellation Policy page, or enter custom policy text here...',
  },
  {
    key: 'shippingPolicyText',
    label: 'Shipping & Delivery Policy',
    placeholder: 'Leave blank to use the default Shipping Policy page, or enter custom shipping terms here...',
  },
  {
    key: 'privacyPolicyText',
    label: 'Privacy Policy',
    placeholder: 'Leave blank to use the default Privacy Policy page, or enter custom privacy terms here...',
  },
  {
    key: 'termsPolicyText',
    label: 'Terms of Service',
    placeholder: 'Leave blank to use the default Terms of Service page, or enter custom terms here...',
  },
];

export function AdminSettings() {
  const [settings, setSettings] = useState({
    shippingFee: 0,
    freeShippingThreshold: 0,
    announcementText: '',
    storeName: 'That Jalta Diya',
    storeTagline: '',
    supportEmail: '',
    supportPhone: '',
    instagramHandle: '',
    storeAddress: '',
    returnPolicyText: '',
    shippingPolicyText: '',
    privacyPolicyText: '',
    termsPolicyText: '',
  });
  const [demoStatus, setDemoStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [cleanupModalOpen, setCleanupModalOpen] = useState(false);
  const [cleaningUp, setCleaningUp] = useState(false);
  const { showToast } = useToast();
  const { refreshSettings } = useSiteSettings();

  const loadData = async () => {
    try {
      const [settingsRes, demoRes] = await Promise.all([
        api.get('/admin/settings'),
        api.get('/admin/demo-status'),
      ]);
      if (settingsRes.success) {
        setSettings((prev) => ({ ...prev, ...settingsRes.data }));
      }
      if (demoRes.success) {
        setDemoStatus(demoRes.data);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveSettingsPayload = async (payload, successMessage = 'Setting saved!') => {
    setSaving(true);
    try {
      const res = await api.patch('/admin/settings', payload);
      if (res.success) {
        await refreshSettings();
        showToast({ type: 'success', message: successMessage });
      }
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSetting = (key, value) => saveSettingsPayload({ key, value }, 'Setting saved!');

  const handleSaveStoreDetails = (e) => {
    e.preventDefault();
    saveSettingsPayload(
      {
        settings: {
          storeName: (settings.storeName || '').trim() || 'That Jalta Diya',
          storeTagline: (settings.storeTagline || '').trim(),
          supportEmail: (settings.supportEmail || '').trim(),
          supportPhone: (settings.supportPhone || '').trim(),
          instagramHandle: (settings.instagramHandle || '').trim(),
          storeAddress: (settings.storeAddress || '').trim(),
        },
      },
      'Store details updated!'
    );
  };

  const handleSavePolicies = (e) => {
    e.preventDefault();
    saveSettingsPayload(
      {
        settings: {
          returnPolicyText: settings.returnPolicyText || '',
          shippingPolicyText: settings.shippingPolicyText || '',
          privacyPolicyText: settings.privacyPolicyText || '',
          termsPolicyText: settings.termsPolicyText || '',
        },
      },
      'Store policies updated!'
    );
  };

  const handleDeleteDemoData = async () => {
    setCleaningUp(true);
    try {
      const res = await api.post('/admin/demo-cleanup');
      if (res.success) {
        showToast({
          type: 'success',
          message: `All demo products (${res.data.deletedProducts}) and categories successfully deleted!`,
        });
        setCleanupModalOpen(false);
        loadData();
      }
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Cleanup failed' });
    } finally {
      setCleaningUp(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <Badge variant="butter" tilt={true} className="mb-2">CONFIGURATION</Badge>
        <h1 className="font-editorial text-2xl sm:text-3xl font-extrabold text-primary">
          Store Settings &amp; Policies
        </h1>
        <p className="text-xs text-primary/60">
          Configure store details, customer policies, delivery rules, announcement marquee, and demo data.
        </p>
      </div>

      {/* Store Details */}
      <Card className="p-4 sm:p-6 bg-white space-y-4">
        <div className="flex items-center gap-2">
          <Store className="w-5 h-5 text-accent" />
          <h3 className="font-editorial text-lg font-bold text-primary">Store Details</h3>
        </div>
        <form onSubmit={handleSaveStoreDetails} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Store Name"
              value={settings.storeName || ''}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              placeholder="That Jalta Diya"
            />
            <Input
              label="Support Email"
              type="email"
              value={settings.supportEmail || ''}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              placeholder="thatjaltadiya@gmail.com"
            />
            <Input
              label="Support Phone / WhatsApp"
              value={settings.supportPhone || ''}
              onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
              placeholder="+91 98765 43210"
            />
            <Input
              label="Instagram Handle"
              value={settings.instagramHandle || ''}
              onChange={(e) => setSettings({ ...settings, instagramHandle: e.target.value })}
              placeholder="@thatjaltadiya"
            />
          </div>
          <Input
            label="Store Tagline"
            value={settings.storeTagline || ''}
            onChange={(e) => setSettings({ ...settings, storeTagline: e.target.value })}
            placeholder="Handcrafted candles, bouquets & gifts for every celebration."
          />
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-1.5">
              Store / Studio Address (Optional)
            </label>
            <textarea
              rows={2}
              value={settings.storeAddress || ''}
              onChange={(e) => setSettings({ ...settings, storeAddress: e.target.value })}
              className="w-full p-3 rounded-xl border border-border/30 text-xs font-medium outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 shadow-sm"
              placeholder="Shown on the Contact page if provided"
            />
          </div>
          <Button type="submit" size="sm" variant="accent" isLoading={saving}>
            <Save className="w-3.5 h-3.5 mr-1.5" />
            <span>Save Store Details</span>
          </Button>
        </form>
      </Card>

      {/* Store Policies */}
      <Card className="p-4 sm:p-6 bg-white space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-accent" />
          <div>
            <h3 className="font-editorial text-lg font-bold text-primary">Store Policies</h3>
            <p className="text-[11px] text-primary/60 font-medium">
              Leave a field blank to keep the built-in default policy page, or enter custom text to override it live.
            </p>
          </div>
        </div>
        <form onSubmit={handleSavePolicies} className="space-y-4">
          {POLICY_FIELDS.map((field) => (
            <div key={field.key}>
              <label
                htmlFor={`policy-${field.key}`}
                className="block text-xs font-bold uppercase tracking-wider text-primary mb-1.5"
              >
                {field.label}
              </label>
              <textarea
                id={`policy-${field.key}`}
                rows={4}
                value={settings[field.key] || ''}
                onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                className="w-full p-3 rounded-xl border border-border/30 text-xs font-medium outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 shadow-sm"
                placeholder={field.placeholder}
              />
            </div>
          ))}
          <Button type="submit" size="sm" variant="accent" isLoading={saving}>
            <Save className="w-3.5 h-3.5 mr-1.5" />
            <span>Save Policies</span>
          </Button>
        </form>
      </Card>

      {/* Shipping & Delivery Configuration */}
      <Card className="p-6 bg-white space-y-4">
        <h3 className="font-editorial text-lg font-bold text-primary">Shipping & Delivery Fees</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Input
              label="Standard Shipping Charge (₹)"
              type="number"
              value={settings.shippingFee !== undefined && settings.shippingFee !== null ? settings.shippingFee / 100 : ''}
              onChange={(e) => setSettings({ ...settings, shippingFee: Number(e.target.value) * 100 })}
            />
            <Button
              size="sm"
              variant="outline"
              className="mt-2 text-xs"
              isLoading={saving}
              onClick={() => handleSaveSetting('shippingFee', settings.shippingFee)}
            >
              Update Fee
            </Button>
          </div>

          <div>
            <Input
              label="Free Shipping Order Threshold (₹)"
              type="number"
              value={settings.freeShippingThreshold !== undefined && settings.freeShippingThreshold !== null ? settings.freeShippingThreshold / 100 : ''}
              onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) * 100 })}
            />
            <Button
              size="sm"
              variant="outline"
              className="mt-2 text-xs"
              isLoading={saving}
              onClick={() => handleSaveSetting('freeShippingThreshold', settings.freeShippingThreshold)}
            >
              Update Threshold
            </Button>
          </div>
        </div>
      </Card>

      {/* Announcement Marquee */}
      <Card className="p-6 bg-white space-y-4">
        <h3 className="font-editorial text-lg font-bold text-primary">Top Announcement Marquee</h3>
        <textarea
          rows={2}
          value={settings.announcementText || ''}
          onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
          className="w-full p-3 rounded-xl border border-border/30 text-xs font-bold outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/10 shadow-sm"
          placeholder="HANDCRAFTED CANDLES, BOUQUETS & GIFTING ITEMS ✨ CUSTOM GIFT HAMPERS"
        />
        <Button
          size="sm"
          variant="primary"
          isLoading={saving}
          onClick={() => handleSaveSetting('announcementText', settings.announcementText)}
        >
          Save Banner Text
        </Button>
      </Card>

      {/* Danger Zone: Delete All Demo Data */}
      <Card className="p-6 bg-red-50 border-2 border-red-300 space-y-4">
        <div className="flex items-center gap-2 text-red-900">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <h3 className="font-editorial text-xl font-bold">Danger Zone: Store Demo Data</h3>
        </div>

        <p className="text-xs text-red-950 font-medium leading-relaxed">
          The store is currently seeded with realistic fake demo candle bouquets and categories.
          Once the business owner is ready with real photos and products, clicking this button safely removes all demo content from the database and storage. Past order snapshots will be preserved.
        </p>

        {demoStatus && (
          <div className="p-3 bg-white/80 rounded-xl border border-red-200 text-xs font-bold text-red-900 flex gap-4">
            <span>Demo Products: {demoStatus.counts.products}</span>
            <span>Demo Categories: {demoStatus.counts.categories}</span>
            <span>Demo Testimonials: {demoStatus.counts.testimonials}</span>
          </div>
        )}

        <div>
          <Button
            variant="danger"
            size="md"
            onClick={() => setCleanupModalOpen(true)}
            disabled={!demoStatus?.hasDemoData}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            <span>Delete All Demo Data</span>
          </Button>
        </div>
      </Card>

      {/* Confirmation Modal */}
      <Modal
        isOpen={cleanupModalOpen}
        onClose={() => setCleanupModalOpen(false)}
        title="Confirm Bulk Demo Data Deletion"
      >
        <div className="space-y-4 text-xs font-medium text-primary">
          <p className="text-red-700 font-bold">
            ⚠️ WARNING: This will permanently remove all {demoStatus?.counts.products} demo products, categories, and their generated images from storage.
          </p>
          <p>
            Any customer orders that reference demo products will safely keep their order item snapshots.
          </p>
          <div className="pt-2 flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={() => setCleanupModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" isLoading={cleaningUp} onClick={handleDeleteDemoData}>
              Yes, Delete All Demo Data
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
