var ap;
(function (ap) {
    var utility;
    (function (utility) {
        var axioshelper;
        (function (axioshelper) {
            var ap_axiospackage = /** @class */ (function () {
                function ap_axiospackage() {
                    axios.defaults.headers.common['Content-Type'] = 'application/x-www-form-urlencoded';
                    axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
                    axios.defaults.headers.post['Access-Control-Allow-Origin'] = '*';
                }
                ap_axiospackage.prototype.get = function (url, data, successcallback) {
                    return axios.get(url, data)
                        .then(function (response) {
                        successcallback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                        successcallback(null);
                    });
                };
                ap_axiospackage.prototype.post1 = function (url, data, successcallback) {
                    //axios.defaults.headers.common['Content-Type'] = 'multipart/form-data'
                    //axios.defaults.headers.post['Content-Type'] = 'multipart/form-data'
                    axios.post(url, data)
                        .then(function (response) {
                        successcallback(response.data);
                    })
                        .catch(function (error) {
                        console.log(error);
                        successcallback(null);
                    });
                };
                ap_axiospackage.prototype.post = function (url, data, successcallback) {
                    axios.defaults.headers.common['Content-Type'] = 'application/x-www-form-urlencoded';
                    axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
                    axios.post(url, data)
                        .then(function (response) {
                        successcallback(response.data);
                    })
                        .catch(function (error) {
                        console.log(error);
                        successcallback(null);
                    });
                };
                return ap_axiospackage;
            }());
            axioshelper.ap_axiospackage = ap_axiospackage;
        })(axioshelper = utility.axioshelper || (utility.axioshelper = {}));
    })(utility = ap.utility || (ap.utility = {}));
})(ap || (ap = {}));
acbbAxioPackage = new ap.utility.axioshelper.ap_axiospackage();
