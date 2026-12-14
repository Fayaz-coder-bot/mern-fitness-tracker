import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { toast } from 'react-toastify';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { workoutApi } from '../../api/workout.api';
import { WORKOUT_CATEGORIES } from '../../utils/constants';
import { toISODate } from '../../utils/formatDate';

const emptyExercise = { name: '', sets: 0, reps: 0, weight: 0, notes: '' };

export default function WorkoutModal({ open, onClose, workout, onSaved }) {
  const isEdit = !!workout;
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      category: 'strength',
      date: toISODate(new Date()),
      tags: '',
      exercises: [{ ...emptyExercise }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'exercises',
  });

  useEffect(() => {
    if (!open) return;
    if (workout) {
      reset({
        title: workout.title,
        category: workout.category,
        date: toISODate(workout.date),
        tags: (workout.tags || []).join(', '),
        exercises:
          workout.exercises?.length > 0
            ? workout.exercises.map((e) => ({
                name: e.name,
                sets: e.sets || 0,
                reps: e.reps || 0,
                weight: e.weight || 0,
                notes: e.notes || '',
              }))
            : [{ ...emptyExercise }],
      });
    } else {
      reset({
        title: '',
        category: 'strength',
        date: toISODate(new Date()),
        tags: '',
        exercises: [{ ...emptyExercise }],
      });
    }
  }, [open, workout, reset]);

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const payload = {
        title: values.title.trim(),
        category: values.category,
        date: values.date ? new Date(values.date).toISOString() : undefined,
        tags: values.tags
          ? values.tags
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
        exercises: values.exercises
          .filter((e) => e.name.trim())
          .map((e) => ({
            name: e.name.trim(),
            sets: Number(e.sets) || 0,
            reps: Number(e.reps) || 0,
            weight: Number(e.weight) || 0,
            notes: e.notes || '',
          })),
      };

      if (isEdit) {
        await workoutApi.update(workout._id, payload);
        toast.success('Workout updated');
      } else {
        await workoutApi.create(payload);
        toast.success('Workout created');
      }
      onSaved?.();
      onClose();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.details?.[0]?.message ||
        'Failed to save workout';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Workout' : 'New Workout'}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Title"
          placeholder="e.g. Push Day"
          error={errors.title}
          {...register('title', { required: 'Title is required' })}
        />

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Category"
            options={WORKOUT_CATEGORIES}
            {...register('category')}
          />
          <Input label="Date" type="date" {...register('date')} />
        </div>

        <Input
          label="Tags (comma-separated)"
          placeholder="chest, upper, strength"
          {...register('tags')}
        />

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Exercises
            </label>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => append({ ...emptyExercise })}
            >
              + Add exercise
            </Button>
          </div>

          <div className="space-y-3">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="p-3 bg-gray-50 dark:bg-gray-700/40 rounded-md border border-gray-200 dark:border-gray-600"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  <Input
                    label="Name"
                    placeholder="Bench Press"
                    error={errors.exercises?.[index]?.name}
                    {...register(`exercises.${index}.name`, {
                      required:
                        index === 0 ? 'At least one exercise required' : false,
                    })}
                  />
                  <Input
                    label="Sets"
                    type="number"
                    min={0}
                    {...register(`exercises.${index}.sets`)}
                  />
                  <Input
                    label="Reps"
                    type="number"
                    min={0}
                    {...register(`exercises.${index}.reps`)}
                  />
                  <Input
                    label="Weight (kg)"
                    type="number"
                    min={0}
                    step="0.5"
                    {...register(`exercises.${index}.weight`)}
                  />
                </div>
                <Input
                  label="Notes (optional)"
                  placeholder="Felt strong, good form..."
                  {...register(`exercises.${index}.notes`)}
                />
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
            {isEdit ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}