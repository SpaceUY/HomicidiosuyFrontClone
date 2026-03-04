import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { YearFilter, Theme, TopicTab } from '@/features/dashboard/types'

interface DashboardState {
  selectedYear: YearFilter
  theme: Theme
  selectedCaseId: string | null
  activeTopicTab: TopicTab
  setSelectedYear: (year: YearFilter) => void
  toggleTheme: () => void
  setSelectedCaseId: (id: string | null) => void
  setActiveTopicTab: (tab: TopicTab) => void
}

function getDefaultTheme(): Theme {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'dark'
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      selectedYear: 'all',
      theme: getDefaultTheme(),
      selectedCaseId: null,
      activeTopicTab: 'area',
      setSelectedYear: (year) => set({ selectedYear: year }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setSelectedCaseId: (id) => set({ selectedCaseId: id }),
      setActiveTopicTab: (tab) => set({ activeTopicTab: tab }),
    }),
    {
      name: 'dashboard-preferences',
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
)
