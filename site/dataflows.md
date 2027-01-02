---
title: "Dataflows and nodes"
description: "The canvas and its notebook view, the built-in nodes, how to connect them, and how to run a dataflow."
group: using
order: 10
card: { poster: /media/dataflows/build.webp, alt: "A Data Loading node connected to a Data Transformation node" }
deeper:
  - { doc: docs/ARCHITECTURE.md, anchor: execution-pipeline, label: "What happens when a node runs" }
  - { doc: docs/USAGE.md, anchor: running-a-dataflow, label: "What runs again, and what an opened dataflow shows" }
  - { doc: docs/examples/02-vega-lite-spatial-density.md, label: "Example: one table feeding several views" }
  - { doc: docs/examples/04-vega-lite-multi-flow-dashboard.md, label: "Example: joining flows in nodes with two inputs" }
  - { doc: docs/examples/26-several-inputs.md, label: "Example: several inputs in every node kind that takes them" }
  - { doc: docs/USAGE.md, anchor: notes, label: "Notes" }
  - { doc: docs/USAGE.md, anchor: notebook-view, label: "The notebook view" }
  - { doc: docs/USAGE.md, anchor: keys-for-node-code, label: "Keys for node code" }
  - { doc: docs/USAGE.md, anchor: spatial-join-node, label: "The Spatial Join node" }
  - { doc: docs/examples/25-spatial-join-operations.md, label: "Example: every Spatial Join operation" }
---

# Dataflows and nodes

A dataflow is a set of nodes on a canvas, joined by connections. Each node does one step, such as loading data, running Python or drawing a chart, and passes its result to the nodes connected after it.

## The canvas and the palette

Drag a node from the **Built-in** column on the left onto the canvas; hover over an icon to see its name. Below that column, the **Node Catalog**, **Data Catalog** and **Agent Catalog** dropdowns hold your [packages](/node-catalog/), [datasets](/data-catalog/) and [AI agents](/ai-agents/). A dataset dropped on the canvas becomes a Data Loading node with its code already written.

Click the title at the top to rename the dataflow. A new dataflow reads **Unsaved** in the top bar until you save it: click that, or choose **File > Save dataflow**. Once it is saved, Curio keeps each change as it is made, and the top bar reads **Saved** once the server has every change, **Saving...** while some are on their way, and **Offline** while Curio cannot reach the server. Leaving the dataflow asks first only while it holds changes that are not kept. **File > Save dataflow** also saves the outputs the dataflow keeps, and is a version in its [history](/provenance/).

<LoopVideo src="/media/dataflows/canvas.mp4" poster="/media/dataflows/canvas.webp" label="A new, empty dataflow: the tiles of the built-in node rail are pointed out one by one, and the File menu opens." :w="1280" :h="768" />

<TryIt path="/dataflow/new" label="Start a new dataflow" />

## Kinds of nodes

