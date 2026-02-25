    $(document).ready(function() {
      $('#btn_contactus').click(function(e) {
         e.preventDefault();
          $.post('/contactus/sendemail', {

             name: $('#name').val(),
             email: $('#email').val(),
             tele: $('#tele').val(),
             msg: $('#msg').val()

             },
              function(response) {

          console.dir(response);
          console.log(response.message);
       
          $('#contact_us_response').html('<p>'+response.message+'</p>');
          $('#name').val('');
          $('#email').val('');
          $('#tele').val('');
          $('#msg').val('');
           // Display the response in the result div
        }).fail(function(error) {
          console.log('Error:', error); 
          $('#contact_us_response').html('<p>'+error+'</p>');// Handle errors
        })
   
      });
    });