"""Zuordnung Figur → Bewohner (nur Anzeige)."""

from __future__ import annotations

from custom_components.raumzonen.core.zuordnung import Anwesend, Zuordnung


def _mensch(raum: str | None) -> Anwesend:
    return Anwesend("a", False, raum)


def _tier(raum: str | None) -> Anwesend:
    return Anwesend("t", True, raum)


def test_one_figure_one_resident() -> None:
    z = Zuordnung(["wohnen", "Wohnzimmer"])
    assert z.update({1: False}, [_mensch("wohnen")]) == {1: "a"}


def test_room_name_also_counts() -> None:
    z = Zuordnung(["wohnen", "Wohnzimmer"])
    assert z.update({1: False}, [_mensch("wohnzimmer")]) == {1: "a"}


def test_unsure_or_elsewhere_gives_nothing() -> None:
    z = Zuordnung(["wohnen"])
    assert z.update({1: False}, [_mensch(None)]) == {}
    assert z.update({1: False}, [_mensch("bad")]) == {}


def test_kind_must_match() -> None:
    z = Zuordnung(["wohnen"])
    assert z.update({1: False}, [_tier("wohnen")]) == {}
    assert z.update({1: True}, [_mensch("wohnen"), _tier("wohnen")]) == {1: "t"}


def test_two_figures_are_not_assigned_anew() -> None:
    z = Zuordnung(["wohnen"])
    assert z.update({1: False, 2: True}, [_mensch("wohnen"), _tier("wohnen")]) == {}


def test_assignment_stays_with_the_track() -> None:
    z = Zuordnung(["wohnen"])
    z.update({1: False}, [_mensch("wohnen")])
    # Zweite Figur, unsichere Angabe und andere Art ändern nichts.
    assert z.update({1: True, 2: False}, [_mensch(None)]) == {1: "a"}


def test_assignment_ends() -> None:
    z = Zuordnung(["wohnen"])
    z.update({1: False}, [_mensch("wohnen")])
    assert z.update({1: False}, [_mensch("bad")]) == {}
    z.update({1: False}, [_mensch("wohnen")])
    assert z.update({}, [_mensch("wohnen")]) == {}


def test_resident_only_once() -> None:
    z = Zuordnung(["wohnen"])
    z.update({1: False}, [_mensch("wohnen")])
    assert z.update({2: False}, [_mensch("wohnen")]) == {2: "a"}


def test_last_figure_gets_last_resident_by_elimination() -> None:
    z = Zuordnung(["wohnen"])
    assert z.update({1: False}, [_mensch("wohnen"), _tier(None)]) == {1: "a"}
    # Der Hund kommt dazu, der Radar hält ihn für einen Menschen.
    out = z.update({1: False, 2: False}, [_mensch("wohnen"), _tier("wohnen")])
    assert out == {1: "a", 2: "t"}


def test_elimination_needs_exactly_one_left() -> None:
    z = Zuordnung(["wohnen"])
    z.update({1: False}, [_mensch("wohnen")])
    out = z.update({1: False, 2: False, 3: False}, [_mensch("wohnen"), _tier("wohnen")])
    assert out == {1: "a"}
