---
title: "Nodes and packages"
description: "Add node packages to a project from the Node Catalog, and install the Python libraries they need."
group: using
order: 80
card: { poster: /media/node-catalog/nodecatalog.webp, alt: "The Node Catalog drawer" }
app: /catalog/nodes
deeper:
  - { doc: docs/NODE-CATALOG.md, label: "Node Catalog reference" }
  - { doc: docs/AUTHORING-NODES.md, anchor: from-the-canvas, label: "Saving a canvas node as a package" }
  - { doc: packages/curio.parcel-history@1/README.md, label: "The Parcel History package" }
  - { doc: docs/examples/52-downtown-brooklyn-lots.md, label: "Example 52: which lots split or merged, and what was built on them" }
  - { doc: packages/curio.activity-pulses@1/README.md, label: "The Activity Pulses package" }
  - { doc: docs/examples/48-urban-pulse-city-rhythms.md, label: "Example 48: which place in San Francisco keeps the rhythm of Rockefeller Center" }
  - { doc: packages/curio.shade@1/README.md, label: "The Shade package" }
  - { doc: docs/examples/54-lunchtime-sun.md, label: "Example 54: where it is sunny at lunchtime in and around a park" }
  - { doc: docs/examples/47-central-park-tower-shadows.md, label: "Example 47: how much sun seven towers take from Central Park" }
  - { doc: packages/curio.ensembles@1/README.md, label: "The Ensembles package" }
  - { doc: docs/examples/49-x-weather-heavy-rain.md, label: "Example 49: how likely a night of heavy rain was, by each scheme of a weather model" }
---

# Nodes and packages

Every node on the canvas comes from a package: a small bundle of node types, with the code and libraries they need. The built-in nodes are one package that every project has, the Node Catalog holds more, and you can save your own. The line under a node's name says which package it comes from, and **Show in Node Catalog**, in the node's menu, marks it in the palette. Trained models and the nodes that run them come as model packages, in the [Model Catalog](/model-catalog/).

## Add a package to a project

On the canvas, click **Node Catalog** in the top bar, or open the **Node Catalog** dropdown in the Tools panel and click **Browse Node Catalog +**. The drawer has two tabs: **Browse all**, and **In project** for the packages this dataflow uses. In the catalogs, a project is one of your saved dataflows.

Click **Add to project** on a package. A dialog lists the permissions it asks for and the Python and JavaScript libraries it depends on; click **Add to project** there to install it. Its nodes then appear in the **Node Catalog** dropdown, ready to drag onto the canvas. You can also drag a package's card from the drawer onto the canvas: its node appears where you drop it, after the same review when the dataflow does not have the package yet, and a package with several nodes first opens a menu of them to pick from. **Remove from project** takes a package out of this dataflow. Installing a package runs its setup code, so add only packages you trust.

