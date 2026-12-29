/** Age label from a birth date (YYYY-MM-DD or ISO), read as a calendar date. */
export function calculatePetAge(birthDate: string | null | undefined): string {
  if (!birthDate) return "Idade não informada";
  const [y, m, d] = birthDate.slice(0, 10).split("-").map(Number);
  const birth = new Date(y, m - 1, d);
  if (Number.isNaN(birth.getTime())) return "Idade não informada";
  const today = new Date();

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();

  if (today.getDate() < birth.getDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years > 0) {
    return years === 1 ? "1 ano" : `${years} anos`;
  }

  if (months > 0) {
    return months === 1 ? "1 mês" : `${months} meses`;
  }

  return "Menos de 1 mês";
}
