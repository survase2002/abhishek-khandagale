export const emailIsValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
export const passwordIsValid = (password) => password.length >= 8
