class AppError extends Error {
  constructor({ code = 'APP_UNEXPECTED_ERROR', userMessage = 'Terjadi kesalahan. Silakan coba lagi.', cause } = {}) {
    super(userMessage, { cause })
    this.name = 'AppError'
    this.code = code
    this.userMessage = userMessage
  }
}

export { AppError }
