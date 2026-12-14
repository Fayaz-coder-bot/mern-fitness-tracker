import { useState, useCallback } from 'react';

export default function useModal(initialOpen = false) {
  const [open, setOpen] = useState(initialOpen);
  const [data, setData] = useState(null);

  const openModal = useCallback((payload = null) => {
    setData(payload);
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    setData(null);
  }, []);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  return { open, data, openModal, closeModal, toggle };
}