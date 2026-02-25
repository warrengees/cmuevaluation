$(document).ready(function() {

    $('#filecustomerid').change(function() {
        var fileName = $(this).val().split('\\').pop().split('/').pop(); // Get the filename
        $('#fileName').text(fileName); // Display the filename
    });


$('#studentiddiv').hide();
$('#frm_registration').submit(function(e){
        e.preventDefault();
        
        var form_data = new FormData($(this)[0]);
        /*jQuery.each(jQuery('#filecustomerid')[0].files, function(i, file) {
        form_data.append('files[]', file);
         });*/
        $.ajax({
            url: $(this).attr('action'),
            method: "POST",
            dataType: 'json',
            data: form_data,
            processData: false,
            contentType: false,
            success: function(result){
                console.log(`RESULT: ${result}`);
            },
            error: function(er){
                console.log(`ERROR: ${er}`);
            }
        });
    })

  $("#frm_registration").validate({
    rules: {
      idparish:{

        required: true,

      },
      termscheckbox:{
        required: true,
      },
         fname: {
        required: true,
        minlength: 2 
      },
             email: {
        required: true,
        email: true
      },
            lname: {
        required: true,
        minlength: 2
      },
      password: {
        required: true,
        minlength: 5
      },
      password_confirm: {
        required: true,
        minlength: 5,
        equalTo: "#password"
      }
    },
      errorClass: "invalid",
    messages: {
         idparish:{
            required:" Please select a parish"
         },
        termscheckbox:{
          required: "Please accept the terms and condition"
        },
        fname: {
        required: "Please enter a first name",
        minlength: "Your first name must be at least 2 characters long"
        },
        lname: {
        required: "Please enter a last name",
        minlength: "Your last name must be at least 2 characters long"
        },
        email: {
        required: "Please enter your email",
        minlength: "Please enter a valid email addres"
        },
        password: {
        required: "Please enter a password",
        minlength: "Your password must be at least 5 characters long"
        },
        password_confirm: {
        required: "Please confirm your password",
        minlength: "Your password must be at least 5 characters long",
        equalTo: "Passwords do not match"
        }
    }
  });
  $("#clienttypemsg").hide();
  $("#idcustomertype" )
  .on( "change", function() {
    var str = "";
    $( "#idcustomertype option:selected" ).each(function() {
         let tmptext = $(this).text();
         console.log(`CUSTOMER TYPE1: ${tmptext}`);
        if(tmptext.trim() == "STUDENTS"){
           str += tmptext + " ";
           $('#studentiddiv').show();
            console.log(`CUSTOMER TYPE2: ${tmptext}`);
            $("#clienttypemsg").show();
            $("#clienttypemsg").text("Please Up load your Student ID");
        }else{
            $("#clienttypemsg").hide();
           $('#studentiddiv').hide(); 
        }
       
    });
    //$("#clienttypemsg").text("Please Up load your Student ID");
  } )
  .trigger( "change" );

});

/**
 * 
 *    

    var data = new FormData();
jQuery.each(jQuery('#file')[0].files, function(i, file) {
    data.append('file-'+i, file);
});
 */