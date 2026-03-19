import React, { useState, useEffect } from 'react';
import type { Profile, ProfileInput } from '@shared/types';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { SlideOutPanel } from '../../ui/SlideOutPanel';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { Toggle } from '../../ui/Toggle';
import { showToast } from '../../ui/Toast';
import { COUNTRIES, MONTHS, YEARS } from '@shared/constants';

interface ProfileEditorProps {
  open: boolean;
  profile: Profile | null;
  onClose: () => void;
}

const defaultFormData: ProfileInput = {
  billingFirstName: '',
  billingLastName: '',
  billingEmail: '',
  billingPhone: '',
  billingAddress1: '',
  billingAddress2: '',
  billingCity: '',
  billingState: '',
  billingZip: '',
  billingCountry: 'US',
  shippingSameAsBilling: true,
  shippingFirstName: '',
  shippingLastName: '',
  shippingAddress1: '',
  shippingAddress2: '',
  shippingCity: '',
  shippingState: '',
  shippingZip: '',
  shippingCountry: 'US',
  cardNumber: '',
  cardExpMonth: '01',
  cardExpYear: String(new Date().getFullYear() + 1),
  cardCvv: '',
  cardholderName: '',
  onlyCheckoutOnce: false,
  tags: [],
  notes: '',
};

