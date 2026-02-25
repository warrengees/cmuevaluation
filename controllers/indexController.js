require('dotenv').config();
const axios = require('axios');
const myLog = require('../custom_modules/cusLog');
//const common = require('../custom_modules/common');
//const requestStatus = require('../custom_modules/requestStatus');

const countriesAPI = axios.create({
  baseURL: "https://restcountries.com/v3.1",
  timeout: 10000
});

exports.getAllCountries = async (req, res, next) => {
  try {
    /* ---------------------------
       Pagination Setup
    ---------------------------- */
   const page = Math.max(parseInt(req.query.page) || 1, 1);
    const searchName = req.query.name?.toLowerCase() || "";
    /* ---------------------------
       Fetch Countries
    ---------------------------- */
    const { data: items = [] } = await countriesAPI.get("/all", {
      params: {
         fields: "name,capital,region,population,flags,languages,currencies,demonyms"
      },
      timeout: 10000
    });

    /**TOP TWENTY */
      const top20 = [...items]
    .sort((a, b) => b.population - a.population)
    .slice(0, 10);
     /* -------------------------
       FILTER BY NAME
    -------------------------- */
    const filteredItems = searchName
      ? items.filter(c =>
          c.name.common.toLowerCase().includes(searchName)
        )
      : items;
    const limit = 40;
     const totalItems = filteredItems.length;
    //const totalItems = items.length;
    const totalPages = Math.ceil(totalItems / limit) || 1;
    const currentPage = Math.min(page, totalPages);
    const skip = (currentPage - 1) * limit;
    const paginatedItems = items.slice(skip, skip + limit);
 
    /* ---------------------------
       Response Headers
    ---------------------------- */
    //res.set("Cache-Control", "no-store");

    /* ---------------------------
       Render View
    ---------------------------- */
    return res.render("dashboard", {
      title: "COUNTRIES DASHBOARD",
      items: paginatedItems,
      top20:top20,
      currentPage: page,
      totalPages:totalPages,
      queryName: req.query.name || "",
      username: "Warren Guy",
      token: "78444",
      cusnum: "tet664",
      msg: "CMU EVALUATION API",
      version: process.env.APPVERSION,
      environment: process.env.ENV
    });

  } catch (error) {

    myLog.error("REST Countries Error:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
   next(error);
   // Prevent double response
    /*if (!res.headersSent) {
      return res.status(502).json({
        success: false,
        message: "Failed to fetch countries"
      });
    }*/
  }
};
exports.getCountyByName = async (req, res) => {
  try {

    const { name } = req.params;

    const { data } = await axios.get(
      `${process.env.BASE_URL}/name/${name}`,
        {
        params: {
          //fields: "name,cca2,cca3,capital,region,population,flags,currency"
          fields: "name,capital,region,population,flags,currency,demonym"
        }
      }
    );

    return res.status(200).json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {

    return res.status(error.response?.status || 500).json({
      success: false,
      message: error.response?.data?.message || "Country not found"
    });
  }
};
