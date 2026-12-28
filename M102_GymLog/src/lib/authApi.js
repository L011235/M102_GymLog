import { supabase } from './supabase.js'

const MESSAGES = {
  invalid_credentials: '이메일 또는 비밀번호가 올바르지 않습니다.',
  email_not_confirmed: '이메일 인증이 끝나지 않았습니다. 받은 메일을 확인하세요.',
  user_already_exists: '이미 가입된 이메일입니다.',
  weak_password: '비밀번호가 너무 약합니다. 더 길게 만들어 주세요.',
  email_address_invalid: '사용할 수 없는 이메일 주소입니다.',
  signup_disabled: '현재 회원가입을 받지 않습니다.',
  over_email_send_rate_limit: '메일 발송 한도를 넘었습니다. 잠시 후 다시 시도하세요.',
}

function toError(error) {
  return new Error(MESSAGES[error.code] ?? '요청에 실패했습니다. 다시 시도하세요.')
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw toError(error)
}

// 메일 인증이 필요한 프로젝트면 needsConfirm이 true다.
export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: window.location.origin },
  })
  if (error) throw toError(error)
  return { needsConfirm: !data.session }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) throw toError(error)
}
