"""
Automated Portfolio Quality Gate (inspired by Leonxlnx/taste-skill gate.mjs):
Serves the static portfolio locally, verifies asset integrity, runs headless
Chrome/Edge across Desktop (1440x900) and Mobile (390x844), and asserts full
JS hydration with zero broken links or layout regressions.
"""
import functools
import http.server
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def find_browser() -> str:
    candidates = [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        shutil.which("google-chrome") or "",
        shutil.which("chromium") or "",
        shutil.which("msedge") or "",
    ]
    for c in candidates:
        if c and Path(c).exists():
            return str(c)
    return ""


def check_static_rules() -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "css" / "styles.css").read_text(encoding="utf-8")

    # 1. Verify all local ./assets, ./css, ./js references exist
    refs = re.findall(r'(?:href|src)="(\./[^"]+)"', html)
    missing = [r for r in refs if not (ROOT / r[2:]).exists()]
    if missing:
        raise AssertionError(f"Missing local asset references in index.html: {missing}")

    # 2. Enforce anti-slop rules (no Inter font fallback, no ambient-orb blobs)
    if "family=Inter" in html or '"Inter"' in css:
        raise AssertionError("Typography check failed: banned default 'Inter' font detected.")
    if "ambient-orb" in html or "ambient-orb" in css:
        raise AssertionError("Layout check failed: legacy '.ambient-orb' blobs detected.")
    if "@media print" not in css:
        raise AssertionError("Print resume stylesheet missing in css/styles.css.")

    # 3. Verify every document.getElementById("...") in js/ references an actual ID in index.html
    html_ids = set(re.findall(r'id="([^"]+)"', html))
    js_files = sorted((ROOT / "js").glob("*.js"))
    missing_ids = []
    for js_file in js_files:
        src = js_file.read_text(encoding="utf-8")
        for ref_id in re.findall(r'getElementById\(\s*["\']([^"\']+)["\']\s*\)', src):
            if ref_id not in html_ids:
                missing_ids.append(f"{js_file.name}:#{ref_id}")
    if missing_ids:
        raise AssertionError(f"DOM ID mismatch(es): {missing_ids}")

    print(f"[PASS] Static checks passed ({len(refs)} local assets, {len(html_ids)} DOM IDs verified).")


def run_headless_browser_gate() -> None:
    browser = find_browser()
    if not browser:
        print("[SKIP] No Chrome/Edge binary found for headless DOM gate.")
        return

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    # Suppress noisy HTTP request logging
    handler.log_message = lambda *args, **kwargs: None

    with socketserver.TCPServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        url = f"http://127.0.0.1:{port}/index.html"

        tmp_dir = Path(tempfile.mkdtemp(prefix="portfolio_gate_"))
        try:
            common_flags = [
                browser,
                "--headless=new",
                "--disable-gpu",
                "--no-first-run",
                "--no-default-browser-check",
                "--disable-extensions",
                "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
            ]
            for label, size in [("desktop", "1440,900"), ("mobile", "390,844")]:
                user_data = tmp_dir / f"profile_{label}"
                shot_path = tmp_dir / f"{label}.png"

                dom_res = subprocess.run(
                    [
                        *common_flags,
                        f"--user-data-dir={user_data}",
                        f"--window-size={size}",
                        "--virtual-time-budget=800",
                        "--dump-dom",
                        url,
                    ],
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    timeout=15,
                )
                if dom_res.returncode != 0:
                    raise AssertionError(f"Headless {label} dump-dom failed: {dom_res.stderr}")

                dom = dom_res.stdout
                required_classes = [
                    "bento-card",
                    "pipeline-node",
                    "timeline-card",
                    "project-card",
                    "vibecoded-card",
                    "skill-card",
                    "gh-summary",
                ]
                for cls in required_classes:
                    if cls not in dom:
                        raise AssertionError(f"[{label}] Missing hydrated component '.{cls}' in DOM.")
                if 'data-overflow-x="true"' in dom:
                    raise AssertionError(f"[{label}] Horizontal overflow detected (scrollWidth > clientWidth)!")

                shot_res = subprocess.run(
                    [
                        *common_flags,
                        f"--user-data-dir={user_data}",
                        f"--window-size={size}",
                        "--virtual-time-budget=800",
                        f"--screenshot={shot_path}",
                        url,
                    ],
                    capture_output=True,
                    text=True,
                    timeout=15,
                )
                if shot_res.returncode != 0 or not shot_path.exists() or shot_path.stat().st_size < 10_000:
                    raise AssertionError(f"[{label}] Screenshot capture failed.")

                print(f"[PASS] Headless {label} ({size}) hydrated & rendered ({shot_path.stat().st_size // 1024} KB).")
        finally:
            httpd.shutdown()
            shutil.rmtree(tmp_dir, ignore_errors=True)


def main() -> int:
    check_static_rules()
    run_headless_browser_gate()
    print("GATE: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
