---
title: "Linked views"
description: "Select in one chart or map and see the selection everywhere it is linked."
group: using
order: 40
card: { poster: /media/interactions/interaction-edge.webp, alt: "A Data Pool linked to a Vega-Lite chart" }
deeper:
  - { doc: docs/examples/09-heterogeneous-data-linked-views.md, label: "Example: a map and a scatter linked directly" }
  - { doc: docs/examples/07-autark-gpu-shader.md, label: "Example: brushing a histogram to light up roads on a map" }
  - { doc: docs/examples/38-autark-solstice-sun-two-cities.md, label: "Example: histograms linked to their maps in one Autark node" }
  - { doc: docs/USAGE.md, anchor: vega-lite-node, label: "The Vega-Lite node" }
  - { doc: docs/USAGE.md, anchor: linking-charts, label: "Linking charts, and a video's player" }
  - { doc: docs/USAGE.md, anchor: an-agents-selection, label: "An agent's selection" }
  - { doc: docs/README.md, anchor: examples, label: "Example gallery" }
---

# Linked views

Linked views respond to each other: select marks in one chart or map, and the matching rows light up in the views linked to it. In Curio, an interaction edge links two views and carries selections between them, never data.

## How linking works

Draw an interaction edge between two views, and a selection in either marks the matching rows of the other: the receiving view sets a column called `interacted` to `"1"` on the selected rows and `"0"` on the rest, and highlights them without drawing again. A Vega-Lite chart and an Autark map link as easily as two charts. In the "Heterogeneous data + linked views" example, brushing the scatter highlights the matching tracts on the map, and a tract picked on the map lights its point in the scatter.

Link the views through a Data Pool instead when a Simple View shows the selection, when selections are combined with Merge (AND) or Merge (OR), when a Vega-Lite chart marks its own selection in `interacted`, or when three or more views share one selection. The pool's output feeds each view, and each view has an interaction edge to the pool.

Removing an interaction edge, or a node at either end, removes the highlight it gave.

<MediaTodo kind="clip" source="tour:interaction" caption="Hovering the bars of a Vega-Lite chart linked to a Data Pool turns each hovered bar red, as the selection is written back into the data." />

## Making an interaction edge

Vega-Lite, Autark, Simple View and Data Pool nodes each have a handle on their top edge. Drag from one view's top handle to another view's, or to a Data Pool's: the interaction edge is drawn in red, with arrows at both ends. A top handle connects only to another top handle, and interaction edges do not change the order in which nodes run. Two Simple Views can't be linked to each other, since neither shows the other's selection.

A typical linked dataflow, like the "Heterogeneous data + linked views" example, prepares its data, feeds it to two views, and links the two with one interaction edge.

<GuideFigure src="/media/interactions/interaction-edge.webp" alt="A Data Pool and a Vega-Lite chart joined by a data connection and an interaction edge" caption="A Data Pool and a Vega-Lite chart joined twice: a grey data connection between their side handles and a red interaction edge between their top handles." :w="1280" :h="768" />

## Which views take part

- **Vega-Lite** sends the selections declared in its specification's `params`: a point, such as `{"name": "pick", "select": "point"}`, or an interval brush. To show linked selections, read the `interacted` column in the specification, for example `"color": {"condition": {"test": "datum.interacted === '1'", "value": "red"}, "value": "grey"}`, and to show its own selection, the selection's name, for example `{"param": "brush", "empty": false, "value": "red"}`. On a `geoshape` map, use a point selection: a brush there selects nothing in the views linked to it.
- **Autark** sends picks on the map layer marked `"isPick": true`, made by double-clicking a feature, and brushes on a plot. It highlights linked selections in its maps and plots on its own. A node of [several views](/visualization/#several-views) has a dot of its own for each view with an `id`, beside the node's own dot, in the order of its panes; hovering one names the view and outlines its pane. An edge on a view's dot sends that view's selections alone and brings selections to that view alone, which the node's `links` carry on to the views they join. An edge on the node's own dot sends every view's selections and reaches every view.
- **Simple View** sends a row when you click one of its image cards, and outlines in red the cards of the rows a Data Pool marks. While a video or a recording plays in one of its cards, it also sends where the player stands (see [Follow a video as it plays](#follow-a-video-as-it-plays)).

Views can also be linked inside a single node: a Vega-Lite specification with several views can connect them through its own `params`, and an Autark specification links a plot to a layer of a map through its `links`.

## Follow a video as it plays

A Simple View's player is a selection too, on `t_s`, the time in seconds. Draw an interaction edge from the Simple View to a chart or a map: while a video or a recording plays in one of its cards, the view at the other end marks the rows whose `t_s` lies between the file's start and where the player stands, such as a walk's points up to where the walker is. On an Autark map, the rows light up on its layer marked `"isPick": true`, and a Vega-Lite chart shows them through `interacted`, as for any linked selection.

The marks follow the player as it plays and when you seek, and stay where it stands when you pause. They go when another card plays, when the Simple View's rows change, or when the edge or either node is removed. Nothing is drawn again, and no node runs.

`t_s` is the time in the video, as **Sample Video Frames** writes it for each frame and **Split Audio** for each window. A table that holds clock times gets its `t_s` in a Python node before it is linked. A file cut from a longer one, such as the overlay of [Track Objects](/model-catalog/#run-a-model-in-a-dataflow) or a block of [Split Video](/data-catalog/#collections), holds where it starts in its own `t_s`, so the rows its player marks are in the longer file's time.

## An agent's selection

Ask the [View Analyst](/ai-agents/#look-at-what-the-dataflow-made) to select rows in a Vega-Lite chart or in an Autark map or plot, such as **Select the 20 tallest buildings in the chart**, and it selects them for everyone in the dataflow. The view needs a key field, which names its rows: a point selection over `fields` in a Vega-Lite chart, such as `"select": {"type": "point", "fields": ["building_id"]}`, or `selectFields` on a layer of an Autark map or on an Autark plot. Its chat shows the change, such as **Selected 20 buildings in Building heights**, with **Undo**. The [Network Fixer](/ai-agents/#check-a-network-of-lines) selects the lines of the places it finds the same way.

The selection belongs to the dataflow: every tab shows it in that view as the view's own, over the rows the view holds in that tab, and so does a tab opened later. The views linked to it light the same rows. A badge below the view says who made it, who asked, and how many of its values the view holds in your tab, such as **View Analyst, asked by Ana: 20 buildings, 15 here**.

- A click or a brush of your own replaces it in your tab alone, and the badge then offers **Show**, which brings it back.
- **Clear**, on the badge, takes it off the view for everyone. A watcher's badge has no **Clear**, and Ctrl+Z does not bring a cleared selection back.
- After **Undo** or **Clear**, each tab's view goes back to the selection it showed before.
- The view's [selection tags](/widgets/#hand-a-node-what-you-selected) take its ids once, in the tab of the person who asked, and the nodes that read them need a new run.
- A view that loses its key field shows none, and its badge says so. A dataflow you make, import, save as a copy or duplicate starts with none, and the dashboard page shows none.
