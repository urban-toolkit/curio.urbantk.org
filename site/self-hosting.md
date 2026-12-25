---
title: "Run your own server"
description: "Host a multi-user Curio with Docker behind HTTPS: sign-in, isolated node code, configuration, updates, backups and monitoring."
group: using
order: 120
card: { poster: /media/self-hosting/monitor.webp, alt: "The monitor page" }
deeper:
  - { doc: docs/DEPLOYMENT.md, label: "Deployment guide" }
  - { doc: docs/DEPLOYMENT.md, anchor: security-checklist, label: "Security checklist" }
  - { doc: docs/DEPLOYMENT.md, anchor: the-monitor-page, label: "The monitor page" }
  - { doc: docs/USAGE.md, anchor: installation-overview, label: "Launcher commands and flags" }
---

# Run your own server

A multi-user Curio runs as one Docker container behind a reverse proxy that serves it over HTTPS. Started with `--deploy`, it has accounts and per-user projects, and it runs each node's Python in a confined process. This page helps you decide and plan; the deployment guide has every step.

## How a deployment fits together

You need a Linux server with Docker and Docker Compose, a hostname that points to it, and a reverse proxy. The guide uses Caddy, with a certificate from Let's Encrypt or from your institution. The container publishes the backend API on port 5002 and the web app on port 8080; the sandbox that runs node code listens only inside the container.

Curio can live under a path such as `/curio/` and share the hostname with other sites. The proxy sends `/curio/api/` to the backend and the rest of `/curio/` to the web app, removing the prefix:

```caddy
curio.example.org {
    handle_path /curio/api/* { reverse_proxy localhost:5002 }
    handle_path /curio/* { reverse_proxy localhost:8080 }
    redir /curio /curio/ 301
}
```

## Sign-in and isolation

Always start with the `docker-compose.deploy.yml` overlay. `docker-compose.yml` alone runs Curio as a local tool with no login, so anyone who can reach the address gets in. The overlay adds `--deploy`, which turns on accounts and projects. It also gives the example dataflows to an account named Curio, turns off publishing to the shared Node Catalog, and restarts the container after a reboot. Your own `docker-compose.site.yml` adds this site's flags (see [Configuration](#configuration)).

```bash
export COMPOSE_FILE=docker/docker-compose.yml:docker/docker-compose.deploy.yml:docker/docker-compose.site.yml
docker compose build
docker compose up -d
docker compose logs curio | grep CURIO_NO_AUTH   # must print CURIO_NO_AUTH=0
```

Everyone opens the same examples, so run them once the stack is up, and again after each update. Nobody signs in to Curio's account; this command runs its dataflows, two at a time, and names each node that fails:

```bash
docker compose exec curio python curio.py examples run
```

