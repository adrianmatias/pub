"""A piece on the shelf: one folder, one self-contained page, one preview image.

The shelf's rule, made checkable: a piece opens from disk with the network off and a link preview
points at the published URL. So the page is there, `og.png` sits beside it, the canonical and
preview tags name the piece, every relative link resolves inside the repository, and no script or
font loads from another host.
"""

import re
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True, slots=True)
class _Rules:
    """What a piece must carry and may not: the tags and the patterns the check reads."""

    head_end: str = "</head>"
    marks: tuple[tuple[str, str], ...] = (
        ("canonical link", 'rel="canonical"'),
        ("og:url", 'property="og:url"'),
        ("og:image", 'property="og:image"'),
    )
    blocks: re.Pattern[str] = re.compile(r"<(script|style)\b[^>]*>[\s\S]*?</\1>", re.IGNORECASE)
    links: re.Pattern[str] = re.compile(r'(?:href|src)="([^"]+)"')
    remote: re.Pattern[str] = re.compile(r"fonts\.googleapis|cdn\.|unpkg|jsdelivr")
    external_script: re.Pattern[str] = re.compile(r"<script[^>]*\bsrc=", re.IGNORECASE)
    absolute: tuple[str, ...] = ("http", "mailto:", "#", "data:")


RULES = _Rules()


@dataclass(frozen=True, slots=True)
class Piece:
    """One published piece: the folder it lives in, its page and its preview image."""

    root: Path

    @property
    def page(self) -> Path:
        """The page a stranger opens from the folder."""
        return self.root / "index.html"

    @property
    def preview(self) -> Path:
        """The 1200x630 image a link preview shows."""
        return self.root / "og.png"

    def text(self) -> str:
        """The page's source, or empty when the folder holds none."""
        if not self.page.is_file():
            return ""
        return self.page.read_text(encoding="utf-8", errors="replace")

    def defects(self) -> list[str]:
        """Every way the piece breaks the shelf's rule, in the order a reader meets them."""
        text = self.text()
        if not text:
            return ["index.html missing"]
        found = self.marks(text) + self.remote(text) + self.links(text)
        if not self.preview.is_file():
            found.append("og.png missing")
        return found

    @staticmethod
    def marks(text: str) -> list[str]:
        """The canonical and preview tags the page's head must carry."""
        head = text.partition(RULES.head_end)[0]
        return [f"{name} missing" for name, tag in RULES.marks if tag not in head]

    @staticmethod
    def remote(text: str) -> list[str]:
        """What a piece loads from another host: a script, a font, a CDN."""
        found = ["external script"] if RULES.external_script.search(text) else []
        return found + (["remote asset"] if RULES.remote.search(text) else [])

    def links(self, text: str) -> list[str]:
        """Relative links, read outside the inline scripts, that resolve to no file on disk."""
        markup = RULES.blocks.sub("", text)
        return [
            f"missing link {href}"
            for href in RULES.links.findall(markup)
            if not href.startswith(RULES.absolute) and not self.found(href)
        ]

    def found(self, href: str) -> bool:
        """Whether a relative link names a path that exists beside the piece."""
        target = href.split("#")[0].split("?")[0]
        return not target or (self.root / target).exists()
