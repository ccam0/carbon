import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Checkbox } from '../../ui/Checkbox';
import { showToast } from '../../ui/Toast';
import type { GenerateProfilesOptions } from '@shared/types';

interface GenerateModalProps {
  open: boolean;
  onClose: () => void;
}

const EMAIL_DOMAINS = ['gmail.com', 'outlook.com', 'yahoo.com'];

export function GenerateModal({ open, onClose }: GenerateModalProps) {
  const { generateProfiles, groups } = useProfilesStore();
  const [loading, setLoading] = useState(false);

  const [options, setOptions] = useState<GenerateProfilesOptions>({
    count: 10,
    region: 'US',
    emailDomain: 'gmail.com',
    emailPattern: 'first.last',
    generateFields: {
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      address: true,
    },
  });

  const updateOption = <K extends keyof GenerateProfilesOptions>(
    key: K,
    value: GenerateProfilesOptions[K]
  ) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const toggleField = (field: keyof GenerateProfilesOptions['generateFields']) => {
    setOptions((prev) => ({
      ...prev,
      generateFields: {
        ...prev.generateFields,
        [field]: !prev.generateFields[field],
      },
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const profiles = await generateProfiles(options);
      showToast(`Generated ${profiles.length} profiles`, 'success');
      onClose();
    } catch {
      showToast('Failed to generate profiles', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50 animate-fade-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[600px] bg-surface-800 rounded-card border border-surface-600 animate-fade-in">
          <div className="px-6 py-4 border-b border-surface-600">
            <Dialog.Title className="text-md-section font-semibold text-surface-100">
              Generate Random Profiles
            </Dialog.Title>
          </div>

          <div className="px-6 py-4 grid grid-cols-2 gap-6">
            {/* Left — Configuration */}
            <div className="space-y-4">
              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Count</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateOption('count', Math.max(1, options.count - 1))}
                    className="h-8 w-8 rounded-input bg-surface-700 text-surface-300 hover:bg-surface-600 flex items-center justify-center"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={options.count}
                    onChange={(e) => updateOption('count', Math.max(1, Math.min(1000, Number(e.target.value))))}
                    className="h-8 w-20 rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 text-center focus:outline-none focus:ring-2 focus:ring-primary-400"
                  />
                  <button
                    onClick={() => updateOption('count', Math.min(1000, options.count + 1))}
                    className="h-8 w-8 rounded-input bg-surface-700 text-surface-300 hover:bg-surface-600 flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Target Group</label>
                <select
                  value={options.groupId ?? ''}
                  onChange={(e) => updateOption('groupId', e.target.value || undefined)}
                  className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option value="">No Group</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Region</label>
                <select
                  value={options.region}
                  onChange={(e) => updateOption('region', e.target.value as GenerateProfilesOptions['region'])}
                  className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                </select>
              </div>

              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Email Domain</label>
                <input
                  value={options.emailDomain}
                  onChange={(e) => updateOption('emailDomain', e.target.value)}
                  className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
                <div className="flex gap-1 mt-1.5">
                  {EMAIL_DOMAINS.map((d) => (
                    <button
                      key={d}
                      onClick={() => updateOption('emailDomain', d)}
                      className="px-2 py-0.5 rounded-full text-xs-label bg-surface-700 text-surface-400 hover:bg-surface-600 hover:text-surface-200 transition-colors"
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs-label text-surface-400 font-medium mb-1 block">Email Pattern</label>
                <select
                  value={options.emailPattern}
                  onChange={(e) => updateOption('emailPattern', e.target.value as GenerateProfilesOptions['emailPattern'])}
                  className="h-8 w-full rounded-input bg-surface-900 px-3 text-sm-body text-surface-200 border border-surface-600 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option value="first.last">first.last</option>
                  <option value="firstlast">firstlast</option>
                  <option value="flast">flast</option>
                  <option value="firstl">firstl</option>
                  <option value="random">random</option>
                </select>
              </div>
            </div>

            {/* Right — Field Toggles */}
            <div>
              <h4 className="text-xs-label font-semibold text-surface-400 uppercase tracking-wider mb-3">
                Fields to Generate
              </h4>
              <div className="space-y-2.5">
                {(
                  Object.entries(options.generateFields) as Array<
                    [keyof GenerateProfilesOptions['generateFields'], boolean]
                  >
                ).map(([field, enabled]) => (
                  <label key={field} className="flex items-center gap-2.5 cursor-pointer">
                    <Checkbox
                      checked={enabled}
                      onCheckedChange={() => toggleField(field)}
                    />
                    <span className="text-sm-body text-surface-300 capitalize">{field === 'firstName' ? 'First Name' : field === 'lastName' ? 'Last Name' : field}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 py-3 border-t border-surface-600 flex items-center justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button onClick={handleGenerate} loading={loading}>
              Generate {options.count} Profiles
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
