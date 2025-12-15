# Product Listing Website

![Project Screenshot](/assets/images/project-screenshot.png)

A responsive **Product Listing** interface built with **HTML, CSS, and JavaScript**.  
It allows users to browse products using **Next / Previous / Random** navigation, and refine results using **Search + Owner + Price range** filters with a smooth card animation.

---

## 📌 Project Context

This project was developed as a **training project** at [ApexcifyTechnologys](https://apexifytechnologies.com/) company, to practice HTML, CSS, and advanced JavaScript features.

---

## Features

- **Product Viewer Card**
  - Displays **Product Title**, **Owner**, **Price**, and **Image**
- **Navigation**
  - `Next`, `Previous`, and `Random` product browsing
  - Looped navigation (moves from last → first and first → last)
- **Filters**
  - Search by **title** or **owner**
  - Filter by **owner**
  - Filter by **min/max price**
  - Apply and Reset buttons
- **UI/UX**
  - Smooth **fade/slide animation** on product change
  - Fully **responsive layout** (desktop → mobile)

---

## Project Structure

```bash
product-listing/
│
├─ index.html
│
├─ style/
│  ├─ style.css
│  └─ css-files/
│     ├─ header.css
│     ├─ main.css
│     └─ footer.css
│
├─ dynamic/
│  └─ app.js
│
└─ assets/
   └─ images/
      ├─ Wireless-Headphones.jpg
      ├─ Mechanical-Keyboard.jpg
      ├─ Smart-Watch-Pro.jpg
      ├─ USB-C-Dock-Station.jpg
      ├─ 4K-Monitor-27-inch.jpg
      └─ Ergonomic-Chair.jpg
```

---

## How to Run

### Option 1: Open directly
1. Download or clone the project.
2. Open `index.html` in your browser.

### Option 2: Run with Live Server (recommended)
If you're using VS Code:
1. Install the **Live Server** extension.
2. Right-click `index.html`.
3. Choose **Open with Live Server**.

---

## Usage Guide

### Browse Products
- Click **Next →** to move forward.
- Click **← Previous** to move backward.
- Click **Random** to jump to a random product.

### Filter Products
1. Type in the **Search** box to search by product title or owner.
2. Choose an **Owner** from the dropdown.
3. Add **Min Price** and/or **Max Price**.
4. Click **Apply** to filter products.
5. Click **Reset** to clear filters and return to all products.

> You can also press **Enter** in any filter input to apply filters.

---

## Tech Stack

- **HTML5**
- **CSS3** (responsive design and animations)
- **Vanilla JavaScript** (DOM manipulation, filtering, and navigation)

---

## Notes

- The owner dropdown is generated automatically from the product list.
- Navigation buttons are disabled when the results contain **0 or 1** product.

---

## 📜 License
MIT License. All rights reserved.