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
    const flag_url = $(this).data('flag');
    const country_name = $(this).data('cname');
      console.log(`FLAG: ${flag_url} CNAME: ${country_name}`);
      openFlagModal(flag_url, country_name);
  });
  $('#btn_popchart').on('click', function(){
 
       //e.preventDefault();
          $.get('/country/gettoptempopulated',  function(response) {
              const tmpObj = response.obj;
              console.dir(tmpObj);
              console.log(response.message);
            showPopulationChart(tmpObj);
      
   
        }).fail(function(error) {
          console.log('Error:', error); // Handle errors
        })

  
  });
  function showPopulationChart(rawData) {

  if (!rawData) {
    console.warn("No country data attribute found");
    return;
  }

  let countries;

  try {
  
    countries = rawData;
    //console.dir(countries);
   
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

}



function openFlagModal(flagUrl, countryName) {
  console.log(flagUrl);
  console.log(countryName);
  //document.getElementById('flagImage').src = flagUrl;
  $('#flagImage')
  .attr('src', flagUrl + '?t=' + Date.now())
  .attr('alt', countryName + ' Flag');
  document.getElementById('flagTitle').innerText = countryName + " Flag";

  const modal = new bootstrap.Modal(document.getElementById('flagModal'));
  modal.show();
}
                