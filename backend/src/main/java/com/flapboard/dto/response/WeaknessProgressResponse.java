package com.flapboard.dto.response;

import java.util.List;

public class WeaknessProgressResponse {

    private List<WeaknessProgressItem> activeWeaknesses;
    private List<WeaknessProgressItem> improvingWeaknesses;
    private List<WeaknessProgressItem> persistentWeaknesses;
    private Long totalWeaknessesTracked;

    public WeaknessProgressResponse() {
    }

    public WeaknessProgressResponse(List<WeaknessProgressItem> activeWeaknesses,
                                    List<WeaknessProgressItem> improvingWeaknesses,
                                    List<WeaknessProgressItem> persistentWeaknesses,
                                    Long totalWeaknessesTracked) {
        this.activeWeaknesses = activeWeaknesses;
        this.improvingWeaknesses = improvingWeaknesses;
        this.persistentWeaknesses = persistentWeaknesses;
        this.totalWeaknessesTracked = totalWeaknessesTracked;
    }

    public List<WeaknessProgressItem> getActiveWeaknesses() {
        return activeWeaknesses;
    }

    public void setActiveWeaknesses(List<WeaknessProgressItem> activeWeaknesses) {
        this.activeWeaknesses = activeWeaknesses;
    }

    public List<WeaknessProgressItem> getImprovingWeaknesses() {
        return improvingWeaknesses;
    }

    public void setImprovingWeaknesses(List<WeaknessProgressItem> improvingWeaknesses) {
        this.improvingWeaknesses = improvingWeaknesses;
    }

    public List<WeaknessProgressItem> getPersistentWeaknesses() {
        return persistentWeaknesses;
    }

    public void setPersistentWeaknesses(List<WeaknessProgressItem> persistentWeaknesses) {
        this.persistentWeaknesses = persistentWeaknesses;
    }

    public Long getTotalWeaknessesTracked() {
        return totalWeaknessesTracked;
    }

    public void setTotalWeaknessesTracked(Long totalWeaknessesTracked) {
        this.totalWeaknessesTracked = totalWeaknessesTracked;
    }
}
