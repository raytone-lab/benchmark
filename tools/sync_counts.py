# -*- coding: utf-8 -*-
"""把 js/data/meta.js 的 stats（n / recipes / updated）同步到所有写死数量的位置。

数量唯一真相源 = js/data/meta.js 里的 stats 块。以下位置历史上手写过数字，
脚本负责对齐，pub223.py 在发布前自动调用：

  - index.html  KPI 兜底数字（<span data-rz-count>N</span> 组 / 运行配置）、lede「N 组运行配置」
  - meta.js     copy.description / copy.lede 里的「N 组」、kpi 数组里 n 与 updated 的 value
  - README.md   「N 组配置 / M 个配方条目」

i18n-*.js 不动：翻译是按源字符串精确匹配的，历史键（53/54/55 组…）保留不影响。

用法：python sync_counts.py [--check]
  --check 只报告不写盘（有不一致则 exit 1），发布前可当门禁用。
"""
import io
import re
import sys
import pathlib

SITE = pathlib.Path(__file__).resolve().parent.parent
META = SITE / "js" / "data" / "meta.js"
INDEX = SITE / "index.html"
README = SITE / "README.md"

check_only = "--check" in sys.argv[1:]


def read(p):
    return p.read_text(encoding="utf-8")


def parse_stats(text):
    m = re.search(r'"stats"\s*:\s*\{(.*?)\n\s*\}', text, re.S)
    if not m:
        raise SystemExit("stats block not found in meta.js")
    block = m.group(0)
    n = re.search(r'"n"\s*:\s*(\d+)', block)
    rec = re.search(r'"recipes"\s*:\s*(\d+)', block)
    # updated 在顶层（stats 块里没有），取 meta 开头那个顶层字段
    upd = re.search(r'\n\s?"updated"\s*:\s*"([0-9-]+)"', text)
    if not (n and rec):
        raise SystemExit("stats.n / stats.recipes not found")
    return int(n.group(1)), int(rec.group(1)), (upd.group(1) if upd else None)


def sub1(pattern, repl, text, label, changes):
    new, cnt = re.subn(pattern, repl, text)
    if cnt:
        if new != text:
            changes.append("%s x%d" % (label, cnt))
        return new
    return text


def main():
    meta_text = read(META)
    n, recipes, updated = parse_stats(meta_text)
    changes = []

    # --- meta.js 自身
    meta_text = sub1(r'(：)\d+( 组「模型 × 引擎 × 量化」配置的单流速度)',
                     lambda m: m.group(1) + str(n) + m.group(2), meta_text, "meta.description", changes)
    meta_text = sub1(r'(逐项跑过 )\d+( 组「模型 × 引擎 × 量化」)',
                     lambda m: m.group(1) + str(n) + m.group(2), meta_text, "meta.lede", changes)
    meta_text = sub1(r'("id": "n",\s*"label": "实测配置",\s*"value": ")\d+(")',
                     lambda m: m.group(1) + str(n) + m.group(2), meta_text, "meta.kpi.n", changes)
    if updated:
        meta_text = sub1(r'("id": "updated",\s*"label": "数据更新",\s*"value": ")[0-9-]+(")',
                         lambda m: m.group(1) + updated + m.group(2), meta_text, "meta.kpi.updated", changes)

    # --- index.html
    idx_text = read(INDEX)
    idx_text = sub1(r'(<span data-rz-count>)\d+(</span><span class="rz-kpi__unit">组</span></dd><dt>运行配置</dt>)',
                    lambda m: m.group(1) + str(n) + m.group(2), idx_text, "index.kpi_count", changes)
    idx_text = sub1(r'\d+( 组运行配置，覆盖)',
                    lambda m: str(n) + m.group(1), idx_text, "index.lede", changes)
    idx_text = sub1(r'(本地推理实测榜：)\d+( 组「模型 × 引擎 × 量化」配置)',
                    lambda m: m.group(1) + str(n) + m.group(2), idx_text, "index.meta_description", changes)
    # 标题区「最近更新」日期：<time datetime="YYYY-MM-DD">M.D<span> / YYYY</span></time>
    # 唯一真相源 = meta.js 顶层 "updated"（每次发版只改 meta.js 的 updated）
    m_upd = re.match(r'(\d{4})-(\d{2})-(\d{2})$', updated or "")
    if m_upd:
        _y, _mo, _d = m_upd.group(1), int(m_upd.group(2)), int(m_upd.group(3))
        _short = "%d.%d" % (_mo, _d)
        idx_text = sub1(r'(<time datetime=")[0-9-]+(">)[0-9.]+(<span> / )[0-9]{4}(</span></time>)',
                        lambda m: m.group(1) + updated + m.group(2) + _short + m.group(3) + _y + m.group(4),
                        idx_text, "index.kpi_updated", changes)
        # 页脚「数据更新于 <time>YYYY-MM-DD<time>」
        idx_text = sub1(r'(数据更新于 <time>)[0-9-]+(</time>)',
                        lambda m: m.group(1) + updated + m.group(2), idx_text, "index.footer_updated", changes)
    rd_text = read(README)
    rd_text = sub1(r'\d+( 组配置 / )\d+( 个配方条目)',
                   lambda m: str(n) + m.group(1) + str(recipes) + m.group(2), rd_text, "README.counts", changes)

    if not changes:
        print("sync_counts: already in sync (n=%d, recipes=%d, updated=%s)" % (n, recipes, updated))
        return 0

    print("sync_counts: n=%d recipes=%d updated=%s -> %s" % (n, recipes, updated, ", ".join(changes)))
    if check_only:
        print("sync_counts: --check FAIL (out of sync)")
        return 1
    META.write_text(meta_text, encoding="utf-8")
    INDEX.write_text(idx_text, encoding="utf-8")
    README.write_text(rd_text, encoding="utf-8")
    print("sync_counts: written")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main())
