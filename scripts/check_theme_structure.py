#!/usr/bin/env python3
"""Validate a Hugo theme starter's structure and common consistency rules.

This is a static checker, not a replacement for `hugo` or browser tests.
The default `standard` profile intentionally requires a complete basic skeleton;
use `--profile custom` for themes with intentionally different layout strategies.
Python 3.11+ is recommended. Python <3.11 can parse TOML if `tomli` is installed.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

try:
    import tomllib  # Python 3.11+
except ModuleNotFoundError:
    try:
        import tomli as tomllib  # type: ignore[no-redef]
    except ModuleNotFoundError:
        tomllib = None  # type: ignore[assignment]

SEMVER_RE = re.compile(r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$")
NEW_TEMPLATE = (0, 146, 0)
CURRENT_LANGUAGE_API = (0, 158, 0)

HARDCODE_PATTERNS = [
    re.compile(r">\s*(Search|Read more|Posted on|Tags|Categories|Home|About|Next|Previous)\s*<"),
    re.compile(r">\s*(搜索|阅读更多|标签|分类|首页|关于|下一页|上一页)\s*<"),
]
DEPRECATED_TEMPLATE_PATTERNS = [
    (re.compile(r"\.Language\.(?:Lang|LanguageCode|LanguageName|LanguageDirection)\b"),
     "deprecated language template method; check Hugo v0.158+ replacements"),
    (re.compile(r"\.Site\.(?:LanguageCode)\b"),
     "deprecated Site.LanguageCode; use the current language API for the supported version"),
]


class Report:
    def __init__(self) -> None:
        self.errors: list[str] = []
        self.warnings: list[str] = []
        self.info: list[str] = []

    def error(self, message: str) -> None:
        self.errors.append(message)

    def warn(self, message: str) -> None:
        self.warnings.append(message)

    def note(self, message: str) -> None:
        self.info.append(message)

    @property
    def ok(self) -> bool:
        return not self.errors


def parse_semver(value: Any) -> tuple[int, int, int] | None:
    match = SEMVER_RE.fullmatch(str(value))
    if not match:
        return None
    return tuple(int(part) for part in match.groups())


def load_toml(path: Path, report: Report, label: str) -> dict[str, Any] | None:
    if tomllib is None:
        report.warn(f"cannot parse {label}: Python 3.11+ or the 'tomli' package is required")
        return None
    try:
        return tomllib.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001 - report parser details to the user
        report.error(f"{label} is not valid TOML: {exc}")
        return None


def detect_template_system(root: Path, report: Report) -> str:
    layouts = root / "layouts"
    if not layouts.is_dir():
        report.error("missing layouts/ directory")
        return "unknown"

    old_markers = [
        (layouts / "_default").is_dir(),
        (layouts / "partials").is_dir(),
        (layouts / "shortcodes").is_dir(),
        (layouts / "index.html").is_file(),
    ]
    new_markers = [
        (layouts / "_partials").is_dir(),
        (layouts / "_shortcodes").is_dir(),
        (layouts / "home.html").is_file(),
        (layouts / "baseof.html").is_file(),
    ]
    old_count, new_count = sum(old_markers), sum(new_markers)
    if old_count and new_count:
        report.error("mixed old/new Hugo template-system markers found; choose one system for the declared minimum version")
        return "mixed"
    if new_count:
        report.note("template system detected: NEW (Hugo >= 0.146.0)")
        return "new"
    if old_count:
        report.note("template system detected: OLD (Hugo < 0.146.0)")
        return "old"
    if (layouts / "all.html").is_file():
        report.note("template system likely NEW (layouts/all.html catch-all detected); verify with a real Hugo build")
        return "new-custom"
    report.warn("could not confidently determine template system from layout markers")
    return "unknown"


def check_core_templates(root: Path, system: str, report: Report, profile: str) -> None:
    if profile == "custom":
        report.note("custom profile: standard starter file requirements are relaxed")
        return
    layouts = root / "layouts"
    if system in {"new", "new-custom"}:
        # `all.html` is a valid generic fallback for themes that intentionally use it.
        required_alternatives = {
            "base layout": [[layouts / "baseof.html"]],
            "home page template": [[layouts / "home.html"], [layouts / "all.html"]],
            "single page template": [[layouts / "page.html"], [layouts / "all.html"]],
            "list page template": [[layouts / "list.html"], [layouts / "all.html"]],
        }
    elif system == "old":
        required_alternatives = {
            "base layout": [[layouts / "_default" / "baseof.html"]],
            "home page template": [[layouts / "index.html"]],
            "single page template": [[layouts / "_default" / "single.html"]],
            "list page template": [[layouts / "_default" / "list.html"]],
        }
    else:
        report.error("standard profile cannot verify required core templates because the template system is unknown or mixed")
        return

    for description, groups in required_alternatives.items():
        if not any(all(candidate.is_file() for candidate in group) for group in groups):
            paths = " OR ".join(" + ".join(str(p.relative_to(root)) for p in group) for group in groups)
            report.error(f"missing {description}; expected {paths}")

    partial_dir = layouts / ("_partials" if system.startswith("new") else "partials")
    for filename in ("head.html", "header.html", "footer.html"):
        if not (partial_dir / filename).is_file():
            report.warn(f"standard starter partial is missing: {(partial_dir / filename).relative_to(root)}")


def check_theme_metadata(root: Path, report: Report, profile: str) -> None:
    path = root / "theme.toml"
    if not path.is_file():
        (report.error if profile == "standard" else report.warn)(
            "missing theme.toml (required by this skill's standard release profile; private/module themes may choose otherwise)"
        )
        return
    data = load_toml(path, report, "theme.toml")
    if data is None:
        return
    for field in ("name", "license", "description", "homepage", "tags", "features"):
        if not data.get(field):
            report.warn(f"theme.toml missing or empty recommended field: {field}")
    if not (data.get("author") or data.get("authors")):
        report.warn("theme.toml has neither [author] nor [[authors]]")
    for field in ("homepage", "licenselink"):
        if "REPLACE-ME" in str(data.get(field, "")):
            report.warn(f"theme.toml {field} still contains the REPLACE-ME placeholder")
    version = data.get("min_version")
    if version and parse_semver(version) is None:
        report.error(f"theme.toml min_version must be X.Y.Z (got {version!r})")


def find_config(root: Path, basename: str = "hugo") -> Path | None:
    for ext in ("toml", "yaml", "yml", "json"):
        path = root / f"{basename}.{ext}"
        if path.is_file():
            return path
    return None


def check_hugo_config(root: Path, system: str, report: Report, profile: str) -> tuple[int, int, int] | None:
    path = find_config(root)
    if path is None:
        (report.error if profile == "standard" else report.warn)("missing hugo.toml at theme root")
        return None
    if path.suffix != ".toml":
        report.warn(f"found {path.name}, but this checker fully parses TOML only; validate {path.suffix} config and version fields manually")
        return None

    data = load_toml(path, report, "hugo.toml")
    if data is None:
        return None
    hv = ((data.get("module") or {}).get("hugoVersion") or {})
    min_value = hv.get("min")
    max_value = hv.get("max")
    minimum = parse_semver(min_value) if min_value else None
    if min_value and minimum is None:
        report.error(f"module.hugoVersion.min must be X.Y.Z (got {min_value!r})")
    if max_value:
        maximum = parse_semver(max_value)
        if maximum is None:
            report.error(f"module.hugoVersion.max must be X.Y.Z or empty (got {max_value!r})")
        elif minimum and maximum < minimum:
            report.error(f"module.hugoVersion.max {max_value} is lower than min {min_value}")

    if system in {"new", "new-custom"} and minimum and minimum < NEW_TEMPLATE:
        report.error(f"new template system is incompatible with declared min Hugo {min_value}; requires at least 0.146.0")
    if system == "old" and minimum and minimum >= NEW_TEMPLATE:
        report.error(f"old template system is incompatible with declared min Hugo {min_value}; use the new template system or lower the bound")
    if system in {"new", "new-custom"} and minimum and minimum < CURRENT_LANGUAGE_API:
        report.warn("minimum Hugo version is below 0.158.0; audit language template/config APIs separately and test the whole declared range")
    return minimum


def check_partial_refs(root: Path, report: Report) -> None:
    layouts = root / "layouts"
    refs: set[str] = set()
    for file in layouts.rglob("*.html"):
        try:
            content = file.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        for match in re.finditer(r'partial(?:Cached)?\s+"([^\"]+)"', content):
            refs.add(match.group(1))
    embedded = {"opengraph.html", "twitter_cards.html", "schema.html", "google_analytics.html", "disqus.html", "pagination.html"}
    directories = [layouts / "_partials", layouts / "partials"]
    for ref in sorted(refs - embedded):
        if not any((directory / ref).is_file() for directory in directories):
            report.error(f"template references missing partial {ref!r}; searched layouts/_partials/ and layouts/partials/")


def check_asset_refs(root: Path, report: Report) -> None:
    layouts = root / "layouts"
    for file in layouts.rglob("*.html"):
        try:
            content = file.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        for match in re.finditer(r'resources\.Get\s+"([^\"]+)"', content):
            rel = match.group(1)
            if not (root / "assets" / rel).is_file():
                report.error(f"{file.relative_to(root)} references missing assets/{rel}")


def check_i18n(root: Path, report: Report) -> None:
    directory = root / "i18n"
    if not directory.is_dir():
        report.warn("no i18n/ directory; UI strings may not be translatable")
        return
    files = sorted([*directory.glob("*.toml")])
    if not files:
        report.warn("i18n/ exists but contains no TOML language files; non-TOML files need manual validation")
        return
    keysets: dict[str, set[str]] = {}
    for file in files:
        data = load_toml(file, report, f"i18n/{file.name}")
        if data is not None:
            keysets[file.name] = set(data.keys())
    if len(keysets) >= 2:
        names = list(keysets)
        base_name = names[0]
        for name in names[1:]:
            missing, extra = keysets[base_name] - keysets[name], keysets[name] - keysets[base_name]
            if missing:
                report.warn(f"i18n {name} is missing keys present in {base_name}: {sorted(missing)}")
            if extra:
                report.warn(f"i18n {name} has extra keys not in {base_name}: {sorted(extra)}")
    report.note(f"i18n files parsed: {', '.join(keysets) or 'none'}")


def check_language_api(root: Path, minimum: tuple[int, int, int] | None, system: str, report: Report) -> None:
    # Old-layout themes target pre-0.146 Hugo and legitimately use the old API.
    if system == "old":
        return
    for file in (root / "layouts").rglob("*.html"):
        try:
            content = file.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        for pattern, message in DEPRECATED_TEMPLATE_PATTERNS:
            if pattern.search(content):
                report.warn(f"{file.relative_to(root)}: {message}")
    for config_root in (root, root / "exampleSite"):
        for config_name in ("hugo.toml", "hugo.yaml", "hugo.yml", "hugo.json"):
            path = config_root / config_name
            if path.is_file():
                content = path.read_text(encoding="utf-8", errors="replace")
                for key in ("languageCode", "languageName", "languageDirection"):
                    if re.search(rf"^\s*{key}\s*=|^\s*{key}\s*:", content, re.MULTILINE):
                        report.warn(f"{path.relative_to(root)} contains {key}; it was deprecated in Hugo v0.158.0 (verify against your minimum version)")


def check_license_and_release_files(root: Path, report: Report, profile: str) -> None:
    for filename in ("README.md", "LICENSE"):
        path = root / filename
        if not path.is_file():
            (report.error if profile == "standard" else report.warn)(f"missing {filename}")
    license_path = root / "LICENSE"
    if license_path.is_file():
        text = license_path.read_text(encoding="utf-8", errors="replace")
        if len(text) < 500 or "permission is hereby granted" not in text.lower():
            report.warn("LICENSE looks unusually short or incomplete; do not ship a title-only license as if it were a full license")
    if (root / "README.md").is_file():
        text = (root / "README.md").read_text(encoding="utf-8", errors="replace")
        if "TODO: fill" in text or "TODO(release)" in text:
            report.warn("README still contains explicit TODO placeholders (review before release)")


def check_example_site(root: Path, name: str, report: Report, profile: str) -> None:
    example = root / "exampleSite"
    if not example.is_dir():
        (report.error if profile == "standard" else report.warn)("missing exampleSite/ (standard profile requires a runnable demo site)")
        return
    if not (example / "content").is_dir():
        report.error("exampleSite/ has no content/ directory")
    config = find_config(example)
    if config is None:
        report.error("exampleSite/ has no Hugo configuration file")
        return
    if config.suffix != ".toml":
        report.warn(f"exampleSite uses {config.name}; theme-name/config checks are implemented for TOML only")
        return
    data = load_toml(config, report, f"exampleSite/{config.name}")
    if data is None:
        return
    theme = data.get("theme")
    if theme != name:
        report.error(f"exampleSite theme={theme!r} does not match theme directory name {name!r}")
    else:
        report.note(f"exampleSite theme matches directory name: {theme}")
    if not list((example / "content").rglob("*.md")):
        report.error("exampleSite/content/ has no Markdown content to exercise the theme")


def main() -> int:
    parser = argparse.ArgumentParser(description="Static validation for a Hugo theme package.")
    parser.add_argument("path", help="path to theme root")
    parser.add_argument("--json", action="store_true", help="emit JSON report")
    parser.add_argument("--profile", choices=("standard", "custom"), default="standard",
                        help="standard requires core starter structure; custom relaxes those conventions")
    args = parser.parse_args()
    root = Path(args.path).resolve()
    if not root.is_dir():
        print(f"ERROR: not a directory: {root}", file=sys.stderr)
        return 2

    report = Report()
    system = detect_template_system(root, report)
    check_core_templates(root, system, report, args.profile)
    check_theme_metadata(root, report, args.profile)
    minimum = check_hugo_config(root, system, report, args.profile)
    check_partial_refs(root, report)
    check_asset_refs(root, report)
    check_i18n(root, report)
    check_language_api(root, minimum, system, report)
    check_license_and_release_files(root, report, args.profile)
    check_example_site(root, root.name, report, args.profile)

    result = {"path": str(root), "profile": args.profile, "template_system": system,
              "errors": report.errors, "warnings": report.warnings, "info": report.info,
              "ok": report.ok}
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"Theme: {root}\nProfile: {args.profile}\nTemplate system: {system}")
        for line in report.info:
            print(f"  [info]  {line}")
        for line in report.warnings:
            print(f"  [warn]  {line}")
        for line in report.errors:
            print(f"  [ERROR] {line}")
        print(f"\n{len(report.errors)} error(s), {len(report.warnings)} warning(s)")
        print("RESULT:", "PASS" if report.ok else "FAIL")
        if report.ok:
            print("NOTE: static structure PASS is not a Hugo build or browser-acceptance PASS.")
    return 0 if report.ok else 1


if __name__ == "__main__":
    sys.exit(main())
