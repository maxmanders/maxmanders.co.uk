# List available recipes
default:
    @just --list

# Run a local dev server, including drafts
serve:
    hugo server --buildDrafts --navigateToChanged

# Build the site into public/, as CI does
build:
    hugo --logLevel info

# Create a new draft post, e.g. just post "My New Post"
post title:
    HUGO_TITLE={{ quote(title) }} hugo new content posts/{{ datetime("%Y-%m-%d") }}-{{ kebabcase(title) }}.md

# Create a new draft standalone page, e.g. just page "About"
page title:
    HUGO_TITLE={{ quote(title) }} hugo new content {{ kebabcase(title) }}.md

# List draft content
drafts:
    @hugo list drafts | tail -n +2 | cut -d, -f1

# Mark a draft as ready to publish, e.g. just publish content/posts/2026-12-17-my-new-post.md
publish file:
    perl -pi -e 's/^draft: true$/draft: false/' {{ quote(file) }}

# Show what would change on S3 without uploading (needs AWS credentials)
deploy-dry-run:
    hugo deploy --dryRun

# Regenerate syntax.css for code highlighting, e.g. just syntax-css dracula
syntax-css style="monokai":
    hugo gen chromastyles --style={{ style }} > themes/hyde/static/css/syntax.css