A package can also be code alone, with no node, such as Segmentation, whose function the [Image Segmentation](/model-catalog/#run-a-model-in-a-dataflow) nodes call: its card does not drag, and adding a package that needs it adds it too.

**Node Catalog**, in the top bar of the Projects page, lists the same packages for your whole account. There, **Add to all projects** adds a package to every project you have and to new ones. To take it out again, use **Remove from project** in each project's drawer.

<LoopVideo src="/media/node-catalog/nodecatalog.mp4" poster="/media/node-catalog/nodecatalog.webp" label="A package is found in the Node Catalog drawer, its dependencies are listed before it is added, and its nodes appear in the Tools panel." :w="1280" :h="768" />

## Follow a city's lots over the years

**Parcel History** is a package for a city's lots, the pieces of land in its property records. A city lists its lots as they are each year, and does not say what a lot was before. The package's node, **Link Lots Across Years**, works that out from the lots' shapes: which ones split, which merged, and which only took a new number. It takes a table from any city, with a row for each lot and year and the lot's shape in that year, and its widgets name the table's columns.

[Example 52](https://github.com/urban-toolkit/curio/blob/main/docs/examples/52-downtown-brooklyn-lots.md), "Downtown Brooklyn: lots that split, merged and changed use" on the [projects page](/projects-and-files/#the-projects-page), follows two neighborhoods of New York from 2011 to 2025. Its **Lot map** colors each lot by what became of it, and by the floor area of homes it gained or lost. To follow the lots of one block, click its row in **Block history**, then run **Lineages**. The example's page says how to put in the lots of another city.

## Find places that keep the same rhythm

**Activity Pulses** is a package for anything that happens at a place and a time, such as photos, trips or calls. It finds the places that stand out from what lies around them, and the hours, weekdays and months when each does. Two places that stand out at the same times keep the same rhythm, even in two cities. **Activity Grids** counts the events around each cell of a grid, **Find Pulses** finds the places, and **Similar Pulses** finds those that keep the rhythm of the place you ask about. The events can be of any city: only the node that loads them knows which.

[Example 48](https://github.com/urban-toolkit/curio/blob/main/docs/examples/48-urban-pulse-city-rhythms.md), "Urban Pulse: places with the same rhythm in two cities" on the [projects page](/projects-and-files/#the-projects-page), asks which place in San Francisco keeps the rhythm of Rockefeller Center, from 903,477 photos. Alcatraz comes first. To ask about another place, pick it from the menu of New York's **Known places**, on the example's [dashboard](/dashboards/) too, or draw a region around it on the map. The example's page says how to put in another city.

## Find trips by where they start and end

**Trips** is a package for records that have a start and an end, such as taxi rides, shared bikes or flights. Its node, **Match Trips**, finds the trips that start in a place, that end there, or that go from one place to another. A place can be an area on a map, a region you draw, or a station by its name, and an arrow you draw asks for the trips along it. You can ask several questions at once, and charts and maps then set their trips side by side. The trips can be of any city: only the nodes that load the trips and the places know which.

[Example 51](https://github.com/urban-toolkit/curio/blob/main/docs/examples/51-taxivis-new-york-trips.md), "TaxiVis: where taxis drop off but rarely pick up" on the [projects page](/projects-and-files/#the-projects-page), asks where New York's taxis bring people and rarely pick anyone up. In January 2013, for every 100 trips that ended in Harlem and East Harlem, 45 started there. In Midtown it was 103. On the example's [dashboard](/dashboards/), pick another place in **Ask about**, or other days, hours and lengths of trips in **Which trips**, and drag over a chart in **What trips are like** to light those trips on the maps. To ask with a region or an arrow of your own, draw it with **Queries** on the canvas, and click **Commit edits**. The maps need [a browser with WebGPU](/visualization/). The example's page says how to put in another city.

## Measure sun and shade

**Shade** is a package that says for how long buildings keep a place in shade. **Sun Steps** lists where the sun stands, over the days and hours you pick in its widgets. **Measure Shade** gives the minutes of shade and of sun on the open ground of a park, along streets, at points such as benches, or on the walls and roofs of buildings. **Shade Casters** says which buildings cast the shade in a park, and how much of it each casts. The city, its clock and its buildings come with the data, so for another city you change only the nodes that load them. Measure Shade and Shade Casters work on your computer's graphics card, so they need [a browser with WebGPU](/visualization/). Trees, clouds and hills cast no shade here.

[Example 54](https://github.com/urban-toolkit/curio/blob/main/docs/examples/54-lunchtime-sun.md), "Lunchtime sun: a park, its streets, benches and buildings" on the [projects page](/projects-and-files/#the-projects-page), measures five kinds of place around City Hall Park in New York, and its notes say what to connect for each. To ask about another day, set **Days** on **Day and hours** and click **Run all nodes**. On the example's [dashboard](/dashboards/), setting it is enough. Example 06 compares a neighborhood's sunlight in three [scenarios](/scenarios/#in-the-examples).

[Example 47](https://github.com/urban-toolkit/curio/blob/main/docs/examples/47-central-park-tower-shadows.md), "Central Park: the shade of the seven towers", asks how much sun seven towers take from the park, and whether shorter ones with the same floor area would take less. It measures the same ground without the towers, as built, and half as tall. Its maps show where the shade falls and which buildings cast it, and its charts say in which months. On its dashboard, set other days in **Days and hours**, or pick which two of the three to compare in **Change in shade**. The example's page says how to put in another city.

## Ask what can be seen from where

**View Field** is a package that learns how much of a view is building, tree, water or sky, for one area, and then says it for any place, height and direction there. **Sample Views** chooses places to look from, and an Autark node measures what is seen from each. **Train View Field** learns that, and says how far off it is at places it never saw. **Estimate Views** then answers for a corner, a roof or every window of a building. **Find Views** goes the other way: it finds the places in an area that have a view you ask for. The buildings, and what else can be seen, come with the data, so for another city you change only the nodes that load them, and measure and train again. Its answers are estimates.

[Example 43](https://github.com/urban-toolkit/curio/blob/main/docs/examples/43-view-field-lower-manhattan.md), "What can be seen from where" on the [projects page](/projects-and-files/#the-projects-page), asks how much sky the windows of One World Trade Center see, and where else along the East River a person can see the water. Autark looks from each place found and says which are as asked. On the example's [dashboard](/dashboards/), choose what to look for in **Find Views**, or a place and a height in **Look from here**. To ask about another building, double-click it on **City map** on the canvas, and run **Facades**.

[Example 44](https://github.com/urban-toolkit/curio/blob/main/docs/examples/44-views-a-tower-takes.md), "What a new tower takes", needs no training. It looks out of nearly 5,000 windows around a new tower beside the East River, with it and without it, and colors each by how much sky, water or greenery it loses. Draw another building in **Proposal**, or take one away. Both examples draw on your computer's graphics card, so they need [a browser with WebGPU](/visualization/).

## Compare the runs of a model

**Ensembles** is a package for a model that was run many times, each time set up another way, such as a weather model with other rules for its clouds. **Ensemble Map** gives each cell of a map a number over a group of the runs at one time: their mean, a quantile, their maximum, or the share of them that reach a limit. **Ensemble Over Time** does so for a region at every time, by run, by group and by interval, for the charts. The runs can be of any place, any variable and any number: both nodes read all of that from the data.

[Example 49](https://github.com/urban-toolkit/curio/blob/main/docs/examples/49-x-weather-heavy-rain.md), "x-weather: heavy rain in 160 weather runs" on the [projects page](/projects-and-files/#the-projects-page), asks how likely the heavy rain of the night of 11 January 2011 was in the mountains of Rio de Janeiro, by each scheme of a weather model. With the Kessler scheme, 17 of 40 runs have 10 mm of rain in 3 hours somewhere in the region. With two of the other three schemes, none has. Two maps show two schemes side by side, and a third map their difference. Untick **Hide the lens** to see a second variable inside a [lens](/visualization/#a-lens), and drag it over the maps. To ask about another scheme, time, limit or variable, pick it from the menus, which list what the runs hold, on the example's [dashboard](/dashboards/) too. The example's page says how to put in other runs.

## Versions and your own packages

Every package has a version. When the catalog holds a different version of a package you use, its card shows an **Update to** note with that version and an **Update** button; on the Node Catalog page, the button is **Update all projects**.

You can also save a node you built into a package of your own. Open **Node settings** in the node's menu, the **...** in its header, click **Save as package node…**, and choose **New package…** or one of your packages. Read-only packages, such as the built-in one, are never offered as a target, so their nodes go into a new package or one of yours. On a dataflow someone else owns, the package goes into your account alone, and the node stays as it is ([Collaboration](/collaboration/)). [Build a package](/packages/) covers versions and forks.

To share a package, click the download icon on its row in the **Node Catalog** dropdown to export it as a `.curio.zip` file. **Import package**, at the bottom of the drawer, installs one. [Authoring nodes](/authoring-nodes/) covers building packages.

## Python libraries

Nodes often need Python libraries, and Curio installs them in three ways:

- **With a package.** Adding a package installs the libraries it declares. Opening one of your dataflows that uses packages you do not have installs those the catalog has, one at a time, and a message says so. The nodes of a package that is not installed show **Missing node package**. When the catalog has the package, a button on the card opens it there: click **Install** to try again. When it does not, the package's card in the drawer's **In project** tab says so. To take the package out of the dataflow, delete its nodes, then click **Remove from project**.
- **When a node needs one.** If your code imports a library that is not installed, the node's error names the library and offers a button to install it, then **Run node** to try again.
- **By hand.** **File > Installed libraries** lists every library and where it came from. Type a Python library, such as `numpy` or `scikit-learn==1.4.0`, and click **Add**. JavaScript libraries only arrive with the packages that declare them.

On a server with sign-in, guest accounts cannot install Python libraries, so sign in with an account first.

<GuideFigure src="/media/node-catalog/libraries.webp" alt="The Installed libraries window" caption="The Installed libraries window, listing each Python and JavaScript library with its version and the package it came from." :w="1280" :h="768" />
