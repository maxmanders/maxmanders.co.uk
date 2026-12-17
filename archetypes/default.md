---
title: {{ getenv "HUGO_TITLE" | default (replaceRE `^\d{4}-\d{2}-\d{2}-` "" .File.ContentBaseName | humanize | title) | jsonify }}
date: {{ .Date }}
draft: true
---
