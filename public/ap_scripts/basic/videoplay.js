var VideoToCanvas = (function (window, document) {
    function VideoToCanvas(videoElement, imageElement) {
        if (!videoElement) { return; }

        var canvas = document.getElementById('canvas');
        ctx = canvas.getContext('2d');

        var newVideo = videoElement.cloneNode(false);

        var newImage = imageElement.cloneNode(false);

        var timer = null;

        var filterJson = {
            fillStyle: "",
            filter: ""
        };

        //执行播放
        function drawCanvas() {
            if (newVideo.paused) {
                window.cancelAnimationFrame(timer);
            } else {
                ctx.drawImage(newVideo, 0, 0, canvas.width, canvas.height);

                //设置透明度值
                // if (filterJson.fillStyle != "") {
                //     ctx.fillStyle = filterJson.fillStyle;
                // } else {
                //     ctx.fillStyle = "none";
                // }
    
                // if (filterJson.filter != "") {
                //     ctx.filter = filterJson.filter;
                // } else {
                //     ctx.filter = "none";
                // }

                //记录当前播放时间
                //parent.videoeditself.videoTimeCurrent = commonFunction.getTimeMinuteAndSecond(newVideo.currentTime.toFixed(2), true);//这个不能用vue绑定，用了视频播放的时候在输入法状态下，textarea不能输入，所以用下面的dom赋值，原因未知
                
                document.getElementById("videoTimeCurrent").innerHTML = commonFunction.getTimeMinuteAndSecond(newVideo.currentTime.toFixed(2), true);
                parent.videoeditself.videoRangeTimeCurrent = newVideo.currentTime.toFixed(2);
                document.getElementById("bar").style.left = parseFloat(newVideo.currentTime) * 80 + "px";
                setTimeout(function () {//加个短暂延时，IE下有时候播放进度条不动
                    parent.videoeditself.videoRange.value = newVideo.currentTime.toFixed(2);
                }, 10);

                //计算当前cavans上方需要展示
                parent.videoeditself.videoHtmlFormat(parseFloat(newVideo.currentTime));

                //监测音频播放进度
                parent.videoeditself.audioVideoPlay(parseFloat(newVideo.currentTime));

                //根据时间判断，滚动条是否需要移动
                if (newVideo.currentTime >= 8.45) {//页面上8.5S后，滚动条就被遮挡着
                    var moveLeft = (parseFloat(newVideo.currentTime) - 8.45) * 80;
                    if (parseFloat(document.getElementById("axis-content").scrollLeft) < moveLeft) {
                        document.getElementById("axis-content").scrollLeft = moveLeft;
                    }
                } else if (newVideo.currentTime <= 0.1) {//重新播放时，滚动条left为0
                    document.getElementById("axis-content").scrollLeft = 0;
                }
                timer = window.requestAnimationFrame(drawCanvas);
            }
        }

        //canvas设置滤镜值
        this.filterSet = function () {
            // if (filterJson.fillStyle != "") {
            //     ctx.fillStyle = filterJson.fillStyle;
            // } else {
            //     ctx.fillStyle = "none";
            // }

            // if (filterJson.filter != "") {
            //     ctx.filter = filterJson.filter;
            // } else {
            //     ctx.filter = "none";
            // }

            if (newVideo.currentTime == 0) {
                ctx.drawImage(newImage, 0, 0, canvas.width, canvas.height);
            } else {
                ctx.drawImage(newVideo, 0, 0, canvas.width, canvas.height);
            }
        }

        //对象滤镜赋值
        this.filterValueSet = function (fillStyle, filter) {
            filterJson.fillStyle = fillStyle;
            filterJson.filter = filter;
        }

        //将视频某个时间点画入cavans
        this.drawCanvasCurrentTime = function (time) {
            newVideo.currentTime = time;
            setTimeout(function () {
                ctx.drawImage(newVideo, 0, 0, canvas.width, canvas.height);   
                parent.videoeditself.isLoading = false; 
            }, 1000);
        }

        //将封面图片划入cavans
        this.drawCanvasImage = function () {
            newImage.onload = function () {//图片加载完成后在执行
                // if (filterJson.fillStyle != "") {
                //     ctx.fillStyle = filterJson.fillStyle;
                // } else {
                //     ctx.fillStyle = "none";
                // }
    
                // if (filterJson.filter != "") {
                //     ctx.filter = filterJson.filter;
                // } else {
                //     ctx.filter = "none";
                // }
                
                ctx.drawImage(newImage, 0, 0, canvas.width, canvas.height);
            }
        }

        //清空画布
        this.clearCanvas = function () {
            //清空画布内容
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        //停止播放
        function stopDrawing() {
            window.cancelAnimationFrame(timer);
        }

        //video播放，则一直渲染画布
        newVideo.addEventListener('play', function () {
            drawCanvas();
        }, false);

        //video暂停，则停止渲染画布
        newVideo.addEventListener('pause', stopDrawing, false);

        //video结束，则停止渲染画布
        newVideo.addEventListener('ended',
            function () {
                newVideo.pause();
                stopDrawing();

                //播放结束，当前播放时间等于视频时间
                document.getElementById("videoTimeCurrent").innerHTML = parent.videoeditself.videoTime;
                //parent.videoeditself.videoTimeCurrent = parent.videoeditself.videoTime;
                parent.videoeditself.videoPlay = 1;
                //播放结束，标志重新赋值为-1
                parent.videoeditself.texti = -1;
                parent.videoeditself.subtitlei = -1;
                parent.videoeditself.imagei = -1;
                parent.videoeditself.audioi = -1;
                parent.videoeditself.playOrPauseFlag = true;
                //console.log("end");
            }
            , false);

        //播放
        this.play = function () {
            newVideo.play();
        };

        //暂停
        this.pause = function () {
            newVideo.pause();
        };

        //播放\暂停切换
        this.playPause = function () {
            if (newVideo.paused) {
                this.play();
            } else {
                this.pause();
            }
        };

        //修改视频url
        this.change = function (src) {
            if (!src) { return; }
            newVideo.src = src;
        };

        //设置视频播放时间
        // this.videoTimeSet = function (time) {
        //     newVideo.currentTime = time;
        // }

        //设置视频倍速
        this.videoSpeedChange = function (speed) {
            newVideo.playbackRate = speed;
        }

        //cavans添加滤镜参数
        this.ctxFilter = function (param) {
            ctx.filter = param;
        }

        //设置封面图片url
        this.imageChange = function (src) {
            if (!src) { return; }
            newImage.src = src;
        }

        this.drawFrame = drawCanvas;
    }

    return VideoToCanvas;

})(window, document);