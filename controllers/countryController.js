require('dotenv').config();
const axios = require('axios');
const myLog = require('../custom_modules/cusLog');
//const common = require('../custom_modules/common');
const requestStatus = require('../custom_modules/requestStatus');

const countriesAPI = axios.create({
  baseURL: "https://restcountries.com/v3.1",
  timeout: 10000
});

exports.getTop20MostPopulated =async (req,res)=>{
  try{
 const { data: items = [] } = await countriesAPI.get("/all", {
      params: {
         fields: "name,capital,region,population,flags,languages,currencies,demonyms"
      },
      timeout: 10000
    });

    /**TOP TWENTY most populated */
      const top20 = [...items]
      .sort((a, b) => b.population - a.population)
      .slice(0, 20);

    res.json({

        message: 'success',
        obj:top20,
        success: true,
        statuscode: requestStatus.internalerror()
    });

  }catch(error){
  res.json({

    message: error,
    success: false,
    statuscode: requestStatus.internalerror()
    });
  }
}

exports.getAllCountries = async (req, res) => {
  try {
    const response = await countriesAPI.get(
      "/all",
      {
        params: {
          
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
