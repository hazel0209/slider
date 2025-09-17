$(function () {
  let stop;

  start();

  function start() {
    stop = setInterval(function () {
      // let wide = $(".panel li").width();
      // console.log(wide);

      $(".panel").animate({ "margin-left": "-100%" }, function () {
        $(".panel li:first-child").appendTo(".panel");
        $(".panel li").removeClass("on");
        $(".panel li:first-child").addClass("on");
        $(".panel").css({ "margin-left": "0px" });
      });
    }, 6000);
  }

  $(".prev").on("click", function () {
    clearInterval(stop);

    $(".panel li:last-child").prependTo(".panel");

    $(".panel").css({ "margin-left": "-100%" });
    $(".panel").animate({ "margin-left": "0px" });
    $(".panel li").removeClass("on");
    $(".panel li:first-child").addClass("on");
    start();
  });
  $(".next").on("click", function () {
    clearInterval(stop);
    $(".panel").animate({ "margin-left": "-100%" }, function () {
      $(".panel li:first-child").appendTo(".panel");
      $(".panel li").removeClass("on");
      $(".panel li:first-child").addClass("on");
      $(".panel").css({ "margin-left": "0px" });
    });
    start();
  });
});
