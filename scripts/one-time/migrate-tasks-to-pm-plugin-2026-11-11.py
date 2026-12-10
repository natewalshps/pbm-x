#!/usr/bin/env python3
"""One-time migration: bulk-create Project Manager plugin pm-task notes from the vault's
Tasks & Requests MOC tables (one per project), filtered to open/in-progress items.

WARNING: this OVERWRITES every file in each project's `_tasks` folder and replaces the
project note's `taskIds` array wholesale. It was run once on 2026-11-11 for the initial
130-task migration. Re-running it will wipe out any tasks you've since created, edited, or
completed in the Project Manager plugin itself — do not re-run casually. If you need to
pull in new vault tasks later, either create them by hand in the plugin, or adapt this
script to only ADD tasks whose title isn't already present under `_tasks`.
"""
import os
import re
import random
import string
import datetime
import json

VAULT = os.path.expanduser(
    "~/Library/CloudStorage/OneDrive-UHG/Obsidian Vault"
)

PROJECTS = [
    {
        "title": "Benefit Central",
        "file": f"{VAULT}/Projects/Benefit Central.md",
        "tasks_dir": f"{VAULT}/Projects/Benefit Central_tasks",
        "moc": f"{VAULT}/Benefit Central/Tasks & Requests/Benefit Central — Tasks & Requests MOC.md",
    },
    {
        "title": "Optum Assistant",
        "file": f"{VAULT}/Projects/Optum Assistant.md",
        "tasks_dir": f"{VAULT}/Projects/Optum Assistant_tasks",
        "moc": f"{VAULT}/Optum Assistant/Tasks & Requests/Optum Assistant — Tasks & Requests MOC.md",
    },
    {
        "title": "NextGen UI",
        "file": f"{VAULT}/Projects/NextGen UI.md",
        "tasks_dir": f"{VAULT}/Projects/NextGen UI_tasks",
        "moc": f"{VAULT}/NextGen UI/Tasks & Requests/NextGen UI — Tasks & Requests MOC.md",
    },
    {
        "title": "Ops Portal",
        "file": f"{VAULT}/Projects/Ops Portal.md",
        "tasks_dir": f"{VAULT}/Projects/Ops Portal_tasks",
        "moc": f"{VAULT}/Ops Portal/Tasks & Requests/Operations Portal — Tasks & Requests MOC.md",
    },
]

PRIORITY_MAP = {"P1": "critical", "P2": "high", "P3": "medium"}


def gen_id():
    rand = "".join(random.choices(string.ascii_lowercase + string.digits, k=8))
    ts = base36(int(datetime.datetime.now().timestamp() * 1000))
    return rand + ts


def base36(num):
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    if num == 0:
        return "0"
    out = ""
    while num:
        num, rem = divmod(num, 36)
        out = digits[rem] + out
    return out


def read_frontmatter_field(path, field):
    with open(path, encoding="utf-8") as f:
        content = f.read()
    m = re.search(rf'^{field}:\s*"(.*?)"\s*$', content, re.MULTILINE)
    return m.group(1) if m else None


def sanitize_filename(title):
    name = re.sub(r'[\\/:*?"<>|`]', "", title)
    name = re.sub(r"\s+", " ", name).strip()
    if len(name) > 120:
        name = name[:120].rstrip()
    return name


def parse_due(raw):
    """Return (clean_iso_date_or_None, raw_text_for_description)"""
    raw = raw.strip()
    if raw in ("", "—", "-"):
        return None, None
    m = re.search(r"(\d{4}-\d{2}-\d{2})", raw)
    if m:
        return m.group(1), raw
    return None, raw


def extract_tags(item_text):
    tags = re.findall(r"`(#[a-zA-Z0-9/_-]+)`", item_text)
    return [t.lstrip("#") for t in tags]


def clean_item_text(item_text):
    # strip backtick tags and trailing wiki-link citation parens, keep core text
    text = re.sub(r"`#[a-zA-Z0-9/_-]+`", "", item_text)
    text = re.sub(r"\s{2,}", " ", text).strip()
    return text


def split_table_row(line):
    line = line.strip()
    line = re.sub(r"^\|", "", line)
    line = re.sub(r"\|$", "", line)
    return [c.strip() for c in line.split("|")]


