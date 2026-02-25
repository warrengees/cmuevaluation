$(document).ready(function() {

  $('#btnCloseModal').on('click',function(e){
      $('#myModal').hide();
  });   
         
$('#frm_login').on('submit',function(e){
        e.preventDefault();        
        var form_data = new FormData($(this)[0]);      
        $.ajax({
            url: $(this).attr('action'),
            type: "POST",
            //dataType: 'json',
            data:form_data,
            processData: false,
            contentType: false,
            success: function(result){
                console.log(`RESULT: ${result}`);
            },
            error: function(error){
                //console.dir(er.responseText['message']);
                var tmpResp = error.responseText;
                console.dir(tmpResp);                
                var tmpJson = JSON.parse(tmpResp);
                console.log(tmpJson.message);
                $('#response').html(tmpJson.message);
                $('#myModal').show();
                //console.log(`ERROR: ${er}`);
            }
        });
    })

  $("#frm_login").validate({
    rules: {
          
        email: {
        required: true,
        email: true
      },
          
      password: {
        required: true,
        minlength: 5
      },
     
    },
      errorClass: "invalid",
    messages: {
          
        email: {
        required: "Please enter your email",
        minlength: "Please enter a valid email addres"
        },
        password: {
        required: "Please enter a password",
        minlength: "Your password must be at least 5 characters long"
        },
       
    }
  });
  $("#clienttypemsg").hide();
 

});

/**
 * 
 *    

    var data = new FormData();
jQuery.each(jQuery('#file')[0].files, function(i, file) {
    data.append('file-'+i, file);
});
 */