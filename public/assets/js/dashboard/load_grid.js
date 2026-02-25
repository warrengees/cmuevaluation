  //const countries = <%- items %>;
  let chartInstance;
  document.querySelector("input[name='name']")
  .addEventListener("keyup", function() {
    const value = this.value.toLowerCase();
    document.querySelectorAll("tbody tr").forEach(row => {
      const name = row.children[1].innerText.toLowerCase();
      row.style.display = name.includes(value) ? "" : "none";
    });
});
  $('.flag-class').on('click',function(){
    const flag_url = $('.flag-class').data('flag');
    const country_name = $('.flag-class').data('cname');
      console.log(`FLAG: ${flag_url} CNAME: ${country_name}`);
      openFlagModal(flag_url, country_name);
  });
  $('#btn_popchart').on('click', function(){

    //console.log('sirve');
    showPopulationChart();
  });
  function showPopulationChart() {
/*console.log($('#btn_popchart').data('countries'));
console.log(typeof $('#btn_popchart').data('countries'));
console.log(document.getElementById('btn_popchart').getAttribute('data-countries'));*/
  const btn = document.getElementById('btn_popchart');
  const rawData = btn.getAttribute('data-countries');
//const decoded = decodeURIComponent(rawData);
const decoded = rawData;
  if (!decoded) {
    console.warn("No country data attribute found");
    return;
  }

  let countries;

  try {
    countries = JSON.parse(decoded);
    //countries = decoded;
  } catch (e) {
    console.error("Invalid JSON in data-countries", e);
    return;
  }

  if (!Array.isArray(countries) || countries.length === 0) {
    console.warn("No country data available");
    return;
  }

  const labels = countries.map(c => c.name?.common ?? "Unknown");
  const data = countries.map(c => c.population ?? 0);

  const ctx = document
    .getElementById('populationChart')
    ?.getContext('2d');

  if (!ctx) return;

  // Destroy previous chart safely
  if (window.chartInstance) {
    window.chartInstance.destroy();
  }

  window.chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Population',
        data,
        backgroundColor: 'rgba(54, 162, 235, 0.6)'
      }]
    },
    options: {
      responsive: true,
      animation: false, // improves performance
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { autoSkip: true, maxRotation: 45 }
        }
      }
    }
  });

  bootstrap.Modal
    .getOrCreateInstance(document.getElementById('populationModal'))
    .show();
  /*const top20 = [...countries]
    .sort((a, b) => b.population - a.population)
    .slice(0, 20);

  console.log("Top 20:", top20);*/
}


  function showPopulationChartyy() {

  const btn = document.getElementById('btn_popchart');
  const countries = $(btn).data('countries');

  if (!Array.isArray(countries) || countries.length === 0) {
    console.warn("No country data available");
    return;
  }

  // Get top 20 without mutating original array
  const top20 = [...countries]
    .sort((a, b) => b.population - a.population)
    .slice(0, 20);

  const labels = top20.map(c => c.name?.common ?? "Unknown");
  const data = top20.map(c => c.population ?? 0);

  const ctx = document
    .getElementById('populationChart')
    ?.getContext('2d');

  if (!ctx) return;

  // Destroy previous chart safely
  if (window.chartInstance) {
    window.chartInstance.destroy();
  }

  window.chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Population',
        data,
        backgroundColor: 'rgba(54, 162, 235, 0.6)'
      }]
    },
    options: {
      responsive: true,
      animation: false, // improves performance
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { autoSkip: true, maxRotation: 45 }
        }
      }
    }
  });

  bootstrap.Modal
    .getOrCreateInstance(document.getElementById('populationModal'))
    .show();
}
  function showPopulationChartxx() {
    
    // Sort by population (descending)
    const countries = $('#btn_popchart').data('countries');
    const countryObj = Object.fromEntries(countries);
    console.log(`countries ${countryObj}`);
    const top20 = countryObj
      .sort((a, b) => b.population - a.population)
      .slice(0, 20);

    const labels = top20.map(c => c.name.common);
    const data = top20.map(c => c.population);

    const ctx = document.getElementById('populationChart').getContext('2d');

    // Destroy previous chart if exists
    if (chartInstance) {
      chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Population',
          data: data,
          backgroundColor: 'rgba(54, 162, 235, 0.6)'
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            ticks: { autoSkip: false }
          }
        }
      }
    });

    const modal = new bootstrap.Modal(document.getElementById('populationModal'));
    modal.show();
  }

    function openFlagModal(flagUrl, countryName) {
      console.log(flagUrl);
      console.log(countryName);
      document.getElementById('flagImage').src = flagUrl;
      document.getElementById('flagTitle').innerText = countryName + " Flag";

      const modal = new bootstrap.Modal(document.getElementById('flagModal'));
      modal.show();
    }
                