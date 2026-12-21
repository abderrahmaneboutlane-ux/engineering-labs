// Données fictives exclusivement pour le TP - PAS pour la production.
export const users = [
{ id: 1, nom: 'Enseignant', login: 'admin', password: '1234' },
{ id: 2, nom: 'Etudiant EMSI', login: 'emsi', password: '2026' },
];
export function verifierLogin(login, password) {
return users.find(
(u) => u.login === login.trim() && u.password === password
) ?? null;
}