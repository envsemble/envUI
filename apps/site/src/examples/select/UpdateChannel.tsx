import { Select } from '@envsemble/envui';

const channels = [
  { value: 'stable', label: 'Stable', description: 'Tested releases' },
  { value: 'nightly', label: 'Nightly', description: 'The newest changes, every six hours' },
];

export default function UpdateChannel() {
  return (
    <Select
      label="Update channel"
      items={channels}
      defaultValue="stable"
      valueDescription
      style={{ inlineSize: 'min(100%, 22rem)' }}
    />
  );
}
