"""`check` — every piece on the shelf against the shelf's rule; exit 0 when the shelf is clean.

uv run python -m pub.cli.check
"""

import argparse
import sys
from collections.abc import Sequence
from pathlib import Path

from pub.core.piece import Piece

GROUPS = ("essays", "infog")


def pieces(root: Path) -> list[Piece]:
    """Every piece on the shelf: one folder per group that holds an `index.html`."""
    return [
        Piece(page.parent)
        for group in GROUPS
        for page in sorted((root / group).glob("*/index.html"))
    ]


def main(argv: Sequence[str] | None = None) -> int:
    """Print one line per piece and the tally; exit 0 only when no piece has a defect."""
    parser = argparse.ArgumentParser(description="check every piece on the shelf")
    parser.add_argument("--root", type=Path, default=Path(), help="the repository root")
    args = parser.parse_args(argv)
    found = 0
    for piece in pieces(args.root):
        defects = piece.defects()
        found += len(defects)
        print(f"{piece.root.as_posix()}: {'; '.join(defects) or 'ok'}")
    print(f"{found} defects")
    return 0 if found == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
