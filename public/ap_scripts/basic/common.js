$(function(){
     //动画列表动画效果

    $(".m-textlist li").hover(function(){
        $(this).find("img").removeClass().addClass($(this).attr("tag"));
    },function(){
        $(this).find("img").removeClass();
    });
    
})