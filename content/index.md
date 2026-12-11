---
title: "Digital Garden"
description: "Research notes on Galápagos mesoscale climate, regional and urban atmospheric modelling, statistical inference, FAIR earth-science data, and scientific software engineering."
date: 2026-12-11
tags: [digital-garden, index, climate-science]
publish: true
aliases:
  - "Digital Garden"
  - "Digital Garden Entry"
---

# Digital Garden

This is a working collection of scientific and technical notes organised around physical mechanisms, modelling decisions, and research software rather than publication dates. Most of it grows out of mesoscale atmospheric research in the [[galapagos-islands|Galápagos Archipelago]] — from [[galapagos-refined-analysis|GARv1]] and the active [[gar-v2|GARv2]] redesign to the [[garua-research-unit|GArua]] ecohydrology consortium — alongside urban climate modelling, statistical verification, FAIR data standards, and the HPC and web infrastructure built to run and publish regional climate datasets.

Start from one of the seven Topic Maps below, or follow one of the six guided pathways through connected notes.

## Topic Maps

- [[moc-galapagos-climate-system|Galápagos climate system and ocean–atmosphere coupling]] — Why an equatorial archipelago is arid, how upwelling and the trade-wind inversion sustain cool-season *garúa* cloud belts, and how ENSO restructures rainfall.
- [[moc-darwin-workflow-and-results|DARWIN, GARv1, GARv2, and GArua]] — End-to-end research projects, field observations, published datasets, validation workflows, and ecohydrological follow-up.
- [[moc-atmospheric-model-physics|Atmospheric model physics and tropical setups]] — Coupled WRF, ICON-CLM, and MPAS-A parameterisations, tropical maritime scheme interactions, version-upgrade audits, and compilation on Linux HPC.
- [[moc-regional-and-urban-climate-modeling|Regional and urban climate modelling]] — Dynamical downscaling, convection-permitting modelling, hydroclimate, and micro-scale urban climate (PALM-4U, CER v2, urban heat islands).
- [[moc-statistics-and-inference|Statistics, inference, and model evaluation]] — Continuous evidence over binary thresholds, autocorrelation-adjusted trends, information criteria, and sparse-network station verification.
- [[moc-open-science-data-knowledge-graphs|Open science, FAIR data, and knowledge graphs]] — CF conventions, NetCDF, ATMODAT, [UC]2, provenance, persistent identifiers, and machine-actionable Earth science.
- [[moc-computing-devops-and-software|Computing, HPC, and research software]] — Reproducible WRF workflow runners (`cjc`), diagnostic governance (`darwin`), native-CRS climate dashboards (`darwin-dashboard`), parallel HPC filesystems, and Linux fleet automation.

## Core Pathways

1. **Galápagos ocean–atmosphere dynamics:** [[galapagos-islands|Galápagos Islands]] → [[pacific-equatorial-undercurrent|Equatorial Undercurrent]] → [[upwelling|Upwelling]] → [[galapagos-cold-pool|Galápagos Cold Pool]] → [[temperature-inversion|Trade-wind inversion]] → [[garua|Garúa]] → [[occult-precipitation|Occult precipitation]] → [[ecoclimatic-cloud-zonation-galapagos|Ecoclimatic cloud zonation]]
2. **DARWIN to GARv2 and GArua:** [[darwin|DARWIN project]] → [[galapagos-refined-analysis|GARv1]] → [[heavy-rainfall-galapagos|Heavy rainfall in the Galápagos]] → [[gar-v2|GARv2]] → [[garua-research-unit|GArua (DFG FOR 5938)]]
3. **Tropical maritime mesoscale modelling:** [[era5-reanalysis|ERA5 reanalysis]] → [[dynamical-downscaling|Dynamical downscaling]] → [[wrf|WRF]] → [[tropical-wrf-setup|Tropical maritime island physics]] → [[wrf-43-to-48-physics-changes|Upgrading WRF 4.3 to 4.8]] → [[compiling-climate-models|Compiling WRF, ICON-CLM, and MPAS-A]]
4. **Reproducible climate data pipelines and dashboards:** [[reproducible-wrf-workflows|Reproducible WRF workflows (cjc)]] → [[scientific-diagnostics-and-governance|Scientific diagnostics and cryptographic acceptance (darwin)]] → [[building-a-scientific-climate-dashboard|Building a climate dashboard (darwin-dashboard)]] → [[zarr|Zarr]] → [[openlayers|OpenLayers]]
5. **Urban climate and hydroclimate:** [[urban-climate|Urban climate]] → [[urban-surface|Urban surface]] → [[urban-heat-island|Urban heat island]] → [[anthropogenic-heat|Anthropogenic heat]] → [[palm-4u|PALM-4U]] → [[cer-v2|CER v2]]
6. **Statistical rigour and FAIR Earth-science data:** [[amrhein2019|Retiring statistical significance]] → [[mesoscale-model-evaluation-island-networks|Evaluating mesoscale models against sparse island stations]] → [[fair|FAIR principles]] → [[cf-convention|CF conventions]] → [[uc2-data-standard|[UC]2 data standard]] → [[provenance|Provenance]]
