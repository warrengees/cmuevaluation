# 🌍 CMU Evaluation System

A Node.js + Express web application that displays countries data from
the REST Countries API with search, pagination, flag modal, and
population chart visualization.

------------------------------------------------------------------------

## 📸 Screenshots

### 🏠 Dashboard View

![Dashboard](./public/screenshots/dashboard.png)

### 🏳 Flag Modal

![Flag Modal](./public/screenshots/flag-modal.png)

### 📊 Population Chart

![Population Chart](./public/screenshots/population-chart.png)

> Place your screenshots inside: `public/screenshots/` folder

------------------------------------------------------------------------

## 🚀 Features

-   🌎 View all countries
-   🔍 Search countries by name
-   📄 Pagination (40 per page)
-   🏳 View country flag in modal
-   📊 Top 20 population chart (Chart.js)
-   🔐 Secure configuration using Helmet (CSP enabled)
-   🎨 Responsive UI using Bootstrap 5
-   📝 EJS templating engine

------------------------------------------------------------------------

## 🛠 Tech Stack

**Backend** - Node.js - Express.js - Axios - EJS - Express Session -
Passport.js - Helmet - Morgan - Connect-Flash

**Frontend** - Bootstrap 5 - Chart.js - FontAwesome

**External API** - REST Countries API (v3.1)

------------------------------------------------------------------------

## ⚙️ Installation

``` bash
npm install
```

Create a `.env` file:

    PORT=5000
    APPVERSION=1.0.0
    ENV=development

Run the app:

``` bash
npm start
```

------------------------------------------------------------------------

## 🌐 Usage

-   Home: http://localhost:5000
-   Search: http://localhost:5000/?name=Jamaica
-   Pagination: ?page=2

------------------------------------------------------------------------

## 🔐 Security

-   Helmet middleware enabled
-   Content Security Policy (CSP)
-   Local hosting of Bootstrap & Chart.js
-   Secure session configuration

------------------------------------------------------------------------

## IMPORTANT: What I would have done differently with more time
   - make the dashboard more aesthetically pleasing by exploring more css design
   - explore the countries API to better understand the data with respect to more dynamic trends
   - investigate more about the conflicks with "chartjs/chart.umd.min.js" and bootstrap

## 👨‍💻 Author

Warren Guy

------------------------------------------------------------------------

## 📜 License

Educational Project
