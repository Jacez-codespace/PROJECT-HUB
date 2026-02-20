---
layout: default
title: Portable Launcher
---

<link rel="stylesheet" href="/assets/style.css">

<div class="project-summary-card">
  <div class="psc-header">
    <h1>Portable Launcher</h1>
    <p class="psc-tagline">
      Unified CLI for running tools, diagnostics, dataset utilities, and routing tests in portable environments.
    </p>
    <div class="psc-badges">
      <span>CLI Native</span>
      <span>Portable</span>
      <span>Operator-Grade</span>
    </div>
  </div>

  <div class="psc-body">
    <h2>Jump to a section</h2>
    <ul>
      <li><a href="#overview">Overview</a></li>
      <li><a href="#purpose">Purpose</a></li>
      <li><a href="#features">Core Features</a></li>
      <li><a href="#principles">Design Principles</a></li>
      <li><a href="#use-cases">Use Cases</a></li>
      <li><a href="#structure">Project Structure</a></li>
      <li><a href="#status">Status</a></li>
    </ul>
  </div>
</div>

---

## Overview {#overview}

The Portable Launcher is a unified command‑line interface that brings all of my engineering tools together into a single, operator‑friendly workflow.  
It provides a clean menu system, predictable behavior, and portable execution — making it ideal for field kits, lab environments, and rapid development cycles.

This launcher acts as the control surface for the Automation Toolkit, Dataset Automation Suite, AV Tools, and other internal systems.

---

## 🚀 Purpose {#purpose}

The launcher eliminates friction by giving operators and engineers a single entry point for:

- running automation tools  
- testing datasets  
- validating routing logic  
- performing diagnostics  
- syncing environments  
- preparing portable workspaces  

It turns a collection of scripts into a **cohesive engineering environment**.

---

## 🧰 Core Features {#features}

### **Unified Menu System**
A clean, text‑based interface that organizes tools into logical categories for fast access.

### **Dataset Utilities Integration**
Direct access to dataset shaping, merging, balancing, and validation tools.

### **Routing & AV Tools Integration**
Quick commands for testing routing logic, verifying signal paths, and running diagnostics.

### **Environment Sync**
Optional Git‑based syncing for pulling updates or pushing changes from portable environments.

### **Health Checks**
Runs structural and environment checks to ensure everything is ready before execution.

### **Portable Execution**
Works cleanly from USB drives, offline environments, or constrained systems.

---

## 🧠 Design Principles {#principles}

- **Operator‑grade** — clear output, predictable behavior, no surprises  
- **Portable** — minimal dependencies, offline‑friendly  
- **Modular** — new tools can be added without modifying the core  
- **Safe** — no destructive actions unless explicitly requested  
- **Consistent** — same workflow across machines and environments  

---

## 🛠️ Use Cases {#use-cases}

- Field technician workflows  
- Dataset testing and iteration  
- AV routing validation  
- Portable engineering environments  
- Rapid prototyping  
- System diagnostics  
- Training and testing automation  

---

## 📁 Structure {#structure}

- **portable-launcher/**  
  - launcher.py  
  - menus/  
  - tools/  
  - diagnostics/  
  - sync/  

This structure keeps the launcher clean, extensible, and easy to maintain.

---

## 🔓 Status {#status}

This project is part of my **public engineering toolkit**, with selected components available for demonstration or reference.  
Some integrations remain private depending on environment requirements.

---

<script>
document.addEventListener("scroll", () => {
  const card = document.querySelector(".project-summary-card");
  if (!card) return;
  if (window.scrollY > 140) {
    card.classList.add("shrink");
  } else {
    card.classList.remove("shrink");
  }
});
</script>

<script>
const card = document.querySelector(".project-summary-card");

card.addEventListener("mouseleave", () => {
  card.classList.add("subtle-collapse");
});

card.addEventListener("mouseenter", () => {
  card.classList.remove("subtle-collapse");
});
</script>