- **Data Loading** brings data in with Python, and can read values from the nodes connected to it. It opens on its **Data** box: drop a file or a Data Catalog dataset there, or click **Choose file**, and its code, on the **Code** tab, loads it.
- **Python Computation** runs Python on its inputs, which arrive as `input_0`, `input_1` and so on, one per input circle, and passes on what the code returns.
- **JS Computation** does the same in JavaScript.
- **Data Summary** reports a table's column types, missing values and statistics.
- **Data Pool** shows each input as a table on a tab of its own, and each frame or raster of an input that holds several, such as a Python tuple, list or dict, or the tables an Autark node hands on, as a tab too. It feeds them to the nodes after it, a raster as it came, marking the rows selected in the views [linked](/interactions/) to it.
- **Spatial Join** pairs the rows of two inputs whose shapes meet, as its **Operation** says: intersects, within, contains, touches, overlaps, crosses or nearest. Its **Output** is **pairs**, one row per pair, or **counts**, its second input's rows, each with a count of its pairs. It opens on these two controls, and its code, on the **Code** tab, is the call of `spatial_join` they set.
- **Data Export** writes its input to a file with Python: a table as CSV, a GeoDataFrame as GeoJSON, a raster as GeoTIFF and other values as JSON. A GeoDataFrame whose **File name** ends in `.pmtiles`, such as `streets.pmtiles`, becomes vector map tiles for other map tools and web pages. A multi-part dataset, or several results that hold a table or a raster, becomes one `.zip` with a file per part, named after the part, and a `bundle.json`: the same zip the [Data Catalog](/data-catalog/)'s **Export** gives. It opens on its **File name** and its **Download** button, which saves the file; when its input holds several parts, its **Part** dropdown picks one to save alone. Its code is on the **Code** tab.
- **Map Editor** adds, changes and removes the features of a map's layers, on the map (see [Scenarios](/scenarios/#edit-features-on-a-map)).
- **Vega-Lite**, **Autark** and **Simple View** draw [charts, maps, tables and images](/visualization/).
- **Note** holds a title and a short text that explain a part of the dataflow (see [Notes](#notes)).

Code runs on the Curio server, not in your browser.

## Connecting nodes

Drag from an output (on a node's right edge) to an input (on another node's left edge). Curio refuses a connection between types that do not fit, and one that would make a loop. An output can feed many nodes. A node that takes several inputs, such as Python Computation, Data Pool, Simple View, Vega-Lite or Autark, shows a new empty input circle below each one you connect; in code and specs, each input is a chip or its name, `input_0` for the first circle, `input_1` for the second, and so on. The handle on top of views and Data Pools is for [interaction edges](/interactions/). To remove a connection, click it and press Delete or Backspace; deleting a node also removes its connections.

## Running a dataflow

Press **Run this node**, the play button at the left of a node's header, or select the node and press Ctrl+Enter (Cmd+Enter on a Mac), which also works inside its editor. Upstream nodes that have not run successfully, or whose code has changed, run first. The node then reads **Done** or **Error**; a code node prints its output below its editor, and offers to install a Python library it is missing.

The **Run all nodes** button, at the bottom of the left column, runs the whole dataflow in order and turns into a stop button while it runs. When a node fails, the nodes after it do not run, and each says that the node feeding it failed; the rest of the dataflow still runs.

A saved dataflow opens with each node's last result, whoever ran it, and the charts and maps drawn from those results; nothing runs. A node that changed since it ran shows that result without the check mark on its icon. **Run all nodes** and **Run this node** use a code node's last result again while nothing that made it has changed. When the code reads what can change by itself, such as a web API, hold Shift as you click **Run this node**: the code runs again.

<LoopVideo src="/media/dataflows/build.mp4" poster="/media/dataflows/build.webp" label="A dataset dragged onto the canvas becomes a Data Loading node, which is connected to a Data Transformation node, run with the play button and saved." :w="1280" :h="768" />

## Inside a node

A node's header starts with **Run this node** and the node's icon. Beside them are its name and, under it, what the node is, whatever you call it: its kind and the package it comes from, such as "Donuts · Vega-Lite". Point at that line to read what the node does. At the right, a word says how its last run went: **Done**, **Running**, **Error**, or **Stale** when something its result was made from has changed since.

While the pointer is over a node, or the node is selected, its buttons take that word's place: a pencil that renames the node, its tabs (**Code**, **Widgets**, **Grammar** and **Output**, as the node has them), **Minimize**, the node's menu (**...**) and, in red, **Delete node**. A click anywhere else on the header selects the node. Code and specs sit in a gray box, and a code node prints its output below its code. In **Widgets**, you add the node's controls, such as a slider or a date (see [Widgets and selections](/widgets/)).

The node's menu opens from **...** or with a right-click on the header:

- **Run this node**, **Rename**, **Node settings**, for [making a reusable node](/authoring-nodes/), and **About**, which describes the node.
- **Show in Node Catalog** marks the node in the palette it comes from. It reads **Show in Model Catalog** for a model's node, and **Show in Built-in nodes** for one of Curio's own.
- **Provenance** opens the node's [past runs](/provenance/) in a drawer.
- **Save output** keeps what the node returns in your [Data Catalog](/data-catalog/#save-node-outputs-as-datasets) each time it runs.
- **Pin to dashboard** puts the node on the dataflow's [dashboard](/dashboards/).
- **Minimize** folds the node, and **Delete node** removes it. After a delete, a message offers **Undo**, which brings the node back with its connections and its result.

On a narrow node, the menu also has the buttons its header has no room for.

The name starts as the node's kind, such as Python Computation, and it is what the node is called everywhere: in scenario boxes, input chips, its computed dataset and the saved dataflow. A minimized node is a chip with its icon and its name, which opens again with a click. The name wraps onto the chip's lines, and a hover shows a long one whole. Drag the chip's bottom-right corner to resize the chip alone: a larger chip shows more of the name, and the node opens back at its own size. **View > Minimize Nodes** folds them all, and **View > Expand Nodes** opens them again. Drag a node's bottom-right corner to resize it, and double-click a node where you would drag it, such as its header, to zoom the view onto it. For someone who watches the dataflow, nodes keep their names and sizes and have no **Delete node**.

Above the code or spec, one row lists every chip the node can use, and above code the functions it can call, in categories that start closed: **Inputs**, **Functions**, **Scenarios**, **Widgets** and **Selections**. Click a category to list its chips, then drag a chip's tag into the code or spec, or click the tag to put the chip at the cursor. A click on a function writes its call at the cursor, with its import line when the code lacks it (see [The chips above the spec](/scenarios/#the-chips-above-the-spec)).

## Zoom out

Zoom out past 50%, and each node becomes a summary. Its text and its icon keep one size on the screen, so you can read a large dataflow as a whole. The farther out you go, the less a node shows: its icon and its name stay last.

- **Most nodes** show their icon, their name and kind, what they do, or their first settings and what they give, and how their last run went, with one large **Run this node**.
- **A node that loads data** shows the type of its data, the dataset and where it is from.
- **Charts, maps, tables and images** stay in sight with their name above them, and you can still brush, pick and pan in them.
- **A note** shows its heading and its first lines, and **a minimized node** its icon.

The icon says how the last run went at every zoom: a check, a clock for a stale result, a cross for an error. Click a summary, or the name above a chart, to select the node. Drag it to move the node, double-click it to zoom onto the node, and right-click it for the node's menu.

## Notes

A **Note** node explains a part of the dataflow: a title and a short text on one of six colors. It has no inputs or outputs, and a run skips it.

1. Drag **Note** from the palette onto the canvas. A new note opens on its form.
2. Write its **Title** and **Text**, pick its **Color**, and click **Save**.
3. To change it, click **Edit** on the note.

The text is simple markdown: `#` headings, `-` lists, `**bold**`, `*italics*`, `` `code` `` and links. Only an `https` link is a link, and it opens in a new tab. On the dashboard and on a dataflow you watch, a note shows its text and cannot be edited. The [Researcher](/ai-agents/) answers questions from the web with notes: the question on a yellow one, then each answer on a green one with its sources.

## Notebook view

The **Canvas | Notebook** switch, at the right of the top bar beside **Monitor**, shows the same dataflow as a column of cells across the page, like a Jupyter notebook, and the page scrolls. Each cell is followed by the cells it feeds, the most recently connected first, before the next cell that reads from nothing: the order **File > Export as notebook** writes.

A cell grows with its code and its output, and has a node's header, tabs and menu, without **Delete node** or **Minimize**. A code cell shows its output below its code; a Vega-Lite or Autark cell shows its spec above its chart or map. Connections run in the bar to the right of the cells, where each cell has its inputs as dots at the top, its interaction dot halfway down, with each view's dot of an Autark node of several views under it, and its output at the bottom. Hover over a dot to see what feeds it; selecting a cell outlines it and darkens its connections.

Nodes and connections are added and removed on the canvas: the notebook view has no column of nodes on its left, its dots do not connect, and Delete removes neither a cell nor a connection there. In it, you edit and run a cell's code; **Run all** sits at the top right of the page. The view changes nothing in the dataflow, so **Canvas** shows it as it was laid out. The address carries the view (`?view=notebook`), so a reload, or the address copied from the browser, opens the notebook view again.

## Use an API key in node code

Node code that calls an API with a key reads the key by name, from a **Node code** key saved in **API Settings**.

1. **Get the key** from the API's provider.
2. **Open API Settings** from the top bar. On the canvas and the dashboard it opens as a drawer on the right; on the Projects and catalog pages it opens the settings page.
3. On the **API keys** tab, click **+** (**Add configuration**) at the end of the table's header.
4. In **Kind**, choose **Another API, for node code**.
5. Type a **Name**, such as `census`, and the **Host**, such as `api.census.gov`. In **Sent as**, keep **in the code (default)**, or choose **as a query parameter** or **as an HTTP header** and type the **Parameter name** or **Header name**.
6. Paste the **Key** and click **Save key**. The key's row shows **Key saved** under its name, and its **Details** show the host and how the key is sent.

Then read the key in the node's code by its name:

```python
api_key = curio_secret("census")
```

`curio_secret` is one of the functions Curio gives node code, listed with their arguments in [Functions node code calls](https://github.com/urban-toolkit/curio/blob/main/skills/node-functions/SKILL.md).

The key reaches the node only while it runs, and it never appears in the saved dataflow, in an agent's changes, in the chat or in the run log. A node that names a key you have not saved fails with a message naming it. When you paste code that holds a key, a bar above the editor offers **Save as API key**, which opens the same form with the host filled in; an agent's Solve that reaches an API without a saved key offers **Add key for** the host. On a server started with `--deploy`, guest accounts cannot save a key.
