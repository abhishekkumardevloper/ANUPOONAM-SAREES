import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Plus, X, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import type { Product, ProductColor } from '../../types';

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, categories } = useApp();
  const { addProduct, updateProduct } = useAdmin();

  const existing = id ? products.find((p) => p.id === id) : undefined;
  const isEditing = Boolean(existing);

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Banarasi Sarees');
  const [fabric, setFabric] = useState('Pure Banarasi Silk');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(5999);
  const [mrp, setMrp] = useState(8499);
  const [stock, setStock] = useState(10);
  const [sareeLength, setSareeLength] = useState('6.3 metres (including 0.8m blouse piece)');
  const [blouseDetails, setBlouseDetails] = useState('Matching unstitched silk blouse piece included.');
  const [occasionText, setOccasionText] = useState('Wedding, Festive');
  const [origin, setOrigin] = useState('Varanasi, Uttar Pradesh');
  const [colors, setColors] = useState<ProductColor[]>([{ name: 'Royal Red', hex: '#991B24' }]);
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#C5A15A');
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (existing) {
      setName(existing.name);
      setSku(existing.sku);
      setCategory(existing.category);
      setFabric(existing.fabric);
      setDescription(existing.description);
      setPrice(existing.price);
      setMrp(existing.mrp);
      setStock(existing.stock);
      setSareeLength(existing.sareeLength);
      setBlouseDetails(existing.blouseDetails);
      setOccasionText(existing.occasion.join(', '));
      setOrigin(existing.origin);
      setColors(existing.colors);
      setImages(existing.images);
      setIsFeatured(existing.isFeatured);
      setIsNewArrival(existing.isNewArrival);
      setIsBestSeller(existing.isBestSeller);
      setIsActive(existing.isActive);
    } else {
      setSku(`ANS-NEW-${Math.floor(100 + Math.random() * 900)}`);
    }
  }, [existing]);

  const computedDiscount = mrp > price && mrp > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;

  // Handle File Input Image Upload with live preview (Data URL for demo persistence)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImages((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput('');
  };

  const handleAddColor = () => {
    if (!newColorName.trim()) return;
    setColors((prev) => [...prev, { name: newColorName.trim(), hex: newColorHex }]);
    setNewColorName('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !sku.trim()) {
      setError('Product Name and SKU are required.');
      return;
    }

    const matchedCat = categories.find((c) => c.name === category);
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const occasions = occasionText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Product = {
      id: existing?.id || `prod-${Date.now()}`,
      name: name.trim(),
      slug,
      sku: sku.trim().toUpperCase(),
      category,
      categorySlug:
        matchedCat?.slug || category.toLowerCase().replace(/\s+/g, '-'),
      fabric: fabric.trim() || 'Pure Silk',
      description:
        description.trim() ||
        `${name.trim()} crafted in fine ${fabric.trim()} with authentic Indian textile artistry.`,
      shortDescription:
        (description.trim() || `${name.trim()} in ${fabric.trim()}.`).slice(0, 110),
      price: Number(price),
      mrp: Number(mrp),
      discount: computedDiscount,
      images:
        images.length > 0
          ? images
          : ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80'],
      colors: colors.length > 0 ? colors : [{ name: 'Royal Red', hex: '#991B24' }],
      occasion: occasions.length > 0 ? occasions : ['Festive'],
      sareeLength,
      blouseDetails,
      careInstructions: existing?.careInstructions || ['Dry clean only', 'Store in muslin cloth'],
      stock: Number(stock),
      rating: existing?.rating || 4.8,
      reviewCount: existing?.reviewCount || 12,
      isFeatured,
      isNewArrival,
      isBestSeller,
      isActive,
      tags: [category.toLowerCase(), fabric.toLowerCase(), ...occasions.map((o) => o.toLowerCase())],
      weight: existing?.weight || '750g',
      origin,
      createdAt: existing?.createdAt || new Date().toISOString(),
    };

    if (isEditing && existing) {
      updateProduct(existing.id, payload);
    } else {
      addProduct(payload);
    }
    navigate('/admin/products');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-royal-red hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="font-heading text-3xl text-charcoal">
            {isEditing ? `Edit Saree: ${existing?.name}` : 'Add New Saree'}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="admin-card space-y-6">
        {error && (
          <p className="p-3 bg-red-50 border border-red-200 text-xs text-royal-red">{error}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label" htmlFor="p-name">Product Name *</label>
            <input
              id="p-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div>
            <label className="form-label" htmlFor="p-sku">SKU *</label>
            <input
              id="p-sku"
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="form-input uppercase"
              required
            />
          </div>
          <div>
            <label className="form-label" htmlFor="p-cat">Category</label>
            <select
              id="p-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-input bg-white"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label" htmlFor="p-fabric">Fabric</label>
            <input
              id="p-fabric"
              type="text"
              value={fabric}
              onChange={(e) => setFabric(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        <div>
          <label className="form-label" htmlFor="p-desc">Description</label>
          <textarea
            id="p-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-input"
            placeholder="Describe weave heritage, zari motifs, drape feel..."
          />
        </div>

        {/* Pricing & Inventory */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="form-label" htmlFor="p-price">Selling Price (₹)</label>
            <input
              id="p-price"
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label" htmlFor="p-mrp">MRP (₹)</label>
            <input
              id="p-mrp"
              type="number"
              min={0}
              value={mrp}
              onChange={(e) => setMrp(Number(e.target.value))}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label">Discount (%)</label>
            <div className="form-input bg-soft-cream/50 text-charcoal/80">
              {computedDiscount}% OFF
            </div>
          </div>
          <div>
            <label className="form-label" htmlFor="p-stock">Stock Quantity</label>
            <input
              id="p-stock"
              type="number"
              min={0}
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              className="form-input"
            />
          </div>
        </div>

        {/* Saree Specifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="form-label" htmlFor="p-occ">Occasions (comma-separated)</label>
            <input
              id="p-occ"
              type="text"
              value={occasionText}
              onChange={(e) => setOccasionText(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label" htmlFor="p-len">Saree Length</label>
            <input
              id="p-len"
              type="text"
              value={sareeLength}
              onChange={(e) => setSareeLength(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label" htmlFor="p-blouse">Blouse Details</label>
            <input
              id="p-blouse"
              type="text"
              value={blouseDetails}
              onChange={(e) => setBlouseDetails(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <label className="form-label" htmlFor="p-origin">Weaving Origin</label>
            <input
              id="p-origin"
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        {/* Colours */}
        <div>
          <label className="form-label">Available Colours</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {colors.map((c, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-3 py-1 border border-charcoal/20 text-xs bg-warm-ivory"
              >
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.hex }} />
                <span>{c.name}</span>
                <button
                  type="button"
                  onClick={() => setColors((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Remove colour"
                >
                  <X className="w-3 h-3 text-royal-red" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={newColorName}
              onChange={(e) => setNewColorName(e.target.value)}
              placeholder="Colour name (e.g. Emerald)"
              className="form-input max-w-xs"
            />
            <input
              type="color"
              value={newColorHex}
              onChange={(e) => setNewColorHex(e.target.value)}
              className="h-11 w-12 border border-charcoal/20 p-1 bg-white cursor-pointer"
              aria-label="Pick colour hex"
            />
            <button
              type="button"
              onClick={handleAddColor}
              className="btn-secondary py-2 px-4 text-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Colour</span>
            </button>
          </div>
        </div>

        {/* Product Images Upload & Preview */}
        <div className="space-y-3">
          <label className="form-label">Product Images (Upload File or Paste URL)</label>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 border border-dashed border-antique-gold bg-warm-ivory cursor-pointer text-xs uppercase tracking-widest hover:bg-soft-cream">
              <Upload className="w-4 h-4 text-royal-red" />
              <span>Upload Image File</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <div className="flex flex-1 min-w-[220px] gap-2">
              <input
                type="url"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste image URL (https://...)"
                className="form-input"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="btn-secondary px-4 py-2 text-xs shrink-0"
              >
                Add URL
              </button>
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-[3/4] border border-soft-cream bg-soft-cream group">
                  <img src={img} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-charcoal/80 text-warm-ivory flex items-center justify-center"
                    aria-label="Remove image"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status Toggles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-soft-cream text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="accent-royal-red"
            />
            <span>Featured</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isNewArrival}
              onChange={(e) => setIsNewArrival(e.target.checked)}
              className="accent-royal-red"
            />
            <span>New Arrival</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={(e) => setIsBestSeller(e.target.checked)}
              className="accent-royal-red"
            />
            <span>Best Seller</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="accent-royal-red"
            />
            <span>Available / Visible</span>
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-soft-cream">
          <Link to="/admin/products" className="btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn-primary">
            <Save className="w-4 h-4 text-antique-gold" />
            <span>{isEditing ? 'Update Saree' : 'Publish Saree'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
