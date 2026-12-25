---
title: "Projects and files"
description: "Your projects, Curio's examples, saving and loading dataflows, and Jupyter notebooks."
group: using
order: 20
card: { poster: /media/projects-and-files/examples.webp, alt: "The Projects page with example dataflows" }
app: /projects
deeper:
  - { doc: docs/README.md, anchor: examples, label: "Example gallery" }
  - { doc: docs/USAGE.md, anchor: finding-a-dataflow, label: "Finding a dataflow: the rail's filters and tags" }
  - { doc: docs/TRILL-SPEC.md, label: "The saved dataflow format" }
  - { doc: docs/USAGE.md, label: "Running Curio yourself, with or without the examples" }
---

# Projects and files

Every dataflow you save is a project, listed on the projects page beside the examples that come with Curio. There you open, rename, copy and delete projects and import Jupyter notebooks, while the canvas's **File** menu saves a dataflow to a file on your computer and loads one back.

## The projects page

**+ New Dataflow** opens an empty canvas, which becomes a project the first time you save it. The **Search projects…** box filters the list by name, the sort menu orders it by recent activity, name or creation date, and **Grid** and **List** switch the layout. Each card shows a thumbnail of the dataflow and a revision number that goes up as the dataflow changes.

The rail on the left filters the list: **By user** (**Curio**, whose dataflows ship with it, and you), **By source** (the Use cases, Examples and Tests that ship with Curio), **Tags**, **Data type**, **City**, **Topic** and **Complexity**. Tags name the tools a dataflow uses, such as Autark, Vega-Lite, GeoPandas or GPU compute, and **SCOUT** when it uses a SCOUT node, model or dataset. Curio sets them from the dataflow's nodes, code, models and datasets, and from what its [packages declare](/packages/#icons-tags-and-data-types), as the dataflow changes; add your own with **+ Category** under the dataflow's title on the canvas.

Double-click a card to open it, or click it once to see its details, with **Open dataflow**, **Rename**, **Duplicate** and **Delete**; right-clicking a card offers the same actions. **Duplicate** adds a copy, its results and datasets included, with "(copy)" after its name, and **Delete** asks you to confirm, then deletes the project permanently. A card that says **By Curio** offers **Open dataflow** and **Copy to my account** (see [The examples](#the-examples)). From the canvas, **File > Go to projects** or the Curio logo brings you back here.

Saving needs an account: on a server with sign-in, a guest can open dataflows but not save or duplicate them. On a hosted Curio, what a guest changes in an example, and a new dataflow once the guest adds an agent or a dataset to it, are kept for that guest alone until they sign out or the server restarts. The projects page lists those new dataflows first, marked **Kept for this visit**. To keep what they changed in an example, a guest presses **Create an account** in the message at the top of its canvas. Once they have signed up, or signed in from there, Curio copies the example to the account, with the changes and their results, and opens the copy.

<LoopVideo src="/media/projects-and-files/projects.mp4" poster="/media/projects-and-files/projects.webp" label="The projects page, with the search box, the switch between grid and list views, and the Import Jupyter notebook button." :w="1280" :h="768" />

## The examples

The example gallery, with dataflows such as "Vega-Lite chained transforms" and "Autark PBF loading", belongs to an account named Curio, and everyone opens the same ones. On the hosted Curio each opens with its results.

With an account, you can run an example and change its code and widgets. That stays in your own tab: nobody else sees it, and it is gone once you close or reload the page. To keep a change, to add or move nodes, or to work with agents, copy the example to your account:

- on the canvas, press **Copy to my account** in the message at the top. The copy opens in place of the example, with the changes you made and their results;
- on the projects page, choose **Copy to my account** in the example's details or its right-click menu.

The copy is a project like any other: edit, rename, share or delete it.

On your own computer, the examples come from starting Curio with `--with-examples`, which the Docker image does (see [Install](/install/)). Such a start also downloads the models that the examples run, about 4 GB the first time, while Curio is already open. Without Docker, they go to `~/.curio/model-weights`, one folder for all your clones and installs. An example opens there without results until you run it, and with them from then on.

<GuideFigure src="/media/projects-and-files/examples.webp" alt="The Projects page with example dataflows" caption="A brand-new account&#x27;s projects page, with Curio&#x27;s examples ready to open." :w="1280" :h="768" />

## Saving to a file and loading one

**File > Save dataflow as** downloads the open dataflow as a `.json` file named after it. The file holds the nodes, their code and specifications, and the connections, but not their results or the [version history](/provenance/), so its nodes need to run again once it is loaded.

**File > Load dataflow** reads such a file and opens it as a new dataflow, asking first when the open dataflow has unsaved changes. Saving it adds it to your projects under its own name, and the dataflow that was open stays as it was. Curio installs the node packages the dataflow uses that you are missing; for a very large package, it puts an install button on the nodes that need it instead.

<LoopVideo src="/media/projects-and-files/saveload.mp4" poster="/media/projects-and-files/saveload.webp" label="A dataflow is saved to a file with File &gt; Save dataflow as, then loaded into a new dataflow with File &gt; Load dataflow." :w="1280" :h="768" />

## Jupyter notebooks

**Import Jupyter notebook**, on the projects page, turns an `.ipynb` file into a new project named after the file. Each code cell becomes a node, named after the variable it produces, and cells that use variables from other cells are connected to them. Cells that only import libraries are gathered into one "Setup / Imports" node, cells that read data become Data Loading nodes, and a cell that builds an Altair chart becomes a Vega-Lite node.

**File > Export as notebook** goes the other way and downloads the dataflow as an `.ipynb` file, with its nodes in run order. Python nodes become functions you can run in Jupyter, and Vega-Lite nodes display their chart. Autark, JavaScript, Spatial Join and Simple View nodes, and nodes from other packages, are kept as notes, because a Python kernel cannot run them.

<LoopVideo src="/media/projects-and-files/jupyter.mp4" poster="/media/projects-and-files/jupyter.webp" label="A Jupyter notebook is imported from the projects page and opens as a dataflow with one node per code cell." :w="1280" :h="768" />
