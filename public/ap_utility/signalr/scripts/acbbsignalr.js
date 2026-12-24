var ap_utilities;
(function (ap_utilities) {
    var SignalRConnection = /** @class */ (function () {
        function SignalRConnection() {
            //flase：未start  true：start
            this.SignalrStartState = false;
            this.GroupId = "9E8ADB8C-8D1A-483D-9207-ED20C6C91C20";
        }
        SignalRConnection.prototype.Init = function () {
            this.Connected();
            this.SendParams();
            this.Start();
            this.StateChange();
            this.DisConnected();
        };
        //连接
        SignalRConnection.prototype.Connected = function () {
            if (this.Connection) {
                return;
            }
            this.Connection = $.hubConnection("http://" + this.Ip + ":" + this.Port + "/signalr");
        };
        //开启
        SignalRConnection.prototype.Start = function () {
            this.Connection.start().done(function () {
                this.signalrStartState = true;
            });
        };
        //状态改变
        SignalRConnection.prototype.StateChange = function () {
            //状态改变
            this.Connection.stateChanged(
            //connecting: 0, connected: 1, reconnecting: 2, disconnected: 4 
            function (state) {
                //state.oldState
                //state.newState
                //alert(state.newState);
                switch (state.newState) {
                    case 1:
                        this.signalrStartState = true;
                        break;
                    case 4:
                        //disconnected 重连
                        //this.Connected();                            
                        //this.Start();
                        state.oldState = 2;
                        this.signalrStartState = false;
                        break;
                    default:
                        this.signalrStartState = false;
                        break;
                }
            }.bind(this));
        };
        //断开
        SignalRConnection.prototype.DisConnected = function () {
            this.Connection.disconnected(function () {
                this.signalrStartState = false;
            }.bind(this));
        };
        ////发送参数
        SignalRConnection.prototype.SendParams = function () {
            this.Connection.qs = {
                groupid: this.GroupId
            };
        };
        return SignalRConnection;
    }());
    ap_utilities.SignalRConnection = SignalRConnection;
    var SignalRHub = /** @class */ (function () {
        function SignalRHub() {
            this.doneState = false;
        }
        SignalRHub.prototype.Init = function () {
            if (!this.Connection) {
                alert("请设置SignalRHub的connection");
                return;
            }
            this.CreateHub();
            this.BeforeUnload();
        };
        //发送
        SignalRHub.prototype.Broadcast = function (hubMethod, params) {
            if (!this.Connection.signalrStartState) {
                this.Connection.start().done(function () {
                    this.Hub.invoke(hubMethod, params);
                }.bind(this));
                return;
            }
            this.Hub.invoke(hubMethod, params);
        };
        //接收
        SignalRHub.prototype.Receive = function (hubMethod, callBack) {
            this.Hub.on(hubMethod, function (msg) {
                callBack(msg);
            }.bind(this));
        };
        SignalRHub.prototype.CreateHub = function () {
            this.Hub = this.Connection.createHubProxy(this.HubName);
        };
        SignalRHub.prototype.BeforeUnload = function () {
            window.onbeforeunload = function () {
                this.Hub.connection.stop();
            }.bind(this);
        };
        return SignalRHub;
    }());
    ap_utilities.SignalRHub = SignalRHub;
})(ap_utilities || (ap_utilities = {}));
