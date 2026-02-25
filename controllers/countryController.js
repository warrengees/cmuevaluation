require('dotenv').config();
const axios = require('axios');
const myLog = require('../custom_modules/cusLog');
//const common = require('../custom_modules/common');
//const requestStatus = require('../custom_modules/requestStatus');

const countriesAPI = axios.create({
  baseURL: "https://restcountries.com/v3.1",
  timeout: 10000
});

exports.getAllCountries = async (req, res) => {
  try {
    const response = await countriesAPI.get(
      "/all",
      {
        params: {
          //fields: "name,cca2,cca3,capital,region,population,flags,currency"
          //fields: "name,capital,region,population,flags,currency,demonym"
          fields: "name,capital,cca2,cca3,region,population,flags,currency,demonym,currencies"
        }
      }
    );

    return res.status(200).json({
      success: true,
      count: response.data.length,
      data: response.data
    });

  } catch (error) {

    myLog.error("REST Countries Error:", 
      error.response?.status,
      error.response?.data || error.message
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch countries"
    });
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
