"use client";

function parseBirthDate(input) {
  if (!input) return null;

  if (typeof input === "string") {
    const dateOnlyMatch = input.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (dateOnlyMatch) {
      const year = Number(dateOnlyMatch[1]);
      const month = Number(dateOnlyMatch[2]);
      const day = Number(dateOnlyMatch[3]);
      const parsed = new Date(year, month - 1, day);

      if (
        parsed.getFullYear() === year &&
        parsed.getMonth() === month - 1 &&
        parsed.getDate() === day
      ) {
        return parsed;
      }
    }
  }

  const fallback = new Date(input);
  if (Number.isNaN(fallback.getTime())) return null;

  return fallback;
}

function calculateAge(birthDate, today) {
  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassedThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassedThisYear) {
    age -= 1;
  }

  return age;
}

export default function AgeValue({ birthDate }) {
  const parsedBirthDate = parseBirthDate(birthDate);
  if (!parsedBirthDate) return "No especificada";

  const today = new Date();
  const age = calculateAge(parsedBirthDate, today);

  if (age < 0) return "No especificada";
  if (age === 1) return "1 año";

  return `${age} años`;
}
