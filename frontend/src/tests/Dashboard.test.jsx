import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { dashboardApi } from '../api/dashboard.api';
import api from '../api/axios';

vi.mock('../api/axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
  },
}));

vi.mock('../api/dashboard.api', () => ({
  dashboardApi: {
    get: vi.fn(),
  },
}));

const mockDashboardData = {
  statCards: {
    workoutsThisWeek: 3,
    caloriesToday: 1030,
    currentWeight: 75.5,
    streak: 6,
  },
  recentWorkouts: [],
  recentNutrition: [],
  progressSnapshot: [],
  quote: { text: 'Test motivational quote', date: '2026-01-01' },
};

const renderDashboard = () =>
  render(
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Dashboard />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );

describe('Dashboard page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    localStorage.setItem('token', 'fake-token');
    api.get.mockResolvedValue({
      data: {
        data: {
          user: {
            _id: '1',
            name: 'Test User',
            email: 'test@test.com',
            settings: { units: 'metric' },
          },
        },
      },
    });
    dashboardApi.get.mockResolvedValue({
      data: { data: mockDashboardData },
    });
  });

  it('renders stat cards with fetched data', async () => {
    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText(/workouts this week/i)).toBeInTheDocument();
    });

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('1030')).toBeInTheDocument();
    expect(screen.getByText(/current weight/i)).toBeInTheDocument();
    expect(screen.getByText(/current streak/i)).toBeInTheDocument();
  });

  it('renders greeting with user first name', async () => {
    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText(/hello, test/i)).toBeInTheDocument();
    });
  });

  it('renders quote of the day', async () => {
    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText(/quote of the day/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/test motivational quote/i)).toBeInTheDocument();
  });
});