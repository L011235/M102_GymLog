import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 환경변수가 빠지면 빈 화면 대신 안내 화면을 보여주기 위한 값
export const isConfigured = Boolean(url && key)

export const supabase = isConfigured ? createClient(url, key) : null
