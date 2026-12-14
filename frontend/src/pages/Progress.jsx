import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { progressApi } from '../api/progress.api';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import ConfirmDialog from '../components/common/ConfirmDialog';
import ProgressChart from '../components/progress/ProgressChart';
import ProgressList from '../components/progress/ProgressList';
import ProgressModal from '../components/progress/ProgressModal';

export default function Progress() {
  const [entries, setEntries] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      // Chart data: ascending order (oldest first), up to 100 entries
      const chartRes = await progressApi.list({ order: 'asc', limit: 100 });
      setChartData(chartRes.data.data.items);

      // Table/list data: descending, paginated
      const listRes = await progressApi.list({ page, limit: 10 });
      setEntries(listRes.data.data.items);
      setPagination(listRes.data.data.pagination);
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Failed to load progress entries'
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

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
      await progressApi.remove(deleteTarget._id);
      toast.success('Progress entry deleted');
      setDeleteTarget(null);
      if (entries.length === 1 && page > 1) setPage((p) => p - 1);
      else fetchAll();
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Failed to delete progress entry'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Progress"
        subtitle="Track your weight, measurements, and performance"
        actions={<Button onClick={handleAdd}>+ Log Progress</Button>}
      />

      <ProgressChart data={chartData} />

      <ProgressList
        entries={entries}
        loading={loading}
        onEdit={handleEdit}
        onDelete={setDeleteTarget}
        onAdd={handleAdd}
      />

      <Pagination pagination={pagination} onPageChange={setPage} />

      <ProgressModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        entry={editing}
        onSaved={fetchAll}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete progress entry?"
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