def parse_moc_tasks(moc_path):
    with open(moc_path, encoding="utf-8") as f:
        lines = f.read().split("\n")
    rows = []
    in_table = False
    header_seen = False
    for line in lines:
        if line.strip().startswith("|"):
            if not in_table:
                in_table = True
                header_seen = False
                continue  # header row
            if not header_seen:
                header_seen = True
                continue  # separator row
            cells = split_table_row(line)
            if len(cells) < 6:
                continue
            item, typ, pri, status, owner, due = cells[:6]
            if set(item) <= {"-"} or item.lower() == "item":
                continue
            status_l = status.lower()
            if "to prioritize" in status_l or status_l == "" or "done" in status_l:
                continue
            if not ("open" in status_l or "in progress" in status_l or "blocked" in status_l):
                continue
            rows.append(
                {"item": item, "type": typ, "priority": pri, "status": status, "owner": owner, "due": due}
            )
        else:
            in_table = False
    return rows


def map_status(raw_status):
    s = raw_status.lower()
    if "blocked" in s:
        return "blocked"
    if "check if past due" in s:
        return "blocked"
    if "in progress" in s:
        return "in-progress"
    return "todo"


def build_task_md(task_id, project_id, title, description, status, priority, due_iso, assignees, tags):
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    fm_lines = [
        "---",
        "pm-task: true",
        f'projectId: "{project_id}"',
        "parentId: null",
        f'id: "{task_id}"',
        f'title: "{yaml_escape(title)}"',
        f'description: "{yaml_escape(description)}"',
        'type: "task"',
        f'status: "{status}"',
        f'priority: "{priority}"',
        f'start: ""',
        f'due: "{due_iso or ""}"',
        "progress: 0",
        f"assignees: [{', '.join(json.dumps(a) for a in assignees)}]",
        f"tags: [{', '.join(json.dumps(t) for t in tags)}]",
        "subtaskIds: []",
        "dependencies: []",
        f'createdAt: "{now}"',
        f'updatedAt: "{now}"',
        "---",
        "",
        f"# {title}",
        "",
    ]
    if description:
        fm_lines.append(description)
        fm_lines.append("")
    return "\n".join(fm_lines)


def yaml_escape(s):
    return s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")


def main():
    summary = {}
    for proj in PROJECTS:
        project_id = read_frontmatter_field(proj["file"], "id")
        if not project_id:
            print(f"!! could not find id for {proj['title']}, skipping")
            continue
        rows = parse_moc_tasks(proj["moc"])
        os.makedirs(proj["tasks_dir"], exist_ok=True)
        created_ids = []
        used_filenames = set()
        for row in rows:
            tags = extract_tags(row["item"])
            if row["type"].strip().lower() == "request":
                tags.append("request")
            clean_title_full = clean_item_text(row["item"])
            # Obsidian titles get unwieldy at huge lengths; keep full text as description,
            # truncate only the *filename* / H1 title if extremely long.
            title = clean_title_full
            due_iso, due_raw = parse_due(row["due"])
            desc_parts = []
            if due_raw and not due_iso:
                desc_parts.append(f"Due (as noted in vault): {due_raw}")
            if row["owner"] and row["owner"] not in ("—", "-"):
                desc_parts.append(f"Owner (vault): {row['owner']}")
            desc_parts.append("Synced from the Obsidian vault's Tasks & Requests MOC.")
            description = "\n\n".join(desc_parts)

            assignees = []
            owner = row["owner"].strip()
            if owner and owner not in ("—", "-"):
                assignees = [a.strip() for a in owner.split("/") if a.strip()]

            status = map_status(row["status"])
            priority = PRIORITY_MAP.get(row["priority"].strip(), "medium")
            task_id = gen_id()

            fname = sanitize_filename(title)
            base_fname = fname
            counter = 2
            while fname.lower() in used_filenames:
                fname = f"{base_fname} ({counter})"
                counter += 1
            used_filenames.add(fname.lower())

            content = build_task_md(
                task_id, project_id, title, description, status, priority, due_iso, assignees, tags
            )
            out_path = os.path.join(proj["tasks_dir"], fname + ".md")
            with open(out_path, "w", encoding="utf-8") as f:
                f.write(content)
            created_ids.append(task_id)

        # update project file's taskIds + updatedAt
        with open(proj["file"], encoding="utf-8") as f:
            pcontent = f.read()
        ids_yaml = "[" + ", ".join(f'"{i}"' for i in created_ids) + "]"
        pcontent = re.sub(r"^taskIds:\s*\[.*?\]\s*$", f"taskIds: {ids_yaml}", pcontent, flags=re.MULTILINE)
        now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
        pcontent = re.sub(r'^updatedAt:\s*".*?"\s*$', f'updatedAt: "{now}"', pcontent, flags=re.MULTILINE)
        with open(proj["file"], "w", encoding="utf-8") as f:
            f.write(pcontent)

        summary[proj["title"]] = len(created_ids)

    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