It leaves the nodes that only a browser runs, such as an Autark node that computes on the GPU. The [deployment guide](https://github.com/urban-toolkit/curio/blob/main/docs/DEPLOYMENT.md#curios-dataflows) says how to run those too, on a server with a GPU and Chrome, and which three examples need the bucket mount service.

Visitors sign up with a username and password, or continue as a guest unless the backend runs with `CURIO_ENV=prod`. All guests share one account and cannot install libraries. What a guest changes or runs in an example, by hand or through its agents, the dataflows it starts with **File > New**, and the datasets it imports or downloads stay that guest's own, and a restart clears them. A guest who creates an account from an example's message takes the changes to that example along. Each node's Python runs in a short-lived child process under an unprivileged account, with memory and CPU capped, no network, and no access to the user database or other users' stored data. A `--deploy` that cannot set this up refuses to start. The Docker image has what it needs, and the app's version badge shows whether node code is isolated. Every user's nodes run under that one account and can run any Python within those limits, so give accounts to people you would trust with code on the server.

## Configuration

A deployment's settings live in `docker/docker-compose.site.yml`, next to the compose files. Its `ports` keep the backend and the frontend on loopback, behind the proxy, and its `command` lists `curio.py start` flags:

```yaml
services:
  curio:
    ports: !override ["127.0.0.1:5002:5002", "127.0.0.1:8080:8080"]
    command: ["--backend-url", "https://curio.example.org/curio/api", "--base-path", "/curio"]
```

`--backend-url` is the address browsers reach the backend at, and `--base-path` the path the app is served under; both match the proxy above. A second stack on the same server sets `ports: !override ["127.0.0.1:5012:5002", "127.0.0.1:8090:8080"]` there, for host ports of its own. Other flags go in the same list, such as `--exec-memory-mb`, `--exec-timeout` and `--exec-parallelism` for node limits, or `--llm-endpoint-file` for the server's own AI endpoints (see [Set up the AI features](/install/#set-up-the-ai-features)). That file holds keys, so keep it out of the image: mount it read-only, readable by its owner only, for example through Compose `secrets:`.

```yaml
services:
  curio:
    command: ["--backend-url", "https://curio.example.org/curio/api", "--base-path", "/curio",
              "--llm-endpoint-file", "/run/secrets/curio_llm_endpoint"]
    secrets: [curio_llm_endpoint]
secrets:
  curio_llm_endpoint:
    file: ./.secrets/llm-endpoint
```

## Updating and backups

With `COMPOSE_FILE` exported as above, pull, rebuild without the build cache, recreate the container, and hard-refresh the browser. Database migrations run when the container starts.

```bash
git pull
docker compose build --no-cache
docker compose up -d --force-recreate
```

Back up `instance/` (the database of users, projects and sessions), `datasets/` (the shared Data Catalog) and `.curio/` (each user's projects, datasets, packages and outputs). Node packages, Discovery Catalog sources and shipped models ship inside the image. At every start, isolation restricts `instance/`, `datasets/` and parts of `.curio/` to their owner, so a backup job must run as root or as that owner.

## The monitor page

Every instance serves `/monitor`, in two tabs. **Status** shows whether each outside service Curio relies on and each of the instance's own language models answers, the version and isolation mode, hardware load, each server's open files against its limit hour by hour, node runs and failures since the last restart, account and content totals, disk use, and the latest errors, which include a server past 80% of its open-files limit.

The outside services are in two cards at the top of **Status**: **Curio's services** (Language models, Web search, OpenStreetMap Overpass, OpenStreetMap Nominatim and Hugging Face) and **Discovery sources**, one item for each site that the Discovery Catalog sources Curio ships read. Each item reads **Online**; **Offline**, with when it was last online; **Query issue**, when the site answers but Curio cannot read the answer or it sends no results, with when it last worked; **Waiting for the first check**; or **Not set up**, such as Language models with no `--llm-endpoint-file`. Its hover card gives the reason, when it was last checked and what Curio uses it for. An instance sends no check until the page is first opened, then checks every service once an hour; listing the language models spends no tokens.

Under those cards, **AI** has a line for each model of the file `--llm-endpoint-file` names, the first marked **Curio default**: whether the model answers, in the same words and with the same hover card, and its input tokens, output tokens, requests and failed requests over the last 7 days. Once an hour it asks each model for one short reply, with at most 32 output tokens, and these replies count in none of its figures.

**Usage**, at `/monitor/usage`, shows what the instance did over the last 24 hours in 5-minute steps, the last 7 days hour by hour, or the last 90 days day by day: the sessions seen, of accounts and of guests, and how many Python and JavaScript node runs, Run All runs, agent turns and requests there were, with their average and 95th percentile times. On the 24 hours and 7 days charts, each deploy is a dashed line whose tooltip names its version. **LLM performance**, on the same tab, covers the instance's own models, those of the file `--llm-endpoint-file` names: each model's requests, failed requests, average and 95th percentile response time, time to the first token and output tokens per second. Requests on users' own keys are not counted.

The Usage tab and the open files keep the last 90 days across restarts, and the outside services and the models their last online times, in the folder `--monitor-dir` names, `.curio/monitor` by default. A deployment whose updates delete `.curio` names a folder outside it. **Copy diagnostics** copies the page as Markdown for an issue, and **Download** saves it as JSON.

<GuideFigure src="/media/self-hosting/monitor.webp" alt="The monitor page of a Curio instance" caption="The monitor page of a Curio instance, with its deployment, hardware, execution, storage and recent-error panels." :w="1280" :h="768" />

The page is public, with no sign-in. Its statistics are aggregates with no usernames or addresses. LLM performance and **AI** name the instance's own models, the deploy lines name Curio's versions, and the outside services show their names and states, never the LLM endpoint's address or key. Its error log shows raw tracebacks, including server paths and fragments of other users' node code. To hide them, block the monitor routes at the proxy; the deployment guide shows how.
