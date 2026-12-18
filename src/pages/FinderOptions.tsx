// Temporary comparison page for the finder redesign. Delete this file,
// finder-options.css and the /finder-options route once one is chosen.

import { useState } from 'react';
import { continentLabels, continents, purposeLabels, purposes } from '../data/labels.ts';
import './finder-options.css';

interface Choice {
  value: string;
  label: string;
}

const kindChoices: Choice[] = [
  { value: 'all', label: 'plants and mushrooms' },
  { value: 'plant', label: 'plants' },
  { value: 'mushroom', label: 'mushrooms' },
];

const useChoices: Choice[] = [
  { value: 'any', label: 'medicinal or edible' },
  { value: 'medicine', label: 'medicinal' },
  { value: 'food', label: 'edible' },
];

const purposeChoices: Choice[] = [
  { value: 'any', label: 'any need' },
  ...purposes.map((p) => ({ value: p, label: purposeLabels[p] })),
];

const whereChoices: Choice[] = [
  { value: 'anywhere', label: 'anywhere' },
  { value: 'near', label: 'near me' },
  ...continents.map((c) => ({ value: c, label: `in ${continentLabels[c]}` })),
];

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

interface PickerProps {
  label: string;
  choices: Choice[];
  value: string;
  onChange: (value: string) => void;
}

function InlineSelect({ label, choices, value, onChange }: PickerProps) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {choices.map((c) => (
        <option key={c.value} value={c.value}>
          {c.label}
        </option>
      ))}
    </select>
  );
}

function LabelledSelect({ label, choices, value, onChange }: PickerProps) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {choices.map((c) => (
          <option key={c.value} value={c.value}>
            {capitalise(c.label)}
          </option>
        ))}
      </select>
    </label>
  );
}

function ChoiceRow({ label, choices, value, onChange }: PickerProps) {
  return (
    <div className="fo-c-row" role="group" aria-label={label}>
      <span className="fo-c-label">{label}</span>
      <div className="fo-c-choices">
        {choices.map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={c.value === value}
            onClick={() => onChange(c.value)}
          >
            {capitalise(c.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FinderOptions() {
  const [kind, setKind] = useState('all');
  const [use, setUse] = useState('any');
  const [purpose, setPurpose] = useState('sleep');
  const [where, setWhere] = useState('near');

  const pickers = {
    kind: { label: 'Kind', choices: kindChoices, value: kind, onChange: setKind },
    use: { label: 'Used as', choices: useChoices, value: use, onChange: setUse },
    purpose: { label: 'Helps with', choices: purposeChoices, value: purpose, onChange: setPurpose },
    where: { label: 'Grows', choices: whereChoices, value: where, onChange: setWhere },
  };

  return (
    <main className="page fo-page">
      <h1 className="page-title">Three other ways to draw the finder</h1>
      <p className="fo-intro">
        All three work, and they share one set of choices, so you can try each. Nothing here
        filters the collection yet.
      </p>

      <section className="fo-option" aria-labelledby="fo-a-name">
        <h2 id="fo-a-name" className="fo-name">
          A. Label slips
        </h2>
        <p className="fo-note">
          Keeps the sentence. One typeface, one colour, upright throughout. The words you can
          change sit on small paper slips, and that is the only thing marking them.
        </p>
        <p className="fo-a">
          Show me <InlineSelect {...pickers.kind} /> that are <InlineSelect {...pickers.use} /> and
          help with <InlineSelect {...pickers.purpose} />, growing{' '}
          <InlineSelect {...pickers.where} />.
        </p>
      </section>

      <section className="fo-option" aria-labelledby="fo-b-name">
        <h2 id="fo-b-name" className="fo-name">
          B. Four fields
        </h2>
        <p className="fo-note">
          Drops the sentence for a short heading and four ordinary labelled menus on one line. The
          most familiar and the most compact: the photos start higher on the page.
        </p>
        <div className="fo-b">
          <p className="fo-heading">Find a plant or mushroom</p>
          <div className="fo-b-fields">
            <LabelledSelect {...pickers.kind} />
            <LabelledSelect {...pickers.use} />
            <LabelledSelect {...pickers.purpose} />
            <LabelledSelect {...pickers.where} />
          </div>
        </div>
      </section>

      <section className="fo-option" aria-labelledby="fo-c-name">
        <h2 id="fo-c-name" className="fo-name">
          C. Everything on the table
        </h2>
        <p className="fo-note">
          No menus. Every choice is visible and takes one click, and the chosen one is inked in.
          Takes the most room, and shows at a glance what the collection can be sorted by.
        </p>
        <div className="fo-c">
          <p className="fo-heading">Find a plant or mushroom</p>
          <ChoiceRow {...pickers.kind} />
          <ChoiceRow {...pickers.use} />
          <ChoiceRow {...pickers.purpose} />
          <ChoiceRow {...pickers.where} />
        </div>
      </section>
    </main>
  );
}
