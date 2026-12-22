import { Check, RotateCcw } from 'lucide-react';
import { Button, Modal, Segmented } from '@/ui';
import { ACCENTS, GLOWS, useTheme, type Density, type ThemeMode } from '@/lib/theme';

export function ThemeControls() {
  const t = useTheme();
  return (
    <div className="pb-theme-controls">
      <fieldset className="pb-fieldset">
        <legend>Mode</legend>
        <Segmented<ThemeMode>
          label="Colour mode"
          value={t.mode}
          onChange={(mode) => t.set({ mode })}
          options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' }]}
        />
      </fieldset>
      <fieldset className="pb-fieldset">
        <legend>Accent</legend>
        <div className="pb-swatches" role="radiogroup" aria-label="Accent colour">
          {ACCENTS.map((a) => (
            <label key={a.id} className="pb-swatch-opt">
              <input type="radio" name="pb-accent" value={a.id} checked={t.accent === a.id} onChange={() => t.set({ accent: a.id })} />
              <span className="pb-swatch-opt__dot" style={{ background: a.swatch }}>
                {t.accent === a.id && <Check size={14} color="#fff" aria-hidden />}
              </span>
              <span className="pb-swatch-opt__label">{a.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="pb-fieldset">
        <legend>Glow</legend>
        <div className="pb-swatches" role="radiogroup" aria-label="Glow colour">
          {GLOWS.map((g) => (
            <label key={g.id} className="pb-swatch-opt">
              <input type="radio" name="pb-glow" value={g.id} checked={t.glow === g.id} onChange={() => t.set({ glow: g.id })} />
              <span className="pb-swatch-opt__dot pb-swatch-opt__dot--glow" style={{ ['--g' as string]: g.swatch }}>
                {t.glow === g.id && <Check size={14} color="#fff" aria-hidden />}
              </span>
              <span className="pb-swatch-opt__label">{g.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="pb-fieldset">
        <legend>Density</legend>
        <Segmented<Density>
          label="Density"
          value={t.density}
          onChange={(density) => t.set({ density })}
          options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }]}
        />
      </fieldset>
      <Button variant="ghost" icon={<RotateCcw size={14} />} onClick={t.reset}>Reset to defaults</Button>
    </div>
  );
}

export function ThemePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Appearance" description="Saved on this device." variant="drawer">
      <ThemeControls />
    </Modal>
  );
}
