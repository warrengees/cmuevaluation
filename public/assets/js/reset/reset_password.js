$(document).ready(function() {

      $('#btn_resetpassword').on('click',function() {

                $.get('/reset/getpasswordresetlink', { email: $('#email').val() }, function(response) {
                    console.dir(response);
                    console.log(response.message);
                   // var expcost = `$${response.actualcost}`;
          //$('#expectedcost').val(response.actualcost); // Display the response in the result div
        }).fail(function(error) {
          console.log('Error:', error); // Handle errors
        })
        /*$.ajax({
          url: '/rates/getrates', // Replace with your API endpoint
          type: 'GET', // HTTP method (GET, POST, etc.)
          success: function(response) {
            $('#expectedcost').html(response); // Display the response in the result div
          },
          error: function(error) {
            console.log('Error:', error); // Handle errors
          }
        });*/
      });

  $("#frm_update_password").validate({
    rules: {
   
      password: {
        required: true,
        minlength: 5
      },
      rpassword: {
        required: true,
        minlength: 5,
        equalTo: "#password"
      }
    },
      errorClass: "invalid",
    messages: {
      
        password: {
        required: "Please enter a password",
        minlength: "Your password must be at least 5 characters long"
        },
        rpassword: {
        required: "Please confirm your password",
        minlength: "Your password must be at least 5 characters long",
        equalTo: "Passwords do not match"
        }
    }
  });

       $('#frm_update_password').submit(function(e){
        e.preventDefault();
        
 
        $.ajax({
          url: '/reset/updatepassword', // Replace with your API endpoint
          type: 'POST', // HTTP method (GET, POST, etc.)
           contentType: "application/json",
           dataType: "json",
          data: JSON.stringify({ password: $('#password').val(), token: $('#token').val(), userid: $('#userid').val() }),
          success: function(response) {
            $('#updatemsg').html(response); // Display the response in the result div
            console.log(response);
          },
          error: function(error) {
               $('#updatemsg').html(response);
            console.log('Error:', error); // Handle errors
          }
        });
      });

    });