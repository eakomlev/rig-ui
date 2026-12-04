import type { FormEvent } from 'react';
import { Button, Checkbox, NumberField, Panel, RadioGroup, TextArea, TextField } from '../src';
import type { Message } from './localization';

export type Inspection = {
  operator: string; pressure: number; note: string; followUp: boolean; result: 'Normal' | 'Warning';
};

export function InspectionForm({ t, onSave }: { t: (key: Message) => string; onSave: (report: Inspection) => void }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    onSave({
      operator: String(data.get('operator')).trim(),
      pressure: Number(data.get('pressure')),
      note: String(data.get('note')).trim(),
      followUp: data.has('followUp'),
      result: data.get('result') === 'Warning' ? 'Warning' : 'Normal'
    });
    form.reset();
  }

  return <Panel title={t('Station inspection')}>
    <form className="station-inspection" onSubmit={submit}>
      <TextField name="operator" label={t('Operator')} required pattern={'.*\\S.*'} maxLength={60} />
      <NumberField name="pressure" label={t('Measured pressure')+' ('+t('bar')+')'} required min={0} max={10} step={0.01} hint={t('Range')+' 0–10 '+t('bar')} />
      <RadioGroup name="result" label={t('Inspection result')} defaultValue="Normal"
        options={(['Normal','Warning'] as const).map(value=>({value,label:t(value)}))} />
      <Checkbox name="followUp" label={t('Follow-up required')} />
      <TextArea name="note" label={t('Operator note')} maxLength={240} />
      <Button type="submit">{t('Add to event log')}</Button>
    </form>
  </Panel>;
}
