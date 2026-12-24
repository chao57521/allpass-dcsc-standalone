$(function(){
  $('.ajaxLoadDiv').each(function () {
    var container = this;
    $.ajax({
        type: "GET",
        async: false,
        cache: false,
        dataType: "html",           
        url: "../../template/" + $(this).attr("id") + ".html",
        success: function (data) {
          $(container).append(data);
          $(".navlist li[name='" + $(container).attr("name") + "']").addClass('cur');
        }
    });
  }); 
})