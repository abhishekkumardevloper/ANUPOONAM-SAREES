import { useState } from 'react';
import { Plus, Edit2, Trash2, Upload, ArrowUp, ArrowDown, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import type { Category } from '../../types';
import LuxuryImage from '../../components/ui/LuxuryImage';

export default function CategoryManagement() {
  const { categories } = useApp();
  const { addCategory, updateCategory, deleteCategory } = useAdmin();

  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);

  const resetForm = () => {
    setEditing(null);
    setName('');
    setSubtitle('');
    setDescription('');
    setImage('');
    setDisplayOrder(categories.length + 1);
  };

  const startEdit = (cat: Category) => {
    setEditing(cat);
    setName(cat.name);
    setSubtitle(cat.subtitle);
    setDescription(cat.description);
    setImage(cat.image);
    setDisplayOrder(cat.displayOrder);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    if (editing) {
      updateCategory(editing.id, {
        name: name.trim(),
        slug,
        subtitle: subtitle.trim(),
        description: description.trim(),
        image: image.trim() || editing.image,
        displayOrder: Number(displayOrder),
      });
    } else {
      addCategory({
        id: `cat-${Date.now()}`,
        name: name.trim(),
        slug,
        subtitle: subtitle.trim() || 'Heritage Edit',
        description: description.trim() || `${name.trim()} collection curated by ANUPOONAM SAREES.`,
        image:
          image.trim() ||
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
        displayOrder: Number(displayOrder),
        isActive: true,
        isFeatured: true,
      });
    }
    resetForm();
  };

  const moveOrder = (cat: Category, delta: number) => {
    updateCategory(cat.id, { displayOrder: Math.max(1, cat.displayOrder + delta) });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-label mb-1">Collections &amp; Taxonomy</p>
        <h1 className="font-heading text-3xl text-charcoal">Category Management</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-4 admin-card space-y-4">
          <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
            {editing ? 'Edit Category' : 'New Category'}
          </h2>

          <div>
            <label className="form-label" htmlFor="c-name">Category Name *</label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div>
            <label className="form-label" htmlFor="c-sub">Subtitle</label>
            <input
              id="c-sub"
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Woven Gold of Varanasi"
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label" htmlFor="c-desc">Description</label>
            <textarea
              id="c-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label" htmlFor="c-order">Display Order</label>
            <input
              id="c-order"
              type="number"
              min={1}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="form-input"
            />
          </div>

          <div className="space-y-2">
            <label className="form-label">Category Image</label>
            <label className="inline-flex items-center gap-2 px-3 py-2 border border-dashed border-antique-gold bg-warm-ivory cursor-pointer text-xs uppercase tracking-wider">
              <Upload className="w-3.5 h-3.5 text-royal-red" />
              <span>Upload Image</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Or paste image URL"
              className="form-input"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button type="submit" className="btn-primary flex-1 py-2.5 text-xs">
              {editing ? <Save className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{editing ? 'Save Changes' : 'Add Category'}</span>
            </button>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="btn-secondary py-2.5 px-4 text-xs"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="lg:col-span-8 admin-card p-0 overflow-x-auto">
          <table className="w-full admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Category</th>
                <th>Slug</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td>
                    <div className="inline-flex items-center gap-1">
                      <span className="font-semibold w-5">{cat.displayOrder}</span>
                      <button
                        type="button"
                        onClick={() => moveOrder(cat, -1)}
                        className="p-1 hover:bg-soft-cream"
                        aria-label="Move up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveOrder(cat, 1)}
                        className="p-1 hover:bg-soft-cream"
                        aria-label="Move down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <div className="w-12 h-14 bg-soft-cream shrink-0 overflow-hidden">
                        <LuxuryImage
                          src={cat.image}
                          alt={cat.name}
                          aspectClass="w-full h-full"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-charcoal">{cat.name}</p>
                        <p className="text-xs text-charcoal/55">{cat.subtitle}</p>
                      </div>
                    </div>
                  </td>
                  <td className="font-mono text-xs">{cat.slug}</td>
                  <td>
                    <button
                      onClick={() => updateCategory(cat.id, { isActive: !cat.isActive })}
                      className={`px-2.5 py-1 text-xs border ${
                        cat.isActive
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-soft-cream border-charcoal/15 text-charcoal/60'
                      }`}
                    >
                      {cat.isActive ? 'Active' : 'Hidden'}
                    </button>
                  </td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => startEdit(cat)}
                        className="p-2 border border-charcoal/15 hover:border-antique-gold"
                        aria-label={`Edit ${cat.name}`}
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteCategory(cat.id)}
                        className="p-2 border border-charcoal/15 hover:border-royal-red text-royal-red"
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
