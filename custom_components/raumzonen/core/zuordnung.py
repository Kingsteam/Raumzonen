"""Welche Figur ist wer? Nur für die Anzeige (Profilbilder im Panel).

Die Angabe „wer ist in welchem Raum“ kommt von außen (ein Sensor je
Bewohner, z. B. aus einer anderen Integration). Hier wird sie nur gelesen.
Auf Zonen, Zählung und Entitäten hat das keinen Einfluss.

Regeln:

* **Neu zugeordnet wird nur, wenn genau eine Figur im Raum ist** und genau
  ein Bewohner passender Art (Mensch oder Tier) sicher in diesem Raum ist.
* Sind alle anderen Figuren schon zugeordnet und bleibt genau eine Figur
  übrig, bekommt sie den einzigen übrigen Bewohner im Raum, auch wenn die
  Art nicht passt (der Radar hält einen Hund oft für einen Menschen).
* Eine Zuordnung **bleibt an der Spur**, auch wenn eine zweite Figur
  dazukommt oder der Sensor die Art kurz anders meldet. So flackern die
  Bilder nicht.
* Sie endet, wenn die Spur endet oder der Bewohner sicher woanders ist.

Reines Python ohne Home Assistant.
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Anwesend:
    """Was gerade über einen Bewohner bekannt ist."""

    key: str
    tier: bool
    # Raum, in dem er sicher ist; ``None`` = unbekannt oder unsicher.
    raum: str | None


class Zuordnung:
    """Merkt sich je Raum, welche Spur zu welchem Bewohner gehört."""

    def __init__(self, raeume: Iterable[str]) -> None:
        """``raeume``: Namen, unter denen dieser Raum gemeldet werden kann."""
        self._namen = {n.casefold() for n in raeume}
        self._je_spur: dict[int, str] = {}

    def update(
        self, figuren: dict[int, bool], bewohner: Iterable[Anwesend]
    ) -> dict[int, str]:
        """``figuren``: Spur → sieht nach Tier aus. Ergibt Spur → Bewohner."""
        alle = {b.key: b for b in bewohner}
        hier = [b for b in alle.values() if self._hier(b.raum)]
        self._je_spur = {
            spur: key
            for spur, key in self._je_spur.items()
            if spur in figuren
            and key in alle
            and (alle[key].raum is None or self._hier(alle[key].raum))
        }
        if len(figuren) == 1:
            ((spur, tier),) = figuren.items()
            passend = [b for b in hier if b.tier == tier]
            if len(passend) == 1:
                self._je_spur[spur] = passend[0].key
        elif self._je_spur:
            # Ausschlussverfahren: Alle anderen sind schon zugeordnet, es
            # bleiben genau eine Figur und genau ein Bewohner übrig. Die Art
            # zählt dann nicht (ein Hund, den der Sensor als Mensch sieht).
            vergeben = set(self._je_spur.values())
            frei_spur = [s for s in figuren if s not in self._je_spur]
            frei_bew = [b for b in hier if b.key not in vergeben]
            if len(frei_spur) == 1 and len(frei_bew) == 1:
                self._je_spur[frei_spur[0]] = frei_bew[0].key
        return dict(self._je_spur)

    def _hier(self, raum: str | None) -> bool:
        return raum is not None and raum.casefold() in self._namen
