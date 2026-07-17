export function getScoreTone(score1000) {
  if (score1000 >= 700) return 'success'
  if (score1000 >= 500) return 'warning'
  return 'error'
}
