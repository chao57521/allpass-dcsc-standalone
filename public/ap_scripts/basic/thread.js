apThread = {};

apThread.Pool = function (name, count) {

    this.callbacks = {};
    this.filename = name;
    this.count = count || 4;
    this.queue = [];
    this.results = [];
    this.pool = [];
    this.working = {};
    this.uuid = 0;

    this.Router();

    return this;

};

apThread.Pool.prototype.Router = function () {

    if (arguments.callee._singletonInstance)
        return arguments.callee._singletonInstance;

    arguments.callee._singletonInstance = this;

    //this.lib = library;

    //var self = this;
    //var libStr=JSON.stringify(library);

    function  resp() {

        onmessage = function (e) {
            //console.log(e.data.lib[e.data.id]);

            //eval("var execOnMessage="+e.data.lib[e.data.id]);

            //生成闭包执行
            function evil(fn) {
                var Fn = Function;  //一个变量指向Function
                return new Fn('return ' + fn)();
            }

            var onMsg= evil(e.data.lib[e.data.id]);

            postMessage({result: onMsg.apply(null, e.data.arguments), id: e.data.id});
            //postMessage({result: 'test', id: e.data.id});

        };
    }

    // this.functionBody = "var selfStr=\"";
    // this.functionBody += libStr;
    // this.functionBody += "\";";

    this.functionBody  = resp.toString().trim().match(
        /^function\s*\w*\s*\([\w\s,]*\)\s*{([\w\W]*?)}$/
    )[1];

    this.start();

};



apThread.Pool.prototype.start = function () {
    this.fillPool();
    return this;
}

apThread.Pool.prototype.onfinish = function () {
};

apThread.Pool.prototype.addWork = function (lib ,function_name, arguments_array, callback) {

    var id = this.uuid++;
    this.callbacks[id] = callback;

    var funcs=[];
    for(var index in lib){
        if(typeof lib[index] ==='function'){
            funcs[id]= lib[index].toString();
        }
    }

    this.queue.push({lib: funcs ,func: function_name, arguments: arguments_array, 'id': id});
    this.processQueue();
    return this;

};

apThread.Pool.prototype.processQueue = function () {

    if (this.queue.length == 0 && this.pool.length == this.count) {

        if (this.onfinish)
            this.onfinish();

    } else {
        while (this.queue.length > 0 && this.pool.length > 0) {

            var unit = this.queue.shift();
            var worker = this.pool.shift();
            worker.id = unit.id;
            this.working[worker.id] = worker;
            var self = this;

            // we tell the worker what to do upon completing its task
            worker.onmessage = function (e) {

                var id = this.id;
                delete self.working[this.id];
                this.id = null;
                self.pool.push(this);

                try {

                    if (self.callbacks[id]) {
                        self.callbacks[id](e.data.result);
                        delete self.callbacks[id];
                    }

                } catch (error) {
                    console.warn(error);
                }

                self.processQueue();

            };

            worker.postMessage(unit);

        }
    }
    return this;
};

apThread.Pool.prototype.addWorker = function () {


    var w =  new Worker(window.URL.createObjectURL(
        new Blob([ this.functionBody ], { type: "text/javascript" })
    ));

    //var w = new Worker(this.filename);
    var self = this;

    this.pool.push(w);
    return this;

};

apThread.Pool.prototype.fillPool = function () {
    for (var i = 0; i < this.count; i++) {
        this.addWorker();
    }
};

//apThread.Pool.prototype.importScripts = function (arr) {
//    var worker = this.pool.shift();
//    arr.forEach(function (value, index, array) {
//        worker.importScripts(value);
//    })
//}




