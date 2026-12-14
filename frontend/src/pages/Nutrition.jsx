import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { nutritionApi } from '../api/nutrition.api';
import useDebounce from '../hooks/useDebounce';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import ConfirmDialog from '../components/common/ConfirmDialog';
import NutritionFilters from '../components/nutrition/NutritionFilters';
import NutritionList from '../components/nutrition/NutritionList';
import NutritionModal from '../components/nutrition/NutritionModal';

const initialFilters = {
  q: '',
  mealType: '',
  from: '',
  to: '',
};

export default function Nutrition() {
  const [entries, setEntries] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(initialFilters);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedQ = useDebounce(filters.q, 400);

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (debouncedQ.trim()) params.q = debouncedQ.trim();
      if (filters.mealType) params.mealType = filters.mealType;
      if (filters.from) params.from = filters.from;
      if (filters.to) params.to = filters.to;

      const res = await nutritionApi.list(params);
      setEntries(res.data.data.items);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Failed to load nutrition entries'
      );
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQ, filters.mealType, filters.from, filters.to]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQ, filters.mealType, filters.from, filters.to]);

  const handleAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const handleEdit = (entry) => {
    setEditing(entry);
    setModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await nutritionApi.remove(deleteTarget._id);
      toast.success('Nutrition entry deleted');
      setDeleteTarget(null);
      if (entries.length === 1 && page > 1) setPage((p) => p - 1);
      else fetchEntries();
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Failed to delete nutrition entry'
      );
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
        title="Nutrition"
        subtitle="Log and track your daily meals and macros"
        actions={<Button onClick={handleAdd}>+ Log Nutrition</Button>}
      />

      <NutritionFilters
        filters={filters}
        onChange={setFilters}
        onReset={handleReset}
      />

      <NutritionList
        entries={entries}
        loading={loading}
        onEdit={handleEdit}
        onDelete={setDeleteTarget}
        onAdd={handleAdd}
      />

      <Pagination pagination={pagination} onPageChange={setPage} />

      <NutritionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        entry={editing}
        onSaved={fetchEntries}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete nutrition entry?"
        message="Are you sure you want to delete this entry? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
        danger
      />
    </div>
  );
}