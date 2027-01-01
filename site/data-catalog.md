---
title: "Data Catalog"
description: "Datasets you can drag onto the canvas, your own files, and the outputs your dataflows save."
group: using
order: 60
card: { poster: /media/data-catalog/datacatalog.webp, alt: "The Data Catalog drawer" }
app: /catalog/data
deeper:
  - { doc: docs/DATA-CATALOG.md, label: "Data Catalog reference" }
  - { doc: docs/USAGE.md, anchor: data-catalog, label: "Data Catalog in the usage guide" }
  - { doc: docs/DATA-CATALOG.md, anchor: collections, label: "A collection's columns" }
  - { doc: packages/curio.media@1/README.md, label: "The Media package's nodes" }
---

# Data Catalog

The Data Catalog holds the datasets your dataflows read: the ones that come with Curio, files you import from your computer, and results your own nodes save. Add a dataset to a dataflow, drag it onto the canvas, and Curio writes the code that loads it.

## Find a dataset

On the canvas, click **Data Catalog** in the top bar, or open the **Data Catalog** dropdown in the Tools panel on the left and click **Browse Data Catalog +**. The drawer has three tabs: **Browse all**, **In project** for the datasets this dataflow uses, and **Computed** for outputs your nodes saved. In the catalogs, a project is one of your saved dataflows.

Click **Add to project** on a dataset and confirm, and it appears in the Tools panel's **Data Catalog** dropdown. **Remove from project** takes it out again.

**Data Catalog**, in the top bar of the Projects page, shows the same datasets for your whole account. Click one to open its panel, where **Add to all projects** adds it to every project you have and to new ones. When the server allows it, the panel also offers **Publish**, to share a dataset of yours with everyone on that server.

<LoopVideo src="/media/data-catalog/datacatalog.mp4" poster="/media/data-catalog/datacatalog.webp" label="The Data Catalog drawer on the canvas, where a dataset is added to the dataflow and then appears in the Tools panel." :w="1280" :h="768" />

## Load it on the canvas

Drag a dataset from the Tools panel onto empty canvas, and Curio creates a Data Loading node whose **Data** box holds it. Its code, on the **Code** tab, loads what the box holds the right way for its format. Drop a dataset onto a Data Loading node, and its **Data** box takes it; onto another node, and the loading code is added to that node's code instead. The code names the dataset rather than a file path, so it keeps working when you share or move the dataflow. [Functions node code calls](https://github.com/urban-toolkit/curio/blob/main/skills/node-functions/SKILL.md) lists the calls that read a dataset, with their arguments.

Clicking a dataset in the dropdown highlights the nodes that use it. A node that reads a dataset shows a **DATASET** pill in its header; click the pill to mark the dataset in the Tools panel. A small badge on the icon of a node that loads data says what type of data it is, such as CSV, GeoJSON or a raster.

<LoopVideo src="/media/dataflows/build.mp4" poster="/media/dataflows/build.webp" label="A dataset dragged from the Tools panel onto the canvas becomes a Data Loading node, which is then connected to a transformation node and run." :w="1280" :h="768" />

## Bring your own data

Drop a file from your computer on the canvas or on a Data Loading node, or click **Choose file** in a Data Loading node's **Data** box: Curio imports it into your Data Catalog, adds it to the dataflow and loads it. **Import dataset**, at the bottom of the drawer or at the top of the Data Catalog page, imports a file without loading it. Curio accepts:

- CSV (`.csv`), JSON (`.json`) and Parquet (`.parquet`) files
- GeoJSON (`.geojson`) files
- GeoTIFF rasters (`.tif`, `.tiff`)
- Shapefiles, as a `.zip` holding the `.shp` with its `.dbf` and `.shx` (and its `.prj`), which become one dataset
- OpenStreetMap extracts (`.pbf`) and GeoPackages (`.gpkg`), which become one dataset per layer
- A `.zip` that Curio exported, with its `bundle.json`, which becomes one multi-part dataset again

**Import dataset** does not add the file to the open dataflow, so click **Add to project** on it next. To get a dataset from an open data portal, storage or a service instead, see [Discovery Catalog](/discovery/).

**Delete** removes one of your uploads or computed datasets from your account and from every dataflow that uses it. Removing an upload from the last dataflow that uses it also deletes it, and the confirmation says so first.

## Collections

A collection is one dataset of many files: the photos a service gives for an area, or the photos, videos, recordings, rasters or other files of a storage source in the [Discovery Catalog](/discovery/), which stay where the source keeps them. Its details have a **Collection** section, with how many files of each kind it holds and their size. Its Data Loading node returns one row per file, with `path`, where node code opens the file, and **Simple View** shows the rows as cards, where a video or a recording plays.

The **Media** package, in the [Node Catalog](/node-catalog/), has nodes for these rows. **Sample Video Frames** takes a frame from each video every **Gap between frames**, **Split Audio** cuts each recording into windows, each with its level and a clip that plays, and **Mosaic Rasters** joins a raster collection's tiles into one raster. **Split Video** cuts each video into blocks, each a video of its own, with no sound, that Simple View plays in its card:

- every **Block length** seconds, 60 at first, while nothing is wired to its second input circle;
- or where a table wired to that circle says: a block for each of its rows, from the row's `t_s`, in seconds from the video's start, to its `end_s`, the next block's start or the video's end. A row with a `video_file_id` cuts only that video. The table's other columns, such as a street's name, come first on the block's row, so its card says which block it is. A Python node can make such a table from what you know of the video, such as the times a walk passed each corner.

Each block's row holds its number in its video, `block`, and where it starts and ends in the video, `t_s` and `end_s`, with the video's own columns.

To see a collection of rasters, such as a year's aerial photos, connect its Data Loading node, or a Python node that returns some of its rows, to a **Mosaic Map**, also in the Media package, and run it: the files draw side by side on an Autark map, which loads the part in view as you move it (see [Basemaps and large images](/visualization/#basemaps-and-large-images)). **Mosaic Rasters** is for a node that reads one raster.

## Save node outputs as datasets

A node's menu, the **...** in its header, has **Save output**, off by default. Turn it on and run the node: its output is saved to your Data Catalog as a computed dataset and appears in the drawer's **Computed** tab, ready to add to any dataflow. Under its title, **From** names the dataflow it comes from, which tells the outputs of two copies apart. Running it again replaces the saved copy, and the dataflow must be saved for its outputs to be stored.

Tables are saved as Parquet (a GeoDataFrame keeps its geometry and coordinate system), rasters as GeoTIFF, plain Python values as JSON, and a tuple of results as a multi-part dataset. A node whose output was saved shows an **OUTPUT** pill.

## Follow a dataset's lineage

**View details** on a dataset opens its **Overview**, **Schema**, **Table Preview** and **Lineage** tabs. For a computed dataset, **Lineage** shows the node it was **Generated by**, that node's inputs, and the nodes it is **Consumed by**, then lists the projects that use it. The record stays with the dataset even after you remove it from every dataflow. **Export** downloads most datasets as a file, and a multi-part dataset or a group of layers as one `.zip`: a file per part, named after the part, and a `bundle.json` that lists the parts.

<LoopVideo src="/media/data-catalog/lineage.mp4" poster="/media/data-catalog/lineage.webp" label="A dataset&#x27;s details open on the Lineage tab, which shows the node in the saved dataflow that consumes it." :w="1280" :h="768" />
