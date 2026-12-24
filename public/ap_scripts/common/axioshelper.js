var ap;
(function (ap) {
    var scripts;
    (function (scripts) {
        var common;
        (function (common) {
            //var baseURL = "http://" + acbbBasicConfig.wcf_IP + acbbBasicConfig.wcf_Name;
            var axioshelper = /** @class */ (function () {
                function axioshelper() {
                    this.publickey = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCqq4kultdcDBbBizA7Wi8R2LvukjVsbAu04zQ/2PLWaJlN5IK8IMwwARFMLBSsKUxBwUDbE8EqQVWpjaI6cCbKCg4seHrqEhecx27FElK/U+q7fh4Sh3VJYzyJZ+AlBueyimk0nw9YSCI0qoxBMjzGVdUZeOGPqhF+dilmFb4UfQIDAQAB";
                    //axios.get(axioshelper.baseurl+"/ap_scripts/config/acbb_basicconfig.acg").then(function (response) {
                    //    axios.defaults.baseURL = "http://" + response.data.wcf_IP + response.data.wcf_Name;
                    //}).catch(function (error) {
                    //    console.log(error);
                    //});
                    ////axios.defaults.baseURL = 'http://localhost/ACBB.Service/WCF/StudentInfoService.svc';
                    //axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
                }
                axioshelper.prototype.axios = function (url, params, callback) {
                    axios.get(url, { params: params }).then(function (response) {
                        callback(response.data);
                    }).catch(function (error) {
                        console.log(error);
                    });
                };
                //编码
                axioshelper.prototype.encrypt = function (str) {
                    var encrypt = new JSEncrypt();
                    encrypt.setPublicKey(this.publickey);
                    var encrypted = encrypt.encrypt(str);
                    return encrypted;
                };
                axioshelper.prototype.decrypt = function (str) {
                    var decrypt = new JSEncrypt();
                    decrypt.setPrivateKey($('#privkey').val());
                    var uncrypted = decrypt.decrypt(str);
                    return decrypt;
                };
                axioshelper.baseurl = "http://localhost/ACBB.Web2.0";
                return axioshelper;
            }());
            common.axioshelper = axioshelper;
            helper = new ap.scripts.common.axioshelper();
        })(common = scripts.common || (scripts.common = {}));
    })(scripts = ap.scripts || (ap.scripts = {}));
})(ap || (ap = {}));
