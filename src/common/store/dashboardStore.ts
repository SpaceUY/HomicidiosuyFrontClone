import { create } from 'zustand'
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

export const useDashboardStore = create<DashboardState>((set) => ({
  selectedYear: 'all',
  theme: 'dark',
  selectedCaseId: null,
  activeTopicTab: 'area',
  setSelectedYear: (year) => set({ selectedYear: year }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  setSelectedCaseId: (id) => set({ selectedCaseId: id }),
  setActiveTopicTab: (tab) => set({ activeTopicTab: tab }),
}))
