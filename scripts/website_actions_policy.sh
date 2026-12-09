#!/bin/sh
# SPDX-FileCopyrightText: 2026 The RISE Project
# SPDX-License-Identifier: MIT
# Create or update the Actions policy for the trusted website workflow. Run as a
# repository administrator with an authenticated GitHub CLI:
#
#   scripts/website_actions_policy.sh            # create or update
#   DRY_RUN=1 scripts/website_actions_policy.sh  # print the request only
#
# The control App is allowed both as the App and as its bot user, which is the
# actor on pushes made with an installation token. Role and actor IDs may be
# overridden for GitHub installations that use different IDs.
set -eu

REPOSITORY="${REPOSITORY:-riseproject-dev/sw-ecosystem}"
APP_SLUG="${APP_SLUG:-riseproject-dev}"
NAME="website-pull-request-target"
API_VERSION="X-GitHub-Api-Version: 2026-03-10"

app_id="${APP_ID:-$(gh api "/apps/$APP_SLUG" --jq '.id')}"
bot_id="${BOT_ID:-$(gh api "/users/${APP_SLUG}%5Bbot%5D" --jq '.id')}"

body=$(jq -n \
    --arg name "$NAME" \
    --argjson app "$app_id" \
    --argjson bot "$bot_id" \
    --argjson write "${ROLE_WRITE:-4}" \
    --argjson maintain "${ROLE_MAINTAIN:-2}" \
    --argjson admin "${ROLE_ADMIN:-5}" \
    '{
      name: $name,
      enforcement: "active",
      conditions: {workflow_path: {include: [".github/workflows/deploy-website.yml"], exclude: []}},
      rules: [
        {type: "restrict_action_events",
         parameters: {allowed_events: ["pull_request_target", "push", "workflow_dispatch"]}},
        {type: "restrict_actions_actors",
         parameters: {allowed_actors: [
           {id: $write, type: "RepositoryRole"},
           {id: $maintain, type: "RepositoryRole"},
           {id: $admin, type: "RepositoryRole"},
           {id: $app, type: "App"},
           {id: $bot, type: "Bot"}
         ]}}
      ]
    }')

existing=$(gh api -H "$API_VERSION" "repos/$REPOSITORY/actions/policies" \
    | jq -r --arg name "$NAME" \
        '(if type == "array" then . else (.policies // []) end)
         | map(select(.name == $name)) | .[0].id // empty')

if [ -n "$existing" ]; then
    method=PUT
    path="repos/$REPOSITORY/actions/policies/$existing"
else
    method=POST
    path="repos/$REPOSITORY/actions/policies"
fi

echo "$method $path" >&2
echo "$body"
if [ -n "${DRY_RUN:-}" ]; then
    exit 0
fi
echo "$body" | gh api -X "$method" -H "$API_VERSION" "$path" --input -
