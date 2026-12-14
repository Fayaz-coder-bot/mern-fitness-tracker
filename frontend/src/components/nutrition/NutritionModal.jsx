import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { toast } from 'react-toastify';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { nutritionApi } from '../../api/nutrition.api';
import { MEAL_TYPES } from '../../utils/constants';
import { toISODate } from '../../utils/formatDate';
import { totalCalories as calcTotal } from '../../utils/calcMacros';

const emptyFood = {
  name: '',
  quantity: 1,
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
};

export default function NutritionModal({ open, onClose, entry, onSaved }) {
  const isEdit = !!entry;
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      mealType: 'breakfast',
      date: toISODate(new Date()),
      foodItems: [{ ...emptyFood }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'foodItems',
  });

  const watchedFoods = watch('foodItems');
  const previewTotal = calcTotal(watchedFoods);

  useEffect(() => {
    if (!open) return;
    if (entry) {
      reset({
        mealType: entry.mealType,
        date: toISODate(entry.date),
        foodItems:
          entry.foodItems?.length > 0
            ? entry.foodItems.map((f) => ({
                name: f.name,
                quantity: f.quantity || 1,
                calories: f.calories || 0,
                protein: f.protein || 0,
                carbs: f.carbs || 0,
                fats: f.fats || 0,
              }))
            : [{ ...emptyFood }],
      });
    } else {
      reset({
        mealType: 'breakfast',
        date: toISODate(new Date()),
        foodItems: [{ ...emptyFood }],
      });
    }
  }, [open, entry, reset]);

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const payload = {
        mealType: values.mealType,
        date: values.date ? new Date(values.date).toISOString() : undefined,
        foodItems: values.foodItems
          .filter((f) => f.name.trim())
          .map((f) => ({
            name: f.name.trim(),
            quantity: Number(f.quantity) || 1,
            calories: Number(f.calories) || 0,
            protein: Number(f.protein) || 0,
            carbs: Number(f.carbs) || 0,
            fats: Number(f.fats) || 0,
          })),
      };

      if (payload.foodItems.length === 0) {
        toast.error('Add at least one food item');
        setSubmitting(false);
        return;
      }

      if (isEdit) {
        await nutritionApi.update(entry._id, payload);
        toast.success('Nutrition entry updated');
      } else {
        await nutritionApi.create(payload);
        toast.success('Nutrition logged');
      }
      onSaved?.();
      onClose();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.details?.[0]?.message ||
        'Failed to save entry';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Nutrition' : 'Log Nutrition'}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Meal type"
            options={MEAL_TYPES}
            {...register('mealType')}
          />
          <Input label="Date" type="date" {...register('date')} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Food Items
            </label>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => append({ ...emptyFood })}
            >
              + Add food
            </Button>
          </div>

          <div className="space-y-3">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="p-3 bg-gray-50 dark:bg-gray-700/40 rounded-md border border-gray-200 dark:border-gray-600"
              >
                <Input
                  label="Food name"
                  placeholder="e.g. Chicken breast"
                  error={errors.foodItems?.[index]?.name}
                  {...register(`foodItems.${index}.name`, {
                    required:
                      index === 0 ? 'At least one food item required' : false,
                  })}
                />
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-2">
                  <Input
                    label="Qty"
                    type="number"
                    min={0}
                    step="0.5"
                    {...register(`foodItems.${index}.quantity`)}
                  />
                  <Input
                    label="Calories"
                    type="number"
                    min={0}
                    {...register(`foodItems.${index}.calories`)}
                  />
                  <Input
                    label="Protein (g)"
                    type="number"
                    min={0}
                    step="0.1"
                    {...register(`foodItems.${index}.protein`)}
                  />
                  <Input
                    label="Carbs (g)"
                    type="number"
                    min={0}
                    step="0.1"
                    {...register(`foodItems.${index}.carbs`)}
                  />
                  <Input
                    label="Fats (g)"
                    type="number"
                    min={0}
                    step="0.1"
                    {...register(`foodItems.${index}.fats`)}
                  />
                </div>
                {fields.length > 1 && (
                  <div className="mt-2 text-right">
                    <Button
                      type="button"
                      size="sm"
                      variant="danger"
                      onClick={() => remove(index)}
                    >
                      Remove
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-md flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Total calories
            </span>
            <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
              {Math.round(previewTotal * 10) / 10} kcal
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button type="submit" loading={submitting} disabled={submitting}>
            {isEdit ? 'Update' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}