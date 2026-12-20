package fr.ransomwatch.services;

import fr.ransomwatch.models.NiveauAlerte;
import java.time.Instant;
import java.util.*;

public final class DetectionRegle {
    private static final long FENETRE_SECONDES = 60;
    public record Decision(NiveauAlerte niveau, String motif, List<String> fichiers) {}
    private final String leurre;
    private final Map<String, Instant> modifications = new LinkedHashMap<>();
    private Instant changementLeurre;
    private NiveauAlerte niveauEmis;

    public DetectionRegle(String leurre) { this.leurre = leurre; }

    public Optional<Decision> observer(String fichier, Instant instant) {
        Instant debutFenetre = instant.minusSeconds(FENETRE_SECONDES);
        modifications.values().removeIf(date -> date.isBefore(debutFenetre));
        if (changementLeurre != null && changementLeurre.isBefore(debutFenetre)) {
            changementLeurre = null;
            niveauEmis = null;
        }

        if (fichier.equals(leurre)) {
            changementLeurre = instant;
        } else {
            modifications.put(fichier, instant);
        }

        if (changementLeurre == null) return Optional.empty();

        NiveauAlerte niveau = modifications.size() >= 5 ? NiveauAlerte.CRITIQUE : NiveauAlerte.ELEVEE;
        if (niveauEmis == niveau || niveauEmis == NiveauAlerte.CRITIQUE) return Optional.empty();
        niveauEmis = niveau;
        String motif = "Le fichier leurre « " + leurre + " » a changé.";
        if (niveau == NiveauAlerte.CRITIQUE) {
            motif += " " + modifications.size() + " autres fichiers distincts ont changé en " + FENETRE_SECONDES + " secondes : "
                + String.join(", ", modifications.keySet()) + ".";
        }
        var fichiers = new ArrayList<String>();
        fichiers.add(leurre);
        if (niveau == NiveauAlerte.CRITIQUE) fichiers.addAll(modifications.keySet());
        return Optional.of(new Decision(niveau, motif, List.copyOf(fichiers)));
    }
}
