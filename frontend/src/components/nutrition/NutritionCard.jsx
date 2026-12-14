import { formatDate } from '../../utils/formatDate';
import { formatCalories, round } from '../../utils/formatNumber';
import { sumMacros } from '../../utils/calcMacros';
import Badge from '../common/Badge';
import Button from '../common/Button';

const MEAL_COLORS = {
  breakfast: 'yellow',
  lunch: 'green',
  dinner: 'purple',
  snacks: 'orange',
};

export default function NutritionCard({ entry, onEdit, onDelete }) {
  const macros = sumMacros(entry.foodItems);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Badge color={MEAL_COLORS[entry.mealType] || 'gray'}>
              {entry.mealType}
            </Badge>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatDate(entry.date)}
            </span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 truncate">
            {(entry.foodItems || []).map((f) => f.name).join(', ')}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
            {formatCalories(entry.totalCalories)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3 mt-2 text-xs">
        <div className="bg-red-50 dark:bg-red-900/20 rounded p-2 text-center">
          <p className="text-gray-500 dark:text-gray-400">Protein</p>
          <p className="font-semibold text-red-600 dark:text-red-400">
            {round(macros.protein, 1)}g
          </p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-2 text-center">
          <p className="text-gray-500 dark:text-gray-400">Carbs</p>
          <p className="font-semibold text-blue-600 dark:text-blue-400">
            {round(macros.carbs, 1)}g
          </p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded p-2 text-center">
          <p className="text-gray-500 dark:text-gray-400">Fats</p>
          <p className="font-semibold text-yellow-600 dark:text-yellow-400">
            {round(macros.fats, 1)}g
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-700">
        <Button size="sm" variant="secondary" onClick={() => onEdit(entry)}>
          Edit
        </Button>
        <Button size="sm" variant="danger" onClick={() => onDelete(entry)}>
          Delete
        </Button>
      </div>
    </div>
  );
}