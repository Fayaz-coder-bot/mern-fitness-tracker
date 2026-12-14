import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { workoutApi } from '../api/workout.api';
import useDebounce from '../hooks/useDebounce';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import ConfirmDialog from '../components/common/ConfirmDialog';
import WorkoutFilters from '../components/workout/WorkoutFilters';
import WorkoutList from '../components/workout/WorkoutList';
import WorkoutModal from '../components/workout/WorkoutModal';

const initialFilters = {
  q: '',
  category: '',
  tag: '',
  from: '',
};

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(initialFilters);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedQ = useDebounce(filters.q, 400);
  const debouncedTag = useDebounce(filters.tag, 400);

  const fetchWorkouts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (debouncedQ.trim()) params.q = debouncedQ.trim();
      if (filters.category) params.category = filters.category;
      if (debouncedTag.trim()) params.tag = debouncedTag.trim();
      if (filters.from) params.from = filters.from;

      const res = await workoutApi.list(params);
      setWorkouts(res.data.data.items);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load workouts');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQ, debouncedTag, filters.category, filters.from]);

  useEffect(() => {
    fetchWorkouts();
  }, [fetchWorkouts]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQ, debouncedTag, filters.category, filters.from]);

  const handleAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleEdit = (workout) => {
    setEditing(workout);
    setModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await workoutApi.remove(deleteTarget._id);
      toast.success('Workout deleted');
      setDeleteTarget(null);
      if (workouts.length === 1 && page > 1) setPage((p) => p - 1);
      else fetchWorkouts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete workout');
    } finally {
      setDeleting(false);
    }
  };

  const handleReset = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  return (
    <div>
      <PageHeader
        title="Workouts"
        subtitle="Track and manage your workout routines"
        actions={<Button onClick={handleAdd}>+ Add Workout</Button>}
      />

      <WorkoutFilters
        filters={filters}
        onChange={setFilters}
        onReset={handleReset}
      />

      <WorkoutList
        workouts={workouts}
        loading={loading}
        onEdit={handleEdit}
        onDelete={setDeleteTarget}
        onAdd={handleAdd}
      />

      <Pagination pagination={pagination} onPageChange={setPage} />

      <WorkoutModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        workout={editing}
        onSaved={fetchWorkouts}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete workout?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
        danger
      />
    </div>
  );
}