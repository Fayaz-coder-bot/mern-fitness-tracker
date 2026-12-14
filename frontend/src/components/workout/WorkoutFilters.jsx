import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { WORKOUT_CATEGORIES } from '../../utils/constants';

export default function WorkoutFilters({ filters, onChange, onReset }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-4">
      <div className="grid md:grid-cols-5 gap-3">
        <Input
          label="Search"
          placeholder="Title or exercise..."
          value={filters.q}
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
        />
        <Select
          label="Category"
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
          options={[
            { value: '', label: 'All categories' },
            ...WORKOUT_CATEGORIES,
          ]}
        />
        <Input
          label="Tag"
          placeholder="e.g. chest"
          value={filters.tag}
          onChange={(e) => onChange({ ...filters, tag: e.target.value })}
        />
        <Input
          label="From"
          type="date"
          value={filters.from}
          onChange={(e) => onChange({ ...filters, from: e.target.value })}
        />
        <div className="flex items-end">
          <Button variant="secondary" onClick={onReset} className="w-full">
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}