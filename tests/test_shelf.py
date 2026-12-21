"""Behaviour of the shelf check at its public surface: the run script over a piece and the shelf."""

from pathlib import Path

import pytest

from pub.cli.check import main

SHELF = Path(__file__).resolve().parent.parent
HEAD = (
    "<!DOCTYPE html><html><head>"
    '<link rel="canonical" href="https://taoaieng.io/pub/essays/demo/">'
    '<meta property="og:url" content="https://taoaieng.io/pub/essays/demo/">'
    '<meta property="og:image" content="https://taoaieng.io/pub/essays/demo/og.png">'
    "</head><body>"
)


def write_piece(
    root: Path, body: str = '<a href="../other/">other</a>', preview: bool = True
) -> Path:
    """A minimal piece folder; the caller adds the defect under test."""
    piece = root / "essays" / "demo"
    piece.mkdir(parents=True, exist_ok=True)
    (root / "essays" / "other").mkdir(exist_ok=True)
    (piece / "index.html").write_text(HEAD + body + "</body></html>")
    if preview:
        (piece / "og.png").write_bytes(b"png")
    return piece


def test_the_live_shelf_has_no_defects(capsys) -> None:
    assert main(["--root", str(SHELF)]) == 0
    assert capsys.readouterr().out.rstrip().endswith("0 defects")


@pytest.mark.parametrize(
    ("body", "preview", "expected"),
    [
        ('<a href="../other/">other</a>', False, "og.png missing"),
        ('<a href="../nowhere/">gone</a>', True, "missing link ../nowhere/"),
        ('<script src="https://example.com/x.js"></script>', True, "external script"),
        ('<a href="https://fonts.googleapis.com/css2">x</a>', True, "remote asset"),
    ],
)
def test_each_defect_fails_the_shelf(tmp_path, capsys, body, preview, expected) -> None:
    write_piece(tmp_path, body, preview)
    assert main(["--root", str(tmp_path)]) == 1
    out = capsys.readouterr().out
    assert expected in out
    assert out.rstrip().endswith("1 defects")


def test_a_page_without_its_head_tags_fails(tmp_path, capsys) -> None:
    piece = write_piece(tmp_path)
    (piece / "index.html").write_text("<!DOCTYPE html><html><body>hi</body></html>")
    assert main(["--root", str(tmp_path)]) == 1
    out = capsys.readouterr().out
    assert "canonical link missing" in out
    assert "og:url missing" in out


def test_a_folder_without_a_page_is_not_a_piece(tmp_path, capsys) -> None:
    (tmp_path / "essays" / "empty").mkdir(parents=True)
    assert main(["--root", str(tmp_path)]) == 0
