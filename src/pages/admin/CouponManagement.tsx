import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';

export default function CouponManagement() {
  const { coupons } = useApp();
  const { addCoupon, updateCoupon, deleteCoupon } = useAdmin();

  const [code, setCode] = useState('');
  const [type, setType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState(10);
  const [minOrderAmount, setMinOrderAmount] = useState(2000);
  const [validFrom, setValidFrom] = useState('2026-01-01');
  const [validUntil, setValidUntil] = useState('2027-12-31');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    addCoupon({
      id: `cpn-${Date.now()}`,
      code: code.trim().toUpperCase(),
      type,
      value: Number(value),
      minOrderAmount: Number(minOrderAmount),
      validFrom,
      validUntil,
      usageLimit: 500,
      usedCount: 0,
      isActive: true,
      description:
        description.trim() ||
        `Sample Offer: ${type === 'percentage' ? `${value}% off` : `₹${value} off`}`,
    });
    setCode('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-label mb-1">Promotional Mock Codes</p>
        <h1 className="font-heading text-3xl text-charcoal">Offers &amp; Coupons</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-4 admin-card space-y-4">
          <h2 className="font-heading text-2xl text-charcoal border-b border-soft-cream pb-2">
            Create Sample Coupon
          </h2>

          <div>
            <label className="form-label" htmlFor="cpn-code">Coupon Code *</label>
            <input
              id="cpn-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. DIWALI20"
              className="form-input uppercase"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label" htmlFor="cpn-type">Discount Type</label>
              <select
                id="cpn-type"
                value={type}
                onChange={(e) => setType(e.target.value as 'percentage' | 'fixed')}
                className="form-input bg-white"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (₹)</option>
              </select>
            </div>
            <div>
              <label className="form-label" htmlFor="cpn-val">Discount Value</label>
              <input
                id="cpn-val"
                type="number"
                min={1}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="cpn-min">Minimum Order Amount (₹)</label>
            <input
              id="cpn-min"
              type="number"
              min={0}
              value={minOrderAmount}
              onChange={(e) => setMinOrderAmount(Number(e.target.value))}
              className="form-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label" htmlFor="cpn-from">Valid From</label>
              <input
                id="cpn-from"
                type="date"
                value={validFrom}
                onChange={(e) => setValidFrom(e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label" htmlFor="cpn-until">Valid Until</label>
              <input
                id="cpn-until"
                type="date"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="cpn-desc">Description</label>
            <input
              id="cpn-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Sample promotional description"
              className="form-input"
            />
          </div>

          <button type="submit" className="btn-primary w-full justify-center py-2.5 text-xs">
            <Plus className="w-4 h-4" />
            <span>Create Coupon</span>
          </button>
        </form>

        <div className="lg:col-span-8 admin-card p-0 overflow-x-auto">
          <table className="w-full admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Min Order</th>
                <th>Validity</th>
                <th>Status</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td>
                    <span className="font-mono font-semibold text-royal-red">{c.code}</span>
                    <p className="text-xs text-charcoal/55">{c.description}</p>
                  </td>
                  <td className="font-semibold">
                    {c.type === 'percentage' ? `${c.value}%` : `₹${c.value}`}
                  </td>
                  <td>₹{c.minOrderAmount.toLocaleString('en-IN')}</td>
                  <td className="text-xs">
                    {c.validFrom} to {c.validUntil}
                  </td>
                  <td>
                    <button
                      onClick={() => updateCoupon(c.id, { isActive: !c.isActive })}
                      className={`px-2.5 py-1 text-xs border ${
                        c.isActive
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-soft-cream border-charcoal/20 text-charcoal/60'
                      }`}
                    >
                      {c.isActive ? 'Enabled' : 'Disabled'}
                    </button>
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => deleteCoupon(c.id)}
                      className="p-2 border border-charcoal/15 hover:border-royal-red text-royal-red"
                      aria-label={`Delete ${c.code}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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