export function ProfileEditor({ open, profile, onClose }: ProfileEditorProps) {
  const { createProfile, updateProfile } = useProfilesStore();
  const [form, setForm] = useState<ProfileInput>(defaultFormData);
  const [saving, setSaving] = useState(false);

  const isNew = !profile;

  useEffect(() => {
    if (profile) {
      setForm({
        billingFirstName: profile.billingFirstName,
        billingLastName: profile.billingLastName,
        billingEmail: profile.billingEmail,
        billingPhone: profile.billingPhone ?? '',
        billingAddress1: profile.billingAddress1,
        billingAddress2: profile.billingAddress2 ?? '',
        billingCity: profile.billingCity,
        billingState: profile.billingState,
        billingZip: profile.billingZip,
        billingCountry: profile.billingCountry,
        shippingSameAsBilling: profile.shippingSameAsBilling,
        shippingFirstName: profile.shippingFirstName ?? '',
        shippingLastName: profile.shippingLastName ?? '',
        shippingAddress1: profile.shippingAddress1 ?? '',
        shippingAddress2: profile.shippingAddress2 ?? '',
        shippingCity: profile.shippingCity ?? '',
        shippingState: profile.shippingState ?? '',
        shippingZip: profile.shippingZip ?? '',
        shippingCountry: profile.shippingCountry ?? 'US',
        cardNumber: profile.cardNumber,
        cardExpMonth: profile.cardExpMonth,
        cardExpYear: profile.cardExpYear,
        cardCvv: profile.cardCvv,
        cardholderName: profile.cardholderName,
        onlyCheckoutOnce: profile.onlyCheckoutOnce,
        tags: profile.tags,
        notes: profile.notes ?? '',
      });
    } else {
      setForm(defaultFormData);
    }
  }, [profile, open]);

  const updateField = <K extends keyof ProfileInput>(key: K, value: ProfileInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (isNew) {
        await createProfile(form);
        showToast('Profile created', 'success');
      } else {
        await updateProfile(profile.id, form);
        showToast('Profile updated', 'success');
      }
      onClose();
    } catch (err) {
      showToast('Failed to save profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SlideOutPanel
      open={open}
      onClose={onClose}
      title={isNew ? 'New Profile' : `${form.billingFirstName} ${form.billingLastName}`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} loading={saving}>Save</Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Billing */}
        <section>
          <h3 className="text-xs-label font-semibold text-surface-400 uppercase tracking-wider mb-3">
            Billing
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Input label="First Name" value={form.billingFirstName} onChange={(e) => updateField('billingFirstName', e.target.value)} />
              <Input label="Last Name" value={form.billingLastName} onChange={(e) => updateField('billingLastName', e.target.value)} />
            </div>
            <Input label="Email" type="email" value={form.billingEmail} onChange={(e) => updateField('billingEmail', e.target.value)} />
            <Input label="Phone" value={form.billingPhone ?? ''} onChange={(e) => updateField('billingPhone', e.target.value)} />
            <Input label="Address Line 1" value={form.billingAddress1} onChange={(e) => updateField('billingAddress1', e.target.value)} />
            <Input label="Address Line 2" value={form.billingAddress2 ?? ''} onChange={(e) => updateField('billingAddress2', e.target.value)} />
            <div className="grid grid-cols-3 gap-3">
              <Input label="City" value={form.billingCity} onChange={(e) => updateField('billingCity', e.target.value)} />
              <Input label="State" value={form.billingState} onChange={(e) => updateField('billingState', e.target.value)} />
              <Input label="ZIP" value={form.billingZip} onChange={(e) => updateField('billingZip', e.target.value)} />
            </div>
            <div>
              <label className="text-xs-label text-surface-400 font-medium mb-1 block">Country</label>
              <select
                value={form.billingCountry}
                onChange={(e) => updateField('billingCountry', e.target.value)}
                className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Shipping */}
        <section>
          <h3 className="text-xs-label font-semibold text-surface-400 uppercase tracking-wider mb-3">
            Shipping
          </h3>
          <Toggle
            checked={form.shippingSameAsBilling ?? true}
            onCheckedChange={(v) => updateField('shippingSameAsBilling', v)}
            label="Same as billing"
          />
          {!form.shippingSameAsBilling && (
            <div className="space-y-3 mt-3">
              <div className="grid grid-cols-2 gap-3">
                <Input label="First Name" value={form.shippingFirstName ?? ''} onChange={(e) => updateField('shippingFirstName', e.target.value)} />
                <Input label="Last Name" value={form.shippingLastName ?? ''} onChange={(e) => updateField('shippingLastName', e.target.value)} />
              </div>
              <Input label="Address Line 1" value={form.shippingAddress1 ?? ''} onChange={(e) => updateField('shippingAddress1', e.target.value)} />
              <Input label="Address Line 2" value={form.shippingAddress2 ?? ''} onChange={(e) => updateField('shippingAddress2', e.target.value)} />
              <div className="grid grid-cols-3 gap-3">
                <Input label="City" value={form.shippingCity ?? ''} onChange={(e) => updateField('shippingCity', e.target.value)} />
                <Input label="State" value={form.shippingState ?? ''} onChange={(e) => updateField('shippingState', e.target.value)} />
                <Input label="ZIP" value={form.shippingZip ?? ''} onChange={(e) => updateField('shippingZip', e.target.value)} />
              </div>
            </div>
          )}
        </section>

        {/* Payment */}
        <section>
          <h3 className="text-xs-label font-semibold text-surface-400 uppercase tracking-wider mb-3">
            Payment
          </h3>
          <div className="space-y-3">
            <Input
              label="Card Number"
              value={form.cardNumber}
              onChange={(e) => updateField('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 19))}
              placeholder="4111 1111 1111 1111"
              className="font-mono"
            />
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Month</label>
                <select
                  value={form.cardExpMonth}
                  onChange={(e) => updateField('cardExpMonth', e.target.value)}
                  className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Year</label>
                <select
                  value={form.cardExpYear}
                  onChange={(e) => updateField('cardExpYear', e.target.value)}
                  className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <Input
                label="CVV"
                type="password"
                value={form.cardCvv}
                onChange={(e) => updateField('cardCvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                maxLength={4}
                className="font-mono"
              />
            </div>
            <Input
              label="Cardholder Name"
              value={form.cardholderName}
              onChange={(e) => updateField('cardholderName', e.target.value)}
            />
          </div>
        </section>

        {/* Options */}
        <section>
          <h3 className="text-xs-label font-semibold text-surface-400 uppercase tracking-wider mb-3">
            Options
          </h3>
          <Toggle
            checked={form.onlyCheckoutOnce ?? false}
            onCheckedChange={(v) => updateField('onlyCheckoutOnce', v)}
            label="Only checkout once"
          />
        </section>
      </div>
    </SlideOutPanel>
  );
}
