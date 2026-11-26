import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import LuxuryImage from '../../components/ui/LuxuryImage';

export default function ProductList() {
  const { products, categories } = useApp();
  const { deleteProduct, updateProduct } = useAdmin();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    const matchSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.fabric.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === 'all' || p.category === catFilter;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-label mb-1">Catalog Inventory (Mock)</p>
          <h1 className="font-heading text-3xl text-charcoal">
            Products ({products.length})
          </h1>
        </div>
        <Link to="/admin/products/new" className="btn-primary py-2.5 px-5 text-xs">
          <Plus className="w-4 h-4" />
          <span>Add New Saree</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="admin-card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-antique-gold absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name, SKU, or fabric..."
            className="w-full pl-9 pr-3 py-2 border border-charcoal/20 text-sm"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 border border-charcoal/20 text-sm bg-white"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="admin-card p-0 overflow-x-auto">
        <table className="w-full admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Price / MRP</th>
              <th>Stock</th>
              <th>Tags</th>
              <th>Visibility</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-3 min-w-[210px]">
                    <div className="w-11 h-14 bg-soft-cream shrink-0 overflow-hidden">
                      <LuxuryImage
                        src={p.images[0]}
                        alt={p.name}
                        aspectClass="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal">{p.name}</p>
                      <p className="text-xs text-charcoal/55">{p.fabric}</p>
                    </div>
                  </div>
                </td>
                <td className="font-mono text-xs">{p.sku}</td>
                <td>{p.category}</td>
                <td>
                  <span className="font-semibold">₹{p.price.toLocaleString('en-IN')}</span>
                  {p.mrp > p.price && (
                    <span className="block text-xs text-charcoal/45 line-through">
                      ₹{p.mrp.toLocaleString('en-IN')}
                    </span>
                  )}
                </td>
                <td>
                  <span
                    className={`px-2 py-0.5 text-xs font-medium ${
                      p.stock <= 5
                        ? 'bg-red-50 text-royal-red'
                        : 'bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    {p.stock}
                  </span>
                </td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {p.isFeatured && (
                      <span className="px-1.5 py-0.5 bg-soft-cream text-[10px] uppercase">Featured</span>
                    )}
                    {p.isBestSeller && (
                      <span className="px-1.5 py-0.5 bg-antique-gold/25 text-[10px] uppercase">Best Seller</span>
                    )}
                    {p.isNewArrival && (
                      <span className="px-1.5 py-0.5 bg-royal-red/15 text-royal-red text-[10px] uppercase">New</span>
                    )}
                  </div>
                </td>
                <td>
                  <button
                    onClick={() => updateProduct(p.id, { isActive: !p.isActive })}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border ${
                      p.isActive
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-charcoal/20 bg-soft-cream text-charcoal/60'
                    }`}
                  >
                    {p.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{p.isActive ? 'Visible' : 'Hidden'}</span>
                  </button>
                </td>
                <td>
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/admin/products/${p.id}`}
                      className="p-2 border border-charcoal/15 hover:border-antique-gold text-charcoal"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => setConfirmDeleteId(p.id)}
                      className="p-2 border border-charcoal/15 hover:border-royal-red text-royal-red"
                      aria-label={`Delete ${p.name}`}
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

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-charcoal/60 flex items-center justify-center p-4">
          <div className="bg-white border border-antique-gold/30 p-6 max-w-sm w-full shadow-2xl">
            <h2 className="font-heading text-2xl text-charcoal mb-2">Confirm Delete</h2>
            <p className="text-sm text-charcoal/70 mb-6">
              Are you sure you want to remove this saree from the mock catalog?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="btn-secondary py-2 px-4 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProduct(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="btn-primary py-2 px-4 text-xs"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
