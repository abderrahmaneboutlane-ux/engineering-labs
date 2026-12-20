package fr.ransomwatch.models;

public enum NiveauAlerte {
    ELEVEE("Élevée"), CRITIQUE("Critique");

    private final String libelle;
    NiveauAlerte(String libelle) { this.libelle = libelle; }
    @Override public String toString() { return libelle; }
}
