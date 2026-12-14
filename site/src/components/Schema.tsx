import { Input } from '@chirag127/oriz-shell/ui/input';
import { NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell/ui/native-select';
import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useMemo, useState } from 'react';
import { buildSchema, SCHEMA_TYPES, type SchemaFields, type SchemaType, schemaScript } from '../lib/schema';
import { Code, CopyButton, Field } from './ui';

interface Def { key: string; label: string; long?: boolean; hint?: string }
const FIELDS: Record<SchemaType, Def[]> = {
  Article: [
    { key: 'headline', label: 'Headline' }, { key: 'description', label: 'Description' }, { key: 'image', label: 'Image URL' },
    { key: 'author', label: 'Author name' }, { key: 'publisher', label: 'Publisher name' }, { key: 'datePublished', label: 'Date published (YYYY-MM-DD)' },
    { key: 'dateModified', label: 'Date modified (YYYY-MM-DD)' }, { key: 'url', label: 'Page URL' },
  ],
  FAQPage: [{ key: 'faq', label: 'Questions', long: true, hint: 'One per line: Question | Answer' }],
  Organization: [
    { key: 'name', label: 'Name' }, { key: 'url', label: 'Website URL' }, { key: 'logo', label: 'Logo URL' },
    { key: 'sameAs', label: 'Profile URLs', long: true, hint: 'One per line.' },
  ],
  Product: [
    { key: 'name', label: 'Name' }, { key: 'description', label: 'Description' }, { key: 'image', label: 'Image URL' }, { key: 'sku', label: 'SKU' },
    { key: 'brand', label: 'Brand' }, { key: 'price', label: 'Price' }, { key: 'currency', label: 'Currency code', hint: 'For example USD or INR.' }, { key: 'url', label: 'Product URL' },
  ],
  LocalBusiness: [
    { key: 'name', label: 'Name' }, { key: 'url', label: 'Website URL' }, { key: 'telephone', label: 'Phone' }, { key: 'image', label: 'Image URL' },
    { key: 'street', label: 'Street address' }, { key: 'city', label: 'City' }, { key: 'region', label: 'State or region' }, { key: 'postalCode', label: 'Postal code' },
    { key: 'country', label: 'Country code' }, { key: 'openingHours', label: 'Opening hours', hint: 'For example Mo-Fr 09:00-17:00' },
  ],
  BreadcrumbList: [{ key: 'crumbs', label: 'Breadcrumbs', long: true, hint: 'One per line, in order: Name | URL' }],
};

export default function Schema() {
  const [type, setType] = useState<SchemaType>('Article');
  const [values, setValues] = useState<SchemaFields>({});
  const out = useMemo(() => schemaScript(buildSchema(type, values)), [type, values]);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Schema type" id="sc-type">
          <NativeSelect id="sc-type" className="w-full" value={type} onChange={(e) => setType(e.target.value as SchemaType)}>
            {SCHEMA_TYPES.map((t) => <NativeSelectOption key={t.value} value={t.value}>{t.label}</NativeSelectOption>)}
          </NativeSelect>
        </Field>
        {FIELDS[type].map((f) => (
          <Field key={f.key} label={f.label} id={`sc-${f.key}`} hint={f.hint}>
            {f.long ? (
              <Textarea id={`sc-${f.key}`} value={values[f.key] ?? ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
            ) : (
              <Input id={`sc-${f.key}`} value={values[f.key] ?? ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
            )}
          </Field>
        ))}
      </div>
      <div className="space-y-3" aria-live="polite">
        <Code text={out} label="Generated JSON-LD" />
        <CopyButton text={out} label="Copy script" />
      </div>
    </div>
  );
}
