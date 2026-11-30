#!/usr/bin/env python3
"""
从数据结构与 OS 知识点长文里抽取代码块，生成 data/code.js。
说明性文字取代码前最近的一段；标题取最近的 h2/h3/h4。
用法：python scripts/extract-code.py
"""

from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "source" / "408-review" / "assets" / "content"
entry = (CONTENT.parent.parent / "index.html").read_text(encoding="utf-8")
version = re.search(r'/408-review/assets/(js-v[0-9]+)/app[.]js', entry)
if not version:
    raise ValueError("无法从 408 入口确定当前 JS 目录")
OUT = CONTENT.parent / version[1] / "data" / "code.js"

# 只收知识点里的代码；复杂度例题、例题/练习/习题里的代码不收。
SKIP_TOPICS = {"ds-1-1", "ds-1-2"}
SKIP_HEADING = re.compile(r"例题|练习|习题|真题|题目")


def clean(text: str) -> str:
    return re.sub(r"\s+", " ", text or "").strip()


def main() -> None:
    # 保留既有知识点代码和引用 ID；正文新增的片段按内容生成稳定标识。
    previous = []
    if OUT.exists():
        payload = OUT.read_text(encoding="utf-8").split("export const CODE_SNIPPETS = ", 1)[1]
        previous = json.loads(payload.strip().removesuffix(";"))
    previous_ids = {(item["topic"], item["code"]): item["id"] for item in previous}
    snippets = []
    paths = sorted(CONTENT.glob("ds-*.html")) + [
        CONTENT / "os-2-5.html",
        CONTENT / "os-3-1.html",
        CONTENT / "os-3-2.html",
        CONTENT / "os-3-3.html",
        CONTENT / "os-3-4.html",
    ]
    for path in paths:
        topic = path.stem
        if topic in SKIP_TOPICS:
            continue
        chapter = "-".join(topic.split("-")[:2])
        soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
        content = soup.select_one(".article-content") or soup
        heading = ""
        last_para = ""
        seen = set()
        for node in content.descendants:
            if getattr(node, "name", None) in {"h2", "h3", "h4"}:
                heading = clean(node.get_text())
                last_para = ""
            elif getattr(node, "name", None) == "p":
                text = clean(node.get_text())
                if text:
                    last_para = text
            elif getattr(node, "name", None) == "code":
                pre = node.find_parent("pre")
                if not pre or pre.get("data-code-skip") is not None:
                    continue
                if node.find_parent("details") is not None:
                    summary = node.find_parent("details").find("summary")
                    if summary and re.search(r"例题|练习|习题|真题|题目|答案|解析|查看", summary.get_text()):
                        continue
                if SKIP_HEADING.search(heading):
                    continue
                code = node.get_text("\n").strip()
                if len(code) < 35 or code in seen:
                    continue
                # 跳过“选项代码块”：多行以 A./B. 开头
                lines = [x.strip() for x in code.splitlines() if x.strip()]
                if len(lines) >= 2 and all(re.match(r"^[A-F][.、．]", x) for x in lines[:4]):
                    continue
                seen.add(code)
                class_attr = " ".join(node.get("class") or [])
                lang = "c" if "language-c" in class_attr else "text"
                snippets.append({
                    "id": previous_ids.get((topic, code)) or f"code-{topic}-{hashlib.sha256(code.encode()).hexdigest()[:12]}",
                    "topic": topic,
                    "chapter": chapter,
                    "title": heading or topic,
                    "lang": lang,
                    "explanation": last_para[:260],
                    "code": code,
                })

    current_topics = {item["topic"] for item in snippets}
    current_ids = {item["id"] for item in snippets}
    snippets.extend(item for item in previous
                    if item["topic"] in current_topics and item["id"] not in current_ids)
    OUT.write_text(
        "/**\n * 由 scripts/extract-code.py 从数据结构与 OS 知识点长文自动抽取。\n"
        " * 不要手改；要调整标题/说明，先改 content 或脚本后重跑。\n */\n\n"
        "export const CODE_SNIPPETS = "
        + json.dumps(snippets, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"code snippets: {len(snippets)}")
    print(f"output: {OUT}")


if __name__ == "__main__":
    main()




































