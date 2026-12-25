---
title: "Quick start"
description: "Build a first dataflow in the hosted instance: make a small table and chart it with Vega-Lite."
group: getting-started
order: 20
card: { poster: /media/quick-start/quickstart-chart.webp, alt: "A Data Loading node feeding a Vega-Lite bar chart" }
app: /
deeper:
  - { doc: docs/QUICK-START.md, label: "Quick start tutorial" }
  - { doc: docs/USAGE.md, anchor: vega-lite-node, label: "The Vega-Lite node" }
  - { doc: docs/DATA-CATALOG.md, label: "Data Catalog guide" }
---

# Quick start

This page builds a first dataflow in the hosted instance: a small table made in a **Data Loading** node, drawn as a bar chart by a **Vega-Lite** node. It takes a few minutes and needs nothing installed. If you run Curio on your own computer instead (see [Install](/install/)), skip the sign-in step; the rest is the same.

## Sign in

Open the hosted instance and choose **Create account** on the sign-in page. A name, a username and a password are enough; the email is optional. A new account opens on the **Projects** page, which lists Curio's example dataflows for you to open and copy.

<TryIt path="/auth/signup" label="Create an account" />

**Continue as Guest** lets you look around without an account. A guest cannot save dataflows, but what they change in an example, a new dataflow once they add an agent or a dataset to it, and the datasets they import or download stay theirs alone until they sign out or the server restarts. **Create an account**, in the message at the top of an example, takes the guest's changes to it along.

<LoopVideo src="/media/quick-start/signup.mp4" poster="/media/quick-start/signup.webp" label="The Create an account form is filled in with a name, a username and a password, and the new account lands on its Projects page." :w="1280" :h="768" />

## Create a dataflow

On the **Projects** page, click **+ New Dataflow**. The canvas opens with the built-in nodes in the rail on the left (hover a tile to see its name) and the top bar along the top: the **File**, **View** and **Share** menus, the save state, and a button for each catalog. Click the dataflow's name at the top to rename it.

<LoopVideo src="/media/dataflows/canvas.mp4" poster="/media/dataflows/canvas.webp" label="A new, empty dataflow: the tiles of the built-in node rail are pointed out one by one, and the File menu opens." :w="1280" :h="768" />

## Load a small dataset

Drag the **Data Loading** tile onto the canvas. The node opens on its **Data** box; click its **Code** tab and replace the code with this Python, which builds a small table and returns it to the next node.

```python
import pandas as pd

d = {'a': ["A", "B", "C", "D", "E", "F", "G", "H", "I"], 'b': [28, 55, 43, 91, 81, 53, 19, 87, 52]}
df = pd.DataFrame(data=d)

return df
```

Click **Run this node**, the orange play button at the left of the node's header, or press Ctrl+Enter (Cmd+Enter on a Mac) while you edit it. The node shows **Done** when the run succeeds and **Error** when it fails.

<GuideFigure src="/media/quick-start/data-loading.webp" alt="A Data Loading node with the table code" caption="A Data Loading node holds the table code, with the play button at the left of its header and Done after its run." :w="1280" :h="768" />

## Chart it with Vega-Lite

Drag the **Vega-Lite** tile onto the canvas, then drag from the handle on the right edge of the Data Loading node to the handle on the left edge of the Vega-Lite node to connect them. The Vega-Lite node opens on its grammar editor. It may already hold a starter chart picked from the table's columns; replace it with this spec:

```json
{
  "mark": "bar",
  "encoding": {
    "x": {"field": "a", "type": "nominal", "axis": {"labelAngle": 0}},
    "y": {"field": "b", "type": "quantitative", "stack": null}
  }
}
```

Click **Run this node** on the Vega-Lite node, and the chart appears in the node with one bar per letter. Running a node first runs any node upstream of it that has not run yet or whose code changed, and **Run all nodes**, at the bottom of the rail, runs the whole dataflow.

<LoopVideo src="/media/quick-start/quickstart-chart.mp4" poster="/media/quick-start/quickstart-chart.webp" label="The Data Loading node is connected to a new Vega-Lite node, the bar chart spec is pasted into its grammar editor, and pressing play draws one bar per letter." :w="1280" :h="768" />

## Save it and bring your own data

Save with **File > Save dataflow**, or click the save state next to the **Share** menu, which reads **Saved** once everything on the canvas is saved. After the first save, Curio also saves your changes automatically as you work. **File > Save dataflow as** downloads the dataflow as a file, which **File > Load dataflow** opens as a new dataflow.

To chart a file of your own, drop a CSV, GeoJSON or other supported file on a fresh Data Loading node's **Data** box, or click **Choose file** there and pick it: Curio adds it to your Data Catalog and the node loads it. A dataset already in the Data Catalog can be dragged from the rail's **Data Catalog** list onto the canvas instead. [Data Catalog](/data-catalog/) covers datasets in depth, and [Charts and maps](/visualization/) covers what Vega-Lite and Autark can draw.

<LoopVideo src="/media/data-catalog/datacatalog.mp4" poster="/media/data-catalog/datacatalog.webp" label="Browse Data Catalog + opens the Data Catalog drawer, Add to project puts a dataset into the dataflow, and the dataset then appears in the rail&#x27;s Data Catalog list." :w="1280" :h="768" />
