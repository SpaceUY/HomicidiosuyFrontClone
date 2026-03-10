export type { HomicideCase } from '@/common/hooks/useHomicidesQueries'

export interface CommunityTopic {
  id: string
  title: string
  category: 'area' | 'justicia' | 'otros'
  votes: number
  comments: number
  status: 'Activo' | 'Cerrado'
  author: string
  date: string
}

export interface CommunityReaction {
  emoji: string
  label: string
  count: number
}

export interface CommunityReply {
  id: string
  authorName: string
  createdAt: string
  content: string
  isModerator?: boolean
}

export interface CommunityPost extends CommunityTopic {
  content: string
  reactions: CommunityReaction[]
  replies: CommunityReply[]
}

export type YearFilter = 'all' | '2026' | '2025'
export type Theme = 'dark' | 'light'
export type TopicTab = 'area' | 'justicia' | 'otros'
