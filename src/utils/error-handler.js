import { AppError } from '../lib/errors/app-error.js'

function toAppError(error) {
  if (error instanceof AppError) return error

  const status = Number(error?.status ?? error?.statusCode)
  if (error instanceof TypeError) {
    return new AppError({ code: 'NETWORK_ERROR', userMessage: 'Tidak dapat terhubung ke Supabase. Periksa koneksi internet Anda.', cause: error })
  }

  if (status === 401 || status === 403) {
    return new AppError({ code: 'SUPABASE_PERMISSION_ERROR', userMessage: 'Supabase menolak permintaan. Periksa URL project dan public key.', cause: error })
  }

  if (status >= 400 && status < 500) {
    return new AppError({ code: 'SUPABASE_DATABASE_ERROR', userMessage: 'Permintaan ke Supabase tidak dapat diproses. Periksa konfigurasi dan akses project.', cause: error })
  }

  if (status >= 500) {
    return new AppError({ code: 'SUPABASE_SERVICE_ERROR', userMessage: 'Layanan Supabase sedang mengalami gangguan. Coba lagi nanti.', cause: error })
  }

  if (error?.name === 'AbortError') {
    return new AppError({ code: 'NETWORK_TIMEOUT', userMessage: 'Pemeriksaan koneksi Supabase melewati batas waktu.', cause: error })
  }

  return new AppError({ code: 'APP_UNEXPECTED_ERROR', userMessage: 'Pemeriksaan Supabase gagal. Periksa konfigurasi lalu coba lagi.', cause: error })
}

export { toAppError }
