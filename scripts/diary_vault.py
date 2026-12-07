#!/usr/bin/env python3
"""把本地日记加密成网站可用的 docs/diary/vault.json。

日记原文和答案都不会写进仓库：仓库里只有密文、盐和问题。
浏览器端用访客输入的答案推导同一把密钥并解密（见 docs/javascripts/diary.js）。

用法（在网站仓库根目录）：
    .venv/bin/python scripts/diary_vault.py
    .venv/bin/python scripts/diary_vault.py --diary ~/Documents/UW-Madison/math345/diary --year 2026

答案默认在终端里隐藏输入；也可用 --answers-file 指向仓库之外的 JSON 列表文件。
"""
import argparse
import base64
import getpass
import json
import os
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path

import markdown
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib

REPO = Path(__file__).resolve().parent.parent
DEFAULT_DIARY = Path.home() / "Documents/UW-Madison/math345/diary"
ITERATIONS = 600_000
AAD = b"devdede-diary-v1"
MONTHS = {m: i for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}


def normalize(answer):
    """与 diary.js 中的 normalize 保持一致。"""
    s = unicodedata.normalize("NFKC", answer).lower()
    s = s.translate(str.maketrans({"【": "[", "】": "]", "、": "\\"}))  # 中文输入法下的 [ ] \\
    return re.sub(r"\s+", "", s)  # 去掉所有空白：“a b” 与 “ab” 等价


def derive_key(answers, salt):
    secret = "\u001f".join(normalize(a) for a in answers).encode("utf-8")
    return hashlib.pbkdf2_hmac("sha256", secret, salt, ITERATIONS, dklen=32)


def entry_date(path, year):
    name = path.stem
    m = re.fullmatch(r"(\d{4})-(\d{2})-(\d{2})", name)
    if m:
        return date(int(m[1]), int(m[2]), int(m[3]))
    m = re.fullmatch(r"([A-Za-z]{3})[a-z]*\s*(\d{1,2})", name)
    if m and m[1].lower() in MONTHS:
        return date(year, MONTHS[m[1].lower()], int(m[2]))
    return None


def collect(diary, year):
    files = sorted(diary.glob("*.md")) + sorted((diary / "entries").glob("**/*.txt"))
    entries, skipped = [], []
    for f in files:
        d = entry_date(f, year)
        if d is None:
            skipped.append(f.name)
            continue
        text = f.read_text(encoding="utf-8")
        html = markdown.markdown(text, extensions=["extra", "sane_lists", "nl2br"])
        # 日期已用 h2 显示，正文里的标题整体下移两级
        html = re.sub(r"<(/?)h([1-4])\b", lambda m: f"<{m[1]}h{int(m[2]) + 2}", html)
        entries.append({"date": d.isoformat(), "html": html})
    entries.sort(key=lambda e: e["date"], reverse=True)
    return entries, skipped


def read_answers(args, count):
    if args.answers_file:
        path = Path(args.answers_file).expanduser().resolve()
        if REPO in path.parents:
            sys.exit("答案文件不能放在网站仓库里，否则可能被提交公开。")
        answers = json.loads(path.read_text(encoding="utf-8"))
        if len(answers) != count:
            sys.exit(f"答案文件里有 {len(answers)} 个答案，但问题有 {count} 个。")
        return answers
    answers = []
    for i in range(count):
        a = getpass.getpass(f"问题 {i + 1} 的答案（输入时不显示）：")
        b = getpass.getpass("再输入一次确认：")
        if normalize(a) != normalize(b):
            sys.exit("两次输入不一致，已取消。")
        if not normalize(a):
            sys.exit("答案不能为空。")
        answers.append(a)
    return answers


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--diary", default=str(DEFAULT_DIARY), help="日记文件夹")
    p.add_argument("--year", type=int, default=2026, help="Nov3.md 这类文件名所属的年份")
    p.add_argument("--questions", default=str(REPO / "scripts/diary_questions.json"))
    p.add_argument("--out", default=str(REPO / "docs/diary/vault.json"))
    p.add_argument("--answers-file", help="仓库之外的 JSON 答案列表（可选）")
    args = p.parse_args()

    config = json.loads(Path(args.questions).read_text(encoding="utf-8"))
    questions = config["questions"]
    entries, skipped = collect(Path(args.diary).expanduser(), args.year)
    if not entries:
        sys.exit("没有找到可识别日期的日记。")
    answers = read_answers(args, len(questions))

    salt, iv = os.urandom(16), os.urandom(12)
    payload = json.dumps({"entries": entries}, ensure_ascii=False).encode("utf-8")
    ciphertext = AESGCM(derive_key(answers, salt)).encrypt(iv, payload, AAD)
    b64 = lambda b: base64.b64encode(b).decode("ascii")
    vault = {
        "version": 1,
        "title": config.get("title", "日记"),
        "hint": config.get("hint", ""),
        "questions": questions,
        "kdf": {"name": "PBKDF2", "hash": "SHA-256", "iterations": ITERATIONS, "salt": b64(salt)},
        "cipher": {"name": "AES-GCM", "iv": b64(iv), "aad": AAD.decode("ascii")},
        "updated": date.today().isoformat(),
        "ciphertext": b64(ciphertext),
    }
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(vault, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"已加密 {len(entries)} 篇日记 → {out.relative_to(REPO) if REPO in out.parents else out}")
    if skipped:
        print("以下文件无法识别日期，已跳过：" + "、".join(skipped))


if __name__ == "__main__":
    main()
