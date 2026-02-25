    $(document).ready(function() {
      $('#btn_getrates').click(function(e) {
         e.preventDefault();
          $.get('/rates/getcalculatedcost', { weight: $('#weight').val(), packagecost: $('#packagecost').val() }, function(response) {
          console.dir(response);
          console.log(response.message);
          // var expcost = `$${response.actualcost}`;
          $('#expectedcost').val(response.actualcost); // Display the response in the result div
        }).fail(function(error) {
          console.log('Error:', error); // Handle errors
        })
   
      });
    });