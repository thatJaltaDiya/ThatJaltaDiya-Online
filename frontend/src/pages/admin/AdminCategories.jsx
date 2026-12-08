import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Layers, Upload } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import { api } from '../../services/api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { useCategories } from '../../context/CategoriesContext.jsx';

export function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const { showToast } = useToast();
  const { refreshCategories } = useCategories();

  const MAX_CATEGORY_IMAGE_BYTES = 4 * 1024 * 1024;

  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    image: '',
  });

  const loadCategories = async () => {
    try {
      const res = await api.get('/categories');
      if (res.success) {
        setCategories(res.data);
      }
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Failed to load categories.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_CATEGORY_IMAGE_BYTES) {
      showToast({
        type: 'error',
        message: 'Category image must be under 4MB.',
      });
      return;
    }

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await api.post('/admin/categories/upload-image', formData);
      if (res.success && res.data?.url) {
        setForm((prev) => ({ ...prev, image: res.data.url }));
        showToast({ type: 'success', message: 'Category image uploaded!' });
      }
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Failed to upload category image.' });
    } finally {
      setUploadingImage(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleOpenCreate = () => {
    setEditingCategory(null);
    setForm({ name: '', slug: '', description: '', image: '' });
    setModalOpen(true);
  };

  const handleOpenEdit = (c) => {
    setEditingCategory(c);
    setForm({
      name: c.name,
      slug: c.slug,
      description: c.description || '',
      image: c.image || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    setSubmitting(true);
    try {
      if (editingCategory) {
        await api.patch(`/admin/categories/${editingCategory.id}`, form);
        showToast({ type: 'success', message: 'Category updated!' });
      } else {
        await api.post('/admin/categories', form);
        showToast({ type: 'success', message: 'Category created!' });
      }
      setModalOpen(false);
      await loadCategories();
      await refreshCategories();
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Action failed' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      const res = await api.delete(`/admin/categories/${id}`);
      if (res.success) {
        showToast({ type: 'info', message: 'Category deleted.' });
        await loadCategories();
        await refreshCategories();
      }
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Cannot delete category' });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Badge variant="butter" tilt={true} className="mb-2">STORE TAXONOMY</Badge>
          <h1 className="font-editorial text-2xl sm:text-3xl font-extrabold text-primary">
            Categories ({categories.length})
          </h1>
        </div>
        <Button variant="accent" size="sm" onClick={handleOpenCreate} className="w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-1.5" />
          <span>Add Category</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {categories.map(cat => (
          <Card key={cat.id} className="p-4 sm:p-5 bg-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-border overflow-hidden bg-surface flex-shrink-0 flex items-center justify-center">
                {cat.image ? (
                  <img src={cat.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <Layers className="w-6 h-6 text-primary/40" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-editorial text-sm sm:text-base font-bold text-primary truncate">{cat.name}</h3>
                <span className="text-xs text-primary/60 font-semibold">
                  {(() => {
                    const count = cat._count?.products || 0;
                    return `${count} ${count === 1 ? 'Product' : 'Products'}`;
                  })()}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                onClick={() => handleOpenEdit(cat)}
                className="p-2 rounded-lg border border-border/40 hover:bg-surface text-primary"
                title="Edit"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(cat.id)}
                className="p-2 rounded-lg border border-red-200 hover:bg-red-50 text-red-600"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'Create Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Category Name *"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Floral Arrangements"
          />
          <Input
            label="Slug (Optional URL key)"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="floral-arrangements"
          />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short category intro"
          />
          <div className="p-3.5 rounded-xl border-2 border-dashed border-border bg-surface space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                  Category Image (Under 4MB)
                </span>
                <span className="text-[11px] font-medium text-primary/65">
                  Upload a JPG, PNG, or WebP image under 4MB.
                </span>
              </div>
              <label className="px-3 py-1.5 bg-white border border-border rounded-lg text-xs font-bold cursor-pointer hover:bg-butter flex items-center justify-center gap-1.5 w-full sm:w-auto">
                <Upload className="w-3.5 h-3.5" />
                <span>{form.image ? 'Replace Image' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleCategoryImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            {uploadingImage && (
              <p className="text-xs text-accent font-bold animate-pulse">Uploading category image...</p>
            )}

            {form.image && (
              <div className="relative w-20 h-20 rounded-xl border-2 border-border overflow-hidden bg-white">
                <img src={form.image} alt="Category preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, image: '' }))}
                  className="absolute top-0 right-0 bg-red-600 text-white px-1.5 py-0.5 text-[10px] leading-none rounded-bl"
                  aria-label="Remove category image"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
          <div className="pt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" isLoading={submitting} disabled={uploadingImage}>
              Save Category
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
