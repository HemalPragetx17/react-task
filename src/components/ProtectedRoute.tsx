import React from 'react'
import { useAppSelector } from '../store'
import { Navigate } from 'react-router-dom'

type Props = {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: Props) {
  const user = useAppSelector((s) => s.auth.user)
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}
