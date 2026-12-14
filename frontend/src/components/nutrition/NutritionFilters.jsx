import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { MEAL_TYPES } from '../../utils/constants';

export default function NutritionFilters({ filters, onChange, onReset }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-4">
      <div className="grid md:grid-cols-5 gap-3">
        <Input
          label="Search food"
          placeholder="e.g. chicken"
          value={filters.q}
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
        />
        <Select
          label="Meal type"
          value={filters.mealType}
          onChange={(e) => onChange({ ...filters, mealType: e.target.value })}
          options={[
            { value: '', label: 'All meals' },
            ...MEAL_TYPES,
          ]}
        />
        <Input
          label="From"
          type="date"
          value={filters.from}
          onChange={(e) => onChange({ ...filters, from: e.target.value })}
        />
        <Input
          label="To"
          type="date"
          value={filters.to}
          onChange={(e) => onChange({ ...filters, to: e.target.value })}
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