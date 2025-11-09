# ♻️ TrashLens — AI-Powered Waste Classifier 🌍  

**TrashLens** is a deep learning–based waste classification web app built using **Teachable Machine (TensorFlow.js)**.  
It classifies waste items into multiple categories — such as Plastic Bottle, Metal Can, Paper Cup, Food Waste, and more —  
helping users understand recyclability, risk level, and disposal actions instantly.

🌐 **Live Demo:** [https://yasirbyte.github.io/trashLENS/](https://yasirbyte.github.io/trashLENS/)  
🧠 **Built By:** Md Yasir Junaid  

---

## 🚀 Features  

- 🧩 **AI Model (Teachable Machine)** — Trained on real waste images with 11 categories.  
- 💡 **Smart Risk Mapping** — Detects recyclability, compostability, and hazard levels.  
- 📸 **Instant Image Upload** — Classify by uploading any waste item photo.  
- 📊 **Live Confidence Chart** — Pie chart visualization of model predictions.  
- 🎨 **Modern UI Design** — Gradient themes, particle backgrounds, and smooth animations.  
- ⚙️ **100% Client-Side** — Runs locally in your browser with no backend needed.  

---

## 🧾 Categories Covered  

| Category | Type | Risk Level |
|-----------|-------|------------|
| Plastic Bottle | Recyclable | ♻️ |
| Metal Can | Recyclable | ♻️ |
| Glass Bottle | Recyclable | ♻️ |
| Paper Cup | Paper | ♻️ |
| Cardboard | Paper | ♻️ |
| Plastic Wrapper | Non-recyclable | ⚠️ |
| Aluminium Foil | Recyclable | ♻️ |
| Food Waste | Compostable | 🌿 |
| Cigarette Butt | Hazardous | ☠️ |
| Tissue Paper | Limited recyclability | ⚠️ |
| Not a Waste | Neutral | ✅ |

---

## 🧩 Tech Stack  

| Component | Description |
|------------|-------------|
| **TensorFlow.js + Teachable Machine** | Browser-based AI inference |
| **HTML5 / CSS3 / JavaScript (Vanilla)** | Frontend and UI logic |
| **Chart.js** | For live pie chart visualization |
| **GitHub Pages** | For free hosting and deployment |

---

## 🛠️ Installation & Local Setup  

To run the project locally:

1. **Clone this repository**
   ```bash
   git clone https://github.com/yasirBYTE/trashLENS.git
   cd trashLENS
   
trashLENS/
├── index.html
├── style.css
├── script.js
└── tm_model/
    ├── model.json
    ├── metadata.json
    └── weights.bin



    
---

Run locally

Open index.html in your browser
(Tip: Use the “Live Server” extension in VS Code for best results.)

Test your AI model

Upload an image — TrashLens will detect and visualize results instantly!

⚙️ Deployment

The app is hosted using GitHub Pages.
To deploy your fork:

Go to Settings → Pages

Under Build and Deployment, choose:

Source: Deploy from a branch

Branch: main

Folder: / (root)

Save — GitHub will auto-publish your live site within a minute!

🎯 Future Enhancements

🧠 Enhance model accuracy with a larger dataset.

📱 Add mobile camera capture and live scanning.

🌡️ Display sustainability and recycling tips.

☁️ Optional backend integration for statistics and analytics.

📸 Preview

👨‍💻 Developer

Md Yasir Junaid
🎓 B.Tech CSE, KIIT University
📍 Jamshedpur, India
📧 123yasirjunaid123@gmail.com

🔗 LinkedIn

⭐ If you found this project useful, don’t forget to star this repo on GitHub!



