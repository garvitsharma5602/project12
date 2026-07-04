import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import api from './api'

type Resource = {
  id: number
  title: string
  body?: string
  name?: string
  email?: string
  status?: string
  dueDate?: string
  amount?: number
  progress?: number
}

type AuthPayload = {
  email: string
  password: string
}

export function usePosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/users')
      return data
    },
  })
}

export function useClients() {
  return useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/users')
      return data
    },
  })
}

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useInvoices() {
  return useQuery({
    queryKey: ['invoices'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useReports() {
  return useQuery({
    queryKey: ['reports'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useSettings() {
  return useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/posts')
      return data
    },
  })
}

export function useTeamMembers() {
  return useQuery({
    queryKey: ['team'],
    queryFn: async () => {
      const { data } = await api.get<Resource[]>('/users')
      return data
    },
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: Partial<Resource>) => {
      const { data } = await api.post<Resource>('/posts', payload)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      toast.success('New post created successfully')
    },
    onError: () => {
      toast.error('Failed to create post')
    },
  })
}

export function useLogin() {
  return useMutation({
    mutationFn: async (payload: AuthPayload) => {
      const { data } = await api.post<{ token: string }>('/login', payload)
      return data
    },
    onSuccess: () => {
      toast.success('Signed in successfully')
    },
    onError: () => {
      toast.error('Authentication failed')
    },
  })
}
