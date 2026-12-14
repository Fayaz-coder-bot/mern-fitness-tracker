import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { progressApi } from '../../api/progress.api';
import { toISODate } from '../../utils/formatDate';

export default function ProgressModal({ open, onClose, entry, onSaved }) {
  const isEdit = !!entry;
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: toISODate(new Date()),
      weight: '',
      chest: '',
      waist: '',
      arms: '',
      thighs: '',
      runTime: '',
      liftingWeight: '',
    },
  });

  useEffect(() => {
    if (!open) return;
    if (entry) {
      reset({
        date: toISODate(entry.date),
        weight: entry.weight ?? '',
        chest: entry.measurements?.chest ?? '',
        waist: entry.measurements?.waist ?? '',
        arms: entry.measurements?.arms ?? '',
        thighs: entry.measurements?.thighs ?? '',
        runTime: entry.performance?.runTime ?? '',
        liftingWeight: entry.performance?.liftingWeight ?? '',
      });
    } else {
      reset({
        date: toISODate(new Date()),
        weight: '',
        chest: '',
        waist: '',
        arms: '',
        thighs: '',
        runTime: '',
        liftingWeight: '',
      });
    }
  }, [open, entry, reset]);

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const num = (v) => (v === '' || v == null ? undefined : Number(v));

      const payload = {
        date: values.date ? new Date(values.date).toISOString() : undefined,
        weight: num(values.weight),
        measurements: {
          chest: num(values.chest),
          waist: num(values.waist),
          arms: num(values.arms),
          thighs: num(values.thighs),
        },
        performance: {
          runTime: num(values.runTime),
          liftingWeight: num(values.liftingWeight),
        },
      };

      // Strip undefined nested values so backend schema defaults kick in
      Object.keys(payload.measurements).forEach((k) => {
        if (payload.measurements[k] === undefined) delete payload.measurements[k];
      });
      Object.keys(payload.performance).forEach((k) => {
        if (payload.performance[k] === undefined) delete payload.performance[k];
      });
      if (Object.keys(payload.measurements).length === 0) delete payload.measurements;
      if (Object.keys(payload.performance).length === 0) delete payload.performance;

      if (
        payload.weight === undefined &&
        !payload.measurements &&
        !payload.performance
      ) {
        toast.error('Enter at least one measurement, weight, or performance');
        setSubmitting(false);
        return;
      }

      if (isEdit) {
        await progressApi.update(entry._id, payload);
        toast.success('Progress updated');
      } else {
        await progressApi.create(payload);
        toast.success('Progress logged');
      }
      onSaved?.();
      onClose();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.details?.[0]?.message ||
        'Failed to save progress';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Progress' : 'Log Progress'}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Date" type="date" {...register('date')} />
          <Input
            label="Weight (kg)"
            type="number"
            min={0}
            step="0.1"
            placeholder="e.g. 75.5"
            {...register('weight')}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Body Measurements (cm)
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Input
              label="Chest"
              type="number"
              min={0}
              step="0.1"
              {...register('chest')}
            />
            <Input
              label="Waist"
              type="number"
              min={0}
              step="0.1"
              {...register('waist')}
            />
            <Input
              label="Arms"
              type="number"
              min={0}
              step="0.1"
              {...register('arms')}
            />
            <Input
              label="Thighs"
              type="number"
              min={0}
              step="0.1"
              {...register('thighs')}
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Performance
          </p>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Run time (min)"
              type="number"
              min={0}
              step="0.1"
              placeholder="e.g. 28"
              {...register('runTime')}
            />
            <Input
              label="Lifting weight (kg)"
              type="number"
              min={0}
              step="0.5"
              placeholder="e.g. 90"
              {...register('liftingWeight')}
            />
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