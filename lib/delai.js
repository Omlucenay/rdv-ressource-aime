// Délai minimum entre maintenant et le début d'un rendez-vous (règle valable pour tous les types de RDV)
const DELAI_MIN_HEURES = 48;
const DELAI_MIN_MS = DELAI_MIN_HEURES * 60 * 60 * 1000;

const tropProche = (slotStartMs) => slotStartMs < Date.now() + DELAI_MIN_MS;

module.exports = { DELAI_MIN_HEURES, DELAI_MIN_MS, tropProche };
