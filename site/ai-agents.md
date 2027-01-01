---
title: "AI agents"
description: "Attach AI agents to a node, a connection or the whole canvas, and choose the model they use and the skills they read."
group: using
order: 90
card: { poster: /media/ai-agents/agentattach.webp, alt: "Agents attached to a dataflow" }
app: /catalog/agents
deeper:
  - { doc: docs/AGENT-CATALOG.md, label: "Agent Catalog reference" }
  - { doc: docs/AGENT-TOOLS.md, label: "Agent tools and the agents that use them" }
  - { doc: docs/AGENT-CATALOG.md, anchor: skills, label: "Skills and the agents that hold them" }
  - { doc: docs/AGENT-CATALOG.md, anchor: the-evaluators-report, label: "The Evaluator's report" }
  - { doc: docs/USAGE.md, anchor: llm-configurations, label: "Configuring the AI provider" }
---

# AI agents

Agents are AI assistants you attach to a node, a connection between two nodes, or the whole canvas, to chat about that part of your dataflow. A change an agent makes to your dataflow lands at once, as your own edit does, and you can undo it from the chat.

An agent is an autonomous runtime with a goal (its instruction), its own tools and model, and a memory (the conversation of each chat). A [skill](#skills) tells an agent how to do a specific task, such as writing a Map Editor node's edits: instructions, procedural knowledge, reference facts and starter templates, in a `SKILL.md` file. A skill does nothing on its own, and an agent reads one when a task needs it. One skill serves many agents, and an agent uses many skills.

## Choose the provider and model

Agents answer with an **LLM configuration**: a provider, its key and a model, which you set up in **API Settings**. API Settings has two tabs, **API keys** and **Agent configuration**.

1. **Get an API key** from the provider: [OpenAI](https://platform.openai.com/api-keys), [Anthropic](https://console.anthropic.com/keys) or [Gemini](https://aistudio.google.com/apikey). The form links to the same pages (**Get your OpenAI key**, for example). A model you run yourself, such as one in Ollama or LM Studio, may need no key.
2. **Open API Settings** from the top bar. On the Projects and catalog pages it opens the settings page; on the canvas and the dashboard it opens as a drawer on the right, and your dataflow stays open.
3. On the **API keys** tab, click **+** (**Add configuration**) at the end of the table's header.
4. In **Kind**, choose **Language model**.
5. Give it a **Label**, and pick the **Provider**: **OpenAI**, **Anthropic**, **Gemini**, or **Custom** for any OpenAI-compatible endpoint, such as a model you run yourself (Custom asks for a **Base URL**).
6. Paste the **API key**, and choose the **Model**: **Fetch models** suggests what the endpoint serves, or type a model name.
7. Click **Add configuration**. The configuration's row shows in the list, with **Key saved** under its name when you gave a key. **Make this my default** is ticked on your first configuration, so it becomes your default.

You can keep several configurations, for different providers or models. A row of yours ends with **x** (**Remove**) and a pencil (**Edit**). On the **Agent configuration** tab, **Default for my agents** picks your default, and **Each agent** picks what each agent runs on; **Follows my default** keeps an agent on your default. Curio does not bill agent runs: the provider charges whoever's key is used.

When whoever runs the server offers models of its own, the **API keys** tab starts with a read-only **Curio** row for each of its endpoints, with **Provided by** and the endpoint's name under it and the endpoint's models in its **Details**. You use those models with no key of your own:

1. Open **API Settings** and click the **Agent configuration** tab.
2. In **Default for my agents**, pick a model under **Curio ·** and the endpoint's name. **Curio's default**, first in the list, is the model marked **Curio default** on the **API keys** tab, which every account answers on until it picks another.
3. To give one agent a model of its own, pick it in that agent's list under **Each agent**.
4. The choice is saved at once, and **Answering now** names the endpoint and the model.

On a server started with `--deploy`, guests cannot add a configuration or pick a model, and answer on Curio's default.

<MediaTodo kind="still" source="new:apisettings" caption="API Settings: every key in one list on the API keys tab, and the model each agent runs on under Agent configuration." />

## Add an agent to a dataflow

On the canvas, click **Agent Catalog** in the top bar, or open the **Agent Catalog** dropdown in the Tools panel and click **Browse Agent Catalog +**. The drawer has two tabs: **Browse all**, and **In project** for the agents this dataflow has. In the catalogs, a project is one of your saved dataflows.

Every dataflow starts with the agents Curio comes with, already in the Tools panel's **Agent Catalog** dropdown. To add another, click **Add to project** and confirm. An agent that relies on others says so on its button, as in **Add to project (+1 required)**, and the agents it needs are added with it. Added agents appear in the same dropdown.

**Agent Catalog**, in the top bar of the Projects page, lists the agents for your whole account. Click one to read about it; **Add to all projects** adds it to every project you have and to new ones; **Remove from all projects** takes it out of every project you have and of new ones, and Curio does not add it back. **Import agent** adds one you wrote yourself. Importing a newer version of an agent you have replaces yours, a new major version is added beside the old one, and the same or an older version is refused. When the server allows it, **Publish** shares an agent you imported with everyone on that server, and whoever added it gets a newer version of the same major the next time they add the agent to a dataflow.

<LoopVideo src="/media/ai-agents/agentcatalog.mp4" poster="/media/ai-agents/agentcatalog.webp" label="Agents are found by search in the Agent Catalog drawer and added to the dataflow, then listed in the Tools panel." :w="1280" :h="768" />

## Attach it to your work

Adding an agent makes it available; attaching it puts it to work. Drag it from the **Agent Catalog** dropdown and drop it:

- on a node, to work with that node's code and output (a badge appears under the node)
- on a connection, to work with what flows between two nodes (a badge appears on the connection)
- on empty canvas, to work with the whole dataflow (it joins the dock at the top of the canvas)

An agent only accepts the targets it was made for. Each attachment has its own conversation, and one agent can be attached in several places. To detach an agent, hover its badge and click ✕, which also deletes its conversation.

<LoopVideo src="/media/ai-agents/agentattach.mp4" poster="/media/ai-agents/agentattach.webp" label="An agent is dropped on a node, another on the connection between two nodes and a third on empty canvas, and each drop is confirmed." :w="1280" :h="768" />

## Chat and changes

Click an agent's badge, or its chip in the dock, to open its chat, on the right of the window under the top bar. Down the chat's left side, a rail lists every agent on the dataflow, with what each is attached to under its name: the open one is marked, an agent at work has a dot, an agent that waits for you has a dot of its own, and a click opens another's chat. An agent attached three times or more, such as the Node Builder on each node of a plan, is one entry that lists its nodes. The header names the conversation, such as **Node Builder: Heat colors** once Curio has titled it from your first message, and what the agent is attached to: the canvas, a node, or a connection from one node to another. Its **More** menu holds **Rename conversation**, **Edit initial intent** (the instruction the agent starts from), **Show run details**, **Clear conversation** and **Tokens used**. Type in the message box, which names the agent, such as **Message Node Builder…**, and send. After a reply that suggests what to ask next, a button above the box says how many, such as **3 suggestions**, and a pick puts one in the box for you to edit or send.

Under the header, every agent's chat shows the dataflow's **Goal**: what the dataflow is for, which the agents on it read. Click **Add what this dataflow is for** to write it, or the pencil after the goal to change it; Enter or **Save** keeps it, and Escape or **Cancel** leaves it as it was. Nothing written there is sent as a message. The goal is saved with the dataflow, and every agent's chat shows the same one.

The agent answers on the Curio server: closing or reloading your tab does not stop it, and its reply is in the chat when you come back. Each of your tabs, and each editor's, shows the reply as it is written, and what Curio writes into the chat outside a message, such as your pick of a source or the turns of a **Solve**, as it lands. A chat answers one message at a time. A message sent while it answers waits under the last message, marked **Waiting its turn**, and **Withdraw** takes it back until then. A message Curio refuses stays in the chat with the reason under it. **Stop**, in **Send**'s place while a reply is written and the message box is empty, stops the agent at its next step: what it wrote and the changes it made stay, and the reply says who stopped it, such as **Stopped by Ana after 12s**. The chats of different attached agents answer at the same time.

A call that failed shows under the reply in plain words, with its reason, such as **A page read was refused by the egress policy**. A tool call the agent only wrote into its reply as text does not run: it is left out, and a line under the reply says so. **Show run details** is your own setting, kept in your browser for every chat: it adds a line under each reply with the skills, time, tokens and tools of its run, and the cards of a run's steps, such as a task handed to another agent and the rounds of a node's **Solve**.

What an agent does depends on the agent: explain or debug a node, write node code, find datasets (including in the open data portals of the [Discovery Catalog](/discovery/)), plan or build a whole dataflow, suggest connections and packages, see and select in your charts and maps, check and mend a network of lines, pin and try the dashboard, or judge what the dataflow made against its goal. A change it makes, to a node's code or settings, a new node, a plan, the dashboard or a selection in a view, lands at once, for everyone in the dataflow, as your own edit does. The chat shows each change as a card that says what it did to which node, as the node's header names it, such as **Replaced the code of CPL branches**, **Changed the settings of Pools** or **Selected 20 buildings in Building heights**. A code change's card says where the code reads from, such as **Source: Chicago Neighborhoods, Data Catalog**, and how it was checked, such as **Ran in the sandbox: a GeoDataFrame**, with every round and the code each ran under **Verification**, then the code's first lines. Each card has **Undo**, which puts back what the change replaced:

- a node's code as it was;
- a new node taken away, with its connections;
- settings back to their old values;
- the dataflow as it was before a plan, with the nodes the plan removed and their connections;
- the dashboard's pins and tiles as they were;
- the selection a view held before, another agent's or none.

Undo is your own change. When someone changed what it would put back after the agent did, Undo is refused, saying who, and nothing changes.

An install changes your account, so it waits for you: a package, a package draft, a dataset, a download from the Discovery Catalog or an agent added to the dataflow appears as a review card. Nothing installs until you click **Apply**, and **Dismiss** drops it. An **Apply** or a **Dismiss** that Curio refuses says why on its card.

<MediaTodo kind="clip" source="tour:agentrun" caption="An agent's chat opens from its badge on a node, a question about the node is sent, and the answer appears in the chat." />

## Plan a whole dataflow

The Dataflow Builder, on the canvas, plans a whole dataflow from what you ask, then writes its nodes' code. Before any plan, its empty chat offers planning templates, such as **Load and Clean** and **Build a Dashboard**, which fill the message box for you to send.

Its plan lands as one change: the nodes it removes, then its nodes, dragged in one after another with no code yet, then its connections. Each node it adds has a title no other node of the dataflow has, unless the two sit in different scenarios. Every new node gets a Node Builder, and every node that loads a dataset also gets a Dataset Finder. The plan's card, titled such as **Plan: 3 nodes, 2 connections**, has a row for each of its nodes, and its **Details** hold the plan's goal, its checks, each node's template and what it reads and writes, its connections and its scenarios. When the dataflow's goal is empty, the plan fills it with its own goal, and the **Details** say **Goal set to:** and the goal.

Each row names its node, which opens the chat of the node's agent, and says where the node stands: a tick once a check ran on the code it holds, **Not checked** when none did, **Building…** while a build or a Solve works on it, **Needs a source**, which goes to the node's sources, **Failed** and why, or **after** the node it waits for, such as **after CPL branches**: a node waits while a node it reads from, directly or through others, has no code yet or waits for its source. A row has **Solve** while its node can be built, and **Run** once its code is in. Why the last Solve left a node pending, skipped or failed stays on its row, after a reload and in every tab.

The card's **Undo** takes back what the plan did: it removes the plan's nodes, with everything in them and every connection to them, puts back what the plan removed, and takes back a goal the plan set while the goal still reads the plan's. When someone typed into the plan's nodes after it landed, **Undo** asks first, naming those nodes and who typed, such as **You typed into Branch points and Library branch map after this plan landed. Undo removes them with what you typed.** **Keep**, the default, changes nothing. **Undo anyway** takes the plan away, and what was typed stays in the [Provenance](/provenance/) drawer, in the version before the Undo. When someone changed a node the plan did not add, or a connection between two such nodes, while the plan landed or after it, **Undo** is refused, and nothing changes.

Under the Goal, a plan line then says where the plan stands in a few words, such as **Planned · 3 nodes**, **Paused · CPL branches needs a source** or **Ready · 3 nodes built**, with one action: **Solve** (or **Retry**), **Stop** while a Solve or a build runs, **Show its sources** while the plan waits for you to pick a node's source, **Resume** when a build paused on anything else, or **Run workflow** once every node is built. While a Solve or a build runs, the line names the node at work, how long it has run and how many nodes are built. Beside the action, **More plan actions** holds **Build & validate plan** and **Step**. The plan's nodes fill in three ways:

- **Solve** fills in the plan's nodes in one batch: it runs each node's code in the sandbox, corrects it when the run fails, and writes only code that ran. It goes on when you close the chat or reload the page.
- **Build & validate plan** fills the nodes in plan order: each node's code runs in the sandbox and lands, with its **Undo** in the chat of the node's agent, before the next node. The first failure pauses the build, and **Resume** continues from that node; the pause also ends once that node is built another way, such as by its row's **Solve**. **Step** does one action at a time. A build that leaves every node built says in one sentence how each node's code was checked.
- **Solve this node**, under the Goal in the chat of an agent on a node that writes its content, such as the Node Builder, fills that node alone. A Dataset Finder's chat has none.

While a Solve or a build runs over the plan, in your tab or another, no row offers **Solve**, the line offers no build, and **Solve this node** waits, saying why. A Solve or a build pressed in another tab as one began is refused, and says why under the plan line.

### A node's source

A node that loads a dataset has a source when you picked one, when its code or its **Data** widget reads a dataset of the Data Catalog, when the dataflow holds a dataset, or when its goal names one: a dataset by its title, a path, a URL or synthetic data. When it has none, a **Solve**, **Build & validate plan**, a row's **Solve** or **Solve this node** asks its Dataset Finder for candidates before any code is written for it, and the node waits for you. A build goes on with every node that does not read from it, and pauses once no other node can go on, with the node's row reading **Needs a source**.

The candidates are one card, named for the node, in the Finder's chat and in the chat whose Solve or build asked for them, such as the Dataflow Builder's, under a line such as **Pick a source for CPL branches. Its Dataset Finder found 4.** The card lists your Data Catalog's datasets and the portals' sources as one list, the source you can use most directly first, and each row says where its data comes from, why it fits the node and what keeps it from being used as it is. A row Curio can download has **Download**, and a portal page you download from by hand has **How to get it**, which opens the portal's steps and **Import dataset**. **None fits? Ask its Dataset Finder** opens the Finder's chat, where one line says who asked it.

**Use this source** records your pick, and the card then says **Recorded** in every chat that holds it, with what was picked, where it comes from and what comes of it, such as **Recorded: Chicago Neighborhoods (Data Catalog). The Dataflow Builder builds CPL branches from it.** The pick acts at once: on a row with **Download**, it downloads the dataset, which joins the dataflow, and on a Data Catalog dataset the dataflow does not hold, it adds the dataset to the dataflow. When the pick ends a plan's wait, the Dataflow Builder builds the loader from that source by itself, going on as you were: with **Build & validate plan**, one **Step** after a **Step**, or the row's **Solve**. A download that lands after the pick is not built by itself: the chat says what builds the loader, such as **Resume**, once it lands. Until you pick, the node's Dataset Finder and every agent whose chat holds its card have a dot on their badges, on the canvas or in the dock, and in the rail, and hovering one says it **waits for you to pick a source**.

When the Dataset Finder finds nothing it can offer, its chat says what it found and why none is offered, such as **I found 2 candidates for Load boundaries, and none can be offered: 2 were rated under a fit of 50.** The loader is then built only from a source the dataflow or you name, such as a dataset of the dataflow, one its goal names or a path you typed, and with none, it waits for you. The Finder and every chat that asked it have a dot, and hovering one says it **waits for you to ask for another search or add a dataset**. The plan line says the loader needs a source, and its **Open its Dataset Finder**, like the loader's row, opens the Finder's chat: ask it there for another search, then pick a source on the card it offers. A dataset added to the dataflow, such as with **Add to project** in the Data Catalog, ends the wait too; when a build paused on the loader, the plan line then says, for example, **Paused · the source of CPL branches was added**, and **Resume** builds it. See [Solve](https://github.com/urban-toolkit/curio/blob/main/docs/AGENT-CATALOG.md#solve) in the Agent Catalog reference.

## Look at what the dataflow made

The View Analyst, on a node or on the canvas, looks at what your dataflow made, and changes only the dashboard and what is selected in a view. Ask it, for example, what a map shows, which ZIP codes stand out in a chart, or what the dashboard's tiles draw from for another year.

- **Outputs:** it reads what a node made as your canvas shows it, its last result, whoever ran it, or else the dataflow's saved output, and finds rows in it: those a condition on a column holds, those with the largest or the smallest values of a column, or those holding values you name.
- **Pictures:** it sees a chart or a map as your tab draws it, so it needs a tab of yours open on the dataflow. It also sees a photo, a video's frame, a recording or a raster a node made, which Curio's server draws. A picture shows on its card in your chat, to you alone, and a model that takes no pictures reads the view's specification instead, or what the file says of itself.
- **Selections:** it reads what you selected in your tab's charts and maps, each view's count and up to 200 of its rows' keys, so you can select rows and then ask about them. When you ask, such as **Select the 20 tallest buildings in the chart**, it selects rows in a Vega-Lite chart or in an Autark map or plot for everyone in the dataflow: rows you name by their values, the rows a condition on a column holds, or those with the largest or the smallest values of a column. When the cut of the largest or the smallest values falls in a tie, its card says so and names the tied values it left out. It picks the rows from the dataflow's last results, whoever ran them, or from its saved output when it has none, and its card, such as **Selected 20 buildings in Building heights**, says which, and how many of them your view shows ([An agent's selection](/interactions/#an-agent-s-selection)).
- **The dashboard:** it reads the dataflow's [dashboard](/dashboards/#pin-nodes), and pins and unpins nodes when you ask; it places and sizes tiles only when the dataflow's owner asks. It also tries the dashboard's controls: it runs the dashboard with values it picks, as a visitor's change of a control does, and reads the rows each tile then draws from. A try draws nothing, so it tells you what those rows hold, never how a tile would look, and it changes nothing, keeps nothing and uses none of your keys.

## Check a network of lines

The Network Fixer, on an Autark map or on the canvas, checks the network of lines a map draws, such as sidewalks, streets or trails. It finds the places where the lines do not join up, and [mends them](#fix-a-network-of-lines) when you ask. Ask it, for example, **Check the sidewalk network**. A card in its chat, such as **Network check: 19 problems in 39 lines**, counts five kinds of problem:

- **Ends that stop short:** a line ends within 3 m of another and does not reach it.
- **Crossings with no shared corner:** two lines cross and have no corner in common there, so no route turns from one to the other.
- **Ends on a line with no corner there:** a line ends on another that has no corner at that point. They look joined, and no route passes.
- **Lines drawn twice:** a line runs beside another all the way, within 1.5 m of it.
- **Parts cut off from the rest:** lines joined to each other and to nothing else.

The details of its `network-fixes` skill, in the [Skill Catalog](/skill-catalog/), show a drawing of each, as it is and mended.

It then selects those lines on the map for everyone in the dataflow ([An agent's selection](/interactions/#an-agent-s-selection)), and says which places are no mistake, such as a path that ends at a wall. A check changes no line. When the lines are coarse or run close together, name another distance, from 0.5 to 10 m: **Check it again with 5 meters**. [Checking a network of lines](https://github.com/urban-toolkit/curio/blob/main/docs/USAGE.md#checking-a-network-of-lines) says what the lines need, such as a column that gives each its own id.

A bridge over a street is no mistake. The check tells lines on different levels apart by the columns `bridge` and `tunnel`, and by OpenStreetMap's `layer` and `level`: such lines count as neither crossing nor drawn twice, and the reply says how many places that sets aside.

## Fix a network of lines

Ask the Network Fixer to fix what it found, such as **Fix them, but leave the paths that end at a wall**. Its fixes are edits in the list of the [Map Editor](/scenarios/#edit-features-on-a-map) that feeds the map, so everyone in the dataflow sees them there at once, and **Commit edits** runs the nodes below with them:

- **An end that stops short** moves onto the line it stops short of.
- **Two lines that cross with no shared corner** are both split there, and their parts meet at one corner.
- **A line that others end on** gets a corner where each of them ends.
- **A line drawn twice** loses one copy, and the lines that ended on it end on the other.
- **A part cut off from the rest** is joined to it, over at most five times the check's distance and never more than 25 m, or removed when the part is the mistake.

One request mends every place of the kinds you ask for, with those that come up as the lines change, in up to 250 fixes. When places are left to mend, the reply says how many and asks whether to go on. A place it cannot mend stays as it is, and the reply names its lines and says why. Say of a part cut off from the rest whether to join it or to remove it.

The card in its reply, such as **7 fixes in Sidewalk network, fixed**, has a row for each fix with an **Undo** of its own, then the lines it left as they are, with why. **Undo all** takes back every fix that is left. A fix that a later one builds on stays, and its row says what to undo first. In all, it removes at most a tenth of the network's length, or 3 lines when those are more: remove others yourself, in the Map Editor.

A map with no Map Editor above it needs one first, between it and the node that loads the lines, and a card in the chat then says so.

Ask it to save the network, such as **Save the fixed network**, and it turns on the Map Editor's [**Save output**](/data-catalog/#save-node-outputs-as-datasets). From the node's next run on, the network is in the Data Catalog, ready to add to any dataflow, and the card says whose catalog and by what name. [Fixing a network of lines](https://github.com/urban-toolkit/curio/blob/main/docs/USAGE.md#fixing-a-network-of-lines) says how to get it as a GeoJSON file.

## Evaluate what the dataflow made

The Evaluator, on a node or on the canvas, judges what a node or the dataflow made against its goal, and changes nothing. It tests first: it runs each node it judges as it is and at its widgets' ends, with checks on what each run makes, and backs each finding with what it tried and checked. It also reads the code, the outputs and the dashboard, and when your question is how a view looks, it sees charts, maps and the images nodes made, as the View Analyst does. Its tests are checks and tries:

- **Checks:** it checks all of a node's output as your canvas shows it: a column is there, its type, no empty values, values unique, within bounds or among a list, and the row count within bounds. Each check passes or fails, with how many rows fail it.
- **Tries:** it runs the code nodes it names on the server, as they are or with other values of their widgets, as a run of yours, and checks what they make; a chart or a map it names is not run, and it reads what the chart's or map's inputs hand it. A try writes no run and no dataset: the widgets keep their values, the saved outputs stay as they are, and what the nodes made is gone once the Evaluator has read it. It tries the dashboard's controls as the View Analyst does.

It answers in a short paragraph that starts with what it tested and what failed, then shows its report as a card under it: its verdict, followed by the card's own count of the problems and gaps its findings hold, such as **Mostly right: 2 problems, 1 gap**; each finding, a problem or a gap, with its evidence, such as the rows it read, a line of the code or the specification, or the picture it saw; the checks it ran on each node, each passed or failed, with the rows a failed check finds; and the values it tried, with what each node made at each value and whether its checks passed. **Run the checks again**, under the chat's newest report, runs the same checks and tries on what the dataflow makes now.

Everyone in the dataflow reads the report. A picture shows only to whoever asked. When a key you saved made the result and you do not own the dataflow, the rows a failed check finds are left out, and the card says so.

When the Node Builder or the Dataflow Builder writes a node's code, it can ask the Evaluator to check that code against the node's goal. Curio first runs that node's code once, on what its inputs show on your canvas, and keeps nothing; the check then judges what the node made, then its code. While that run goes on, the chat shows it with its time, and **Stop** ends the reply at once. A chart's or a map's spec is not run: the check reads it against the columns its inputs hand it. If Curio cannot read an input's output on the server yet, such as one never run or one made in your browser, nothing runs and the check judges the code alone.

## What agents work with

Agents build with Curio's own nodes, [functions](https://github.com/urban-toolkit/curio/blob/main/skills/node-functions/SKILL.md), catalogs and chips, as you do, and read what you made with them.

An agent uses only what you have. The code it writes reads your Data Catalog's datasets, runs the models you added and uses the keys you saved. A loader an agent builds adds to the dataflow each dataset Curio ships that its code reads, as **Add to project** does; a dataset of your own Data Catalog joins the dataflow only when you add it, or pick it on a Dataset Finder's card. It calls only the functions and imports only the modules its node gets. For any other model, the agent asks you to add it in the [Model Catalog](/model-catalog/).

An agent that writes code reads what the dataflow can use: its datasets and models, and the names of your Node code keys, never their values. When it writes a node's code, it also reads the node's template: its description, its starter and the functions its code can import.

An agent that reads the dataflow also sees how each node is set, such as a Data Pool's modes, a Simple View's image column, a Spatial Join's operation and each widget's value, and which nodes are tiles of the [dashboard](/dashboards/#pin-nodes). The Node Builder and the Dataflow Builder set these on the nodes they add, and change them on a node you have: ask, for example, to make a pool merge with AND, or to use *within* instead of *intersects*. The change's card names each setting as the node's own controls do, such as **Image column: overlay_url**, and the change sets the node as picking it there would. A new widget value leaves the node and the nodes below it out of date, and the agent tells you what comes next: with **View > Run stale nodes automatically** on, the tab that asked runs them again by itself, and otherwise they wait for a run.

An agent writing a node beside a [Map Editor](/scenarios/#edit-features-on-a-map) node reads its edits. Asked for a scenario of another project, the Dataflow Builder finds it in your [Scenario Catalog](/scenario-catalog/) and names it and its project for you to drag in.

A change an agent makes to a node's code is an entry named after the agent in the node's [Provenance](/provenance/) drawer, and a node an agent adds with its code starts with one. Open it to see when it was made and the code it left, and put that code back as you would a run's. The Node Builder and the Dataflow Builder read these histories, so you can ask either what changed in a node since a run.

<GuideFigure src="/media/ai-agents/agent-entry.webp" alt="The Node provenance drawer of a Python node named Years, with one entry, Node Builder" caption="The Provenance drawer of a Python node after the Node Builder changed its code: entry 1, named after the agent." :w="520" :h="190" />

## An agent at work

While an agent works on the dataflow, on a chat message, a task another agent hands it, a **Solve** or **Build & validate**, everyone with the dataflow open sees it as one more person ([Collaboration](/collaboration/#agents-in-the-dataflow)):

- The dock at the top of the canvas has a chip for it, which says who asked it, the nodes it is writing and the skills it is using, such as **Node Builder (asked by Ana), editing Map Editor, using map-edits**.
- Its cursor shows only while it drags on the canvas: a new node from its tile in the tool rail or a card in a catalog drawer, a node to a new place, or a card onto a node. Its other changes land with no cursor.
- Before it writes a node, it waits while someone else is in the node; after 30 seconds it gives up, and nothing changes. While it writes, the node shows its code or spec, or its **Widgets** tab for a widget's value, then goes back to the tab it showed.
- It does one thing at a time: a plan's nodes are dragged in one after another, then its connections land. When someone removes a node the plan joins meanwhile, the plan stops there, and its card says what was left undone.

Each change it makes is also a version in the dataflow's history, named after the agent and who asked it, such as **Node Builder, asked by Ana**.

### With the editors you invite

The editors you [invite](/collaboration/#invite-editors) work with the dataflow's agents as you do: they add and attach agents, chat and run **Solve**. You and every editor read and write the same chat of each attached agent, and a message someone else wrote shows their name above it. A reply shows in each of your tabs as it is written, and so does what Curio writes into a chat outside a message, such as a pick, the turns of a **Solve**, an **Undo** or a cleared chat, with no reload. A message waits its turn behind anyone's, only whoever sent a waiting message can withdraw it, and any of you can stop a reply. **Show run details** is each person's own. An editor's chats answer with your model and key, as your **API Settings** choose them, and name only the editor's own saved keys, never yours. An install an agent asks for in an editor's chat waits for you: its card reads **Waits for the dataflow's owner to review it**, and you review it in the same chat. Anyone else who opens the dataflow's link sees an agent at work in the dock, but not its badges or its chats.

When an editor's **Use this source** on a Dataset Finder's card picks a dataset the dataflow does not hold, a dataset of your own Data Catalog among them, it asks you to add it: the request waits in your Data Catalog drawer, naming the loader it is the source of, and your **Apply** adds the dataset and ends the loader's wait. **Apply** builds nothing: what builds the loader, such as the plan's **Resume**, is there once you applied, for you or an editor to press. While the dataflow has editors, an agent's run reads only the datasets you added to the dataflow yourself and those Curio ships. A node that reads any other is not run, and asks you for the dataset the same way, whether it is yours or an editor's: only your **Apply** adds it, so no editor's words in a goal or a task bring your data into the dataflow. An agent reads what another member's run printed only when the person it works for can read every dataset that run read; otherwise it reads the run's status and times.

## Skills

The [Skill Catalog](/skill-catalog/) lists every skill your agents can read, each a `SKILL.md` in the [Agent Skills format](https://agentskills.io/specification): the ones Curio ships, your own, published ones and those of packages, with what each tells an agent. This section is about an agent's own skills: how they reach its runs, and how you change them.

### How a skill reaches a run

- **Always on:** every call holds the core skills.
- **Handed for what a run writes:** a run that writes or checks a node is handed the skills that serve that kind of node, such as `map-edits` for a Map Editor node, and a run that reads the whole dataflow is handed those of its nodes and features, such as `scenarios` for a dataflow with scenario boxes. A chat on a node holds the skills of that kind of node, and a chat or a mode holds the procedures it follows from its first message, such as `reuse-first` in the Node Builder's chat or `views` in the View Analyst's and the Network Fixer's.
- **Loaded by the agent:** in chat, an agent lists its other skills by name and description, and loads one with its `skill.read` tool when a task matches it. A skill a chat loaded stays for the rest of its conversation.
- **Named by you:** type `/` at the start of a message to list the chat's skills, then pick one or keep typing its name, as in `/map-edits remove the two tallest towers`. The run gets the skill with your message, and the conversation keeps it.
- **Asked for in your words:** a skill can name words that hand it to a chat, and a message that holds one gets the skill the same way. `scenarios` comes with a message that says scenario, scenarios, what if or what-if, as in "What if the speed limit dropped to 20?", and `images` with one that says photo, image, frame or video, in the chat of an agent that holds it. A word counts whole and in any case, and only in what you type, never in a task one agent hands another.
- **With a view:** a chat on the canvas gets the skills of a node's view, such as `vega-lite-views` for a Vega-Lite chart, with its first look at the view or at an image of the node's output, its first read of that output or its first selection in the view, and the conversation keeps them.
- **For some agents:** a skill can name the categories of agents it is for, and only their runs are handed it: `vega-lite-views` and `autark-views` go to the agents that read and check views, the View Analyst, the Evaluator and the Network Fixer. Any agent that holds such a skill lists it, so its chat can load it.

With **Show run details**, a line under each chat reply says what its run used: the skills it held or loaded, apart from the core skills, its time and tokens, and the tools it called, as in **skills reuse-first, data-sources · 14s · 38.3k tokens (36,104 in, 2,211 out) · tools dataflow.read, catalog.search**. Hover a skill's name to see how the run got it: handed for the chat's node or instruction, named with `/` in the message, handed for words in the message, kept from earlier in the chat, or loaded for this reply.

### Add and remove skills

**View details**, on an agent's card in the Agent Catalog or beside it in the Tools panel's **Agent Catalog** dropdown, opens the agent's details. Their **Skills** section lists the skills the agent holds:

- **Add skill** gives the agent one of the skills it does not hold, which then reads **Added by you**.
- **Remove** takes a skill away.
- **Restore**, once you have changed the list, brings back the skills the agent ships with.

Click a skill's name to open its details from the Skill Catalog over the agent's.

A change is for your account: it covers every project from the agent's next run, its chat and its modes alike. The core skills read **Every call**. A skill that the agent's chat instruction, one of its modes or a call another agent asks it for holds as its own reads **Always in chat**, **Always for** and the mode's name, or **Always when another agent asks**: the Dataset Finder's `catalogs` reads **Always for Find datasets**. Those have no **Remove**. A guest on a hosted Curio sees an agent's skills and changes none.

To write a skill of your own, and an agent that reads it, see [Add skills and agents](/skills-and-agents/).

## In chat, tools, modes and skills

Curio describes what an agent does and knows in four words:

- **In chat:** what you can ask an agent where you dropped it.
- **Tools:** the actions an agent takes during a chat, such as reading the dataflow, searching the web, adding a node or asking to install a package. A change to your dataflow lands at once, as your own edit does, and you can undo it from the chat; an install waits for your review. [Agent tools](https://github.com/urban-toolkit/curio/blob/main/docs/AGENT-TOOLS.md) lists every tool and the agents that use it.
- **Modes:** what another agent, Solve or the agent itself can ask it to do. A mode runs as a separate call with no tools, on evidence Curio gathers for it. You never chat with a mode.
- **Skills:** what tells an agent how to do a specific task, such as writing a Map Editor node's edits. See [Skills](#skills).

| Agent | In chat | Tools | Modes (who asks) | Skills |
|---|---|---|---|---|
| **Researcher** | Explains a node or the dataflow, diagnoses errors, helps define what to build, answers web questions as notes, checks facts | Read the dataflow, a node's code and a node's last run; search and read the web; place notes as [Note nodes](/dataflows/#notes); propose a notes package | Notes from search results (Dataflow Builder); Check a fact (Node Builder, Dataset Finder, Dataflow Builder) | The feature skills, loaded in chat when a task needs one; `reuse-first`, `fact-checking` and `research-notes` from its chat's first message, and each mode is handed its own |
| **Node Builder** | Builds a node, rewrites a node's content, changes a node's settings, suggests nodes for a connection, finds or writes node types | Read the dataflow, a node's code, its last run and its history; search the Data and Model Catalogs; add a node, write a node's content or change its settings; propose a package install or a package draft | Write a node's content (Node Builder, Dataflow Builder, Solve); Recommend packages (Dataflow Builder); Write a package (Node Builder, Researcher, Dataflow Builder) | The feature skills, loaded in chat; `reuse-first` and `data-sources` from its chat's first message; its modes are handed those of what they write and their own |
| **Dataflow Builder** | Plans a whole dataflow a plan at a time, then solves its nodes | Read the dataflow, a node's code, runs and node histories; search the Scenario Catalog; make a plan, add a node, change a node's settings or duplicate a scenario; propose a package draft; read worked examples | None | The feature skills, `reuse-first` and `data-sources`, loaded in chat |
| **Dataset Finder** | Finds datasets in the Data Catalog and in portals | Search the catalog and portals; propose a download | Find datasets (Node Builder, Dataflow Builder, Solve) | `catalogs` and `data-sources`, loaded in chat; `catalogs` handed to Find datasets |
| **Evaluator** | Judges what a node or the dataflow made against its goal by testing it first: it runs each node it judges as it is and at its widgets' ends, with checks on what it makes, and backs each finding with what it tried, checked, read and saw. Advice only: it changes nothing | Read the dataflow, a node's code, its last run and its output; see a chart or map as your tab draws it; see an image a node made; check a node's output; read the dashboard and try its controls; try other values, which runs nodes on the server and keeps nothing | Check generated node content against its goal (Node Builder, Dataflow Builder): Curio first runs the node's code once, on what its inputs show on your canvas, keeping nothing, and the check judges what it made and the code; a chart's or a map's spec is not run | `evaluation` from its chat's first message; a chart's or a map's skills, `vega-lite-views` or `autark-views` among them, from the first message of a chat on that node, or on the canvas with its first look at the node or at an image of its output, or read of its output; the other feature skills it names, loaded in chat |
| **View Analyst** | Looks at what the dataflow made: reads outputs, sees charts and maps and selects in them for everyone, and reads, changes and tries the dashboard | Read the dataflow, a node's code, its last run and its output; see a chart or a map as your tab shows it, and select in it; see an image a node made; read the dashboard, change it and try its controls | None | `views` from its chat's first message; a chart's or a map's skills, `vega-lite-views` or `autark-views` among them, from the first message of a chat on that node, or on the canvas with its first look at the node or at an image of its output, read of its output or selection in it; the other feature skills it names, loaded in chat |
| **Network Fixer** | Checks, mends and saves the network of lines a map draws, such as sidewalks, streets or trails: finds where its lines do not join up, selects them for everyone, and fixes them when you ask | Read the dataflow, a node's code, its last run and its output; check a network of lines, and fix or save it; see a chart or a map as your tab shows it, and select in it | None | `views` and `network-fixes` from its chat's first message; a map's skills, `autark-views` among them, from the first message of a chat on that node, or on the canvas with its first look at the node, read of its output or selection in it; the other feature skills it names, loaded in chat |

### How an agent picks what to run

Every call to the model is the shared preamble, the skills the call holds and one instruction. A message you type goes to the agent's chat instruction, and in that same call the model decides what you asked for and which tools to use. A mode runs only when something asks for it, as a separate call.

For example, you ask the Node Builder on a node to "turn this into a bar chart":

1. Your message goes to the Node Builder's chat, which reads the node and asks for its content mode.
2. The content mode writes the chart in a separate call, with no tools, from the node and what feeds it.
3. Curio writes the chart into the node, for everyone in the dataflow, and the chat shows the change with its **Undo**.

The [Agent Catalog reference](https://github.com/urban-toolkit/curio/blob/main/docs/AGENT-CATALOG.md#the-agents) lists every agent's prompts, walks through more examples, and describes the helpers that only have modes.
