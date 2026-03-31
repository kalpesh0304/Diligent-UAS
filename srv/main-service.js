const cds = require("@sap/cds");
const ExcelJS = require('exceljs');



module.exports = cds.service.impl((srv) => {


    srv.on("CREATE", "Rule_Head", _rule_h_cre);

    srv.on("READ", "Rule_Head", _rule_h_read);

    srv.on("CREATE", "Rule_Item", _rule_i_cre);

    srv.on("READ", "Rule_Item", _rule_i_read);

    srv.on("READ", "Rule_Conf_Rep", _rule_conf_r);

    srv.on("READ", "User_Conf_Rep", _user_conf_r);

    srv.on("READ", "User_role_conf_r", _user_rul_conf_r);

    srv.on('downloadRCExcel', _role_Conf);

});


const _role_Conf = async (req) => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Role_Conflict');

    const stream = req._.res;

    var obj = [];
    const ODATA_A1 = await cds.connect.to('odata_api');

    const result_o = await ODATA_A1.send('GET',
        "/sap/opu/odata/sap/ZSOD_UAS_SRV/Rule_Conf_ReportSet?$format=json"
    ).then((result) => {
        // gObj = result;

        for (var a = 0; a < result.length; a++) {
            var str = {};
            str = result[a];
            obj.push(str);
        }
    }).catch((error) => {
        return "error:" + JSON.stringify(error.response);
    });

    // / Add Header Row
    sheet.columns = [
      { header: 'Role ID', key: 'Id' },
      { header: 'Role Name', key: 'Name' },
      { header: 'Rule', key: 'RuleId' },
      { header: 'Rule Name', key: 'Rule_Name' },
      { header: 'Confilct', key: 'ConfId' },
      { header: 'Confilct Name', key: 'ConfName' },
      { header: 'Auth Val - 1', key: 'AuthVal1' },
      { header: 'Auth Val - 2', key: 'AuthVal2' },
      { header: 'System', key: 'System' },
      { header: 'No. of User', key: 'User' },
      { header: 'Criticality', key: 'RiskCattxt' }
    ];

    // Add Data Rows
    sheet.addRows(obj);

    // Write to buffer

     // Set headers
     stream.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
     stream.setHeader('Content-Disposition', 'attachment; filename="RiskConflicts.xlsx"');

     await workbook.xlsx.write(stream);

     stream.end(); // Finalize response
    // const buffer = await workbook.xlsx.writeBuffer();

    // Set response headers for download
    // req._.res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    // req._.res.setHeader('Content-Disposition', 'attachment; filename="Role_Conflict.xlsx"');
    // req._.res.send(buffer);
};


const _user_rul_conf_r = async (request, next) => {

    var obj = [];

    const skip = parseInt(request.req.query.$skip) || 0;
    const top = parseInt(request.req.query.$top) || 100;

    const ODATA_A1 = await cds.connect.to('odata_api');

    const result_o = await ODATA_A1.send('GET',
        `/sap/opu/odata/sap/ZSOD_UAS_SRV/User_Role_Conf_ReportSet?$top=${top}&$skip=${skip}&$format=json`
    ).then((result) => {
        // gObj = result;

        for (var a = 0; a < result.length; a++) {
            var str = {};
            str = result[a];
            obj.push(str);
        }
    }).catch((error) => {
        return "error:" + JSON.stringify(error.response);
    });

    return obj;
};

const _user_conf_r = async (request, next) => {

    var obj = [];
    const skip = parseInt(request.req.query.$skip) || 0;
    const top = parseInt(request.req.query.$top) || 100;

    const ODATA_A1 = await cds.connect.to('odata_api');

    const result_o = await ODATA_A1.send('GET',
        `/sap/opu/odata/sap/ZSOD_UAS_SRV/User_Conf_ReportSet?$top=${top}&$skip=${skip}&$format=json`
    ).then((result) => {
        // gObj = result;

        for (var a = 0; a < result.length; a++) {
            var str = {};
            str = result[a];
            obj.push(str);
        }
    }).catch((error) => {
        return "error:" + JSON.stringify(error.response);
    });

    return obj;
};

const _rule_conf_r = async (request, next) => {

    var obj = [];
    const skip = parseInt(request.req.query.$skip) || 0;
    const top = parseInt(request.req.query.$top) || 100;

    const ODATA_A1 = await cds.connect.to('odata_api');

    const result_o = await ODATA_A1.send('GET',
        `/sap/opu/odata/sap/ZSOD_UAS_SRV/Rule_Conf_ReportSet?$top=${top}&$skip=${skip}&$format=json`
    ).then((result) => {
        // gObj = result;

        for (var a = 0; a < result.length; a++) {
            var str = {};
            str = result[a];
            obj.push(str);
        }
    }).catch((error) => {
        return "error:" + JSON.stringify(error.response);
    });

    return obj;
};

const _rule_i_cre = async (request, next) => {
    if (request.data.ConfId) {

        var check = '';

        var gObj = {};

        const ODATA_A1 = await cds.connect.to('odata_api');

        const result_o = await ODATA_A1.send('POST',
            "/sap/opu/odata/sap/ZSOD_UAS_SRV/Conflict_CreateSet",
            JSON.stringify(request.data),
            { "Content-Type": "application/json" }
        ).then((result) => {
            gObj = result;
            check = 'X';
        }).catch((error) => {
            return "error:" + JSON.stringify(error.response);
        });
    }

    if (check == 'X') {
        return gObj;
    }

};

const _rule_i_read = async (request, next) => {

    var obj = [];

     // 1. Get $skip and $top from request query (default if not present)
     const skip = parseInt(request.req.query.$skip) || 0;
     const top = parseInt(request.req.query.$top) || 100; // default to 100 if not provided

    const ODATA_A1 = await cds.connect.to('odata_api');

    const result_o = await ODATA_A1.send('GET',
       // "/sap/opu/odata/sap/ZSOD_UAS_SRV/Conflict_CreateSet?$top=${pageSize}&$skip=${skip}$filter=(" +  + ")&format=json"
         `/sap/opu/odata/sap/ZSOD_UAS_SRV/Conflict_CreateSet?$top=${top}&$skip=${skip}&$filter=${request.req.query.$filter}&$format=json`
    ).then((result) => {
        // gObj = result;

        for (var a = 0; a < result.length; a++) {
            var str = {};
            str = result[a];
            obj.push(str);
        }
    }).catch((error) => {
        return "error:" + JSON.stringify(error.response);
    });

    return obj;
};

const _rule_h_cre = async (request, next) => {
    if (request.data.RuleId) {

        var vf1 = new Date(request.data.RuleValidF);
        var vt1 = new Date(request.data.RuleValidT);
        var d1 = vf1.getTime();
        var d2 = vt1.getTime();

        var vf = "/Date(" + d1 + ")/";
        var vt = "/Date(" + d2 + ")/";

        var data = {
            "RuleId": request.data.RuleId,
            "RuleName": request.data.RuleName,
            "RuleDesc": request.data.RuleDesc,
            "RuleValidF": vf,
            "RuleValidT": vt
        };

        var check = '';

        const ODATA_A1 = await cds.connect.to('odata_api');

        const result_o = await ODATA_A1.send('POST',
            "/sap/opu/odata/sap/ZSOD_UAS_SRV/Rule_CreateSet",
            JSON.stringify(data),
            { "Content-Type": "application/json" }
        ).then((result) => {
            gObj = result;
            check = 'X';
            var d1 = eval('new ' + result.RuleValidF.replace(/\//g, ''));
            var d2 = eval('new ' + result.RuleValidT.replace(/\//g, ''));
            console.log(d1);
            gObj.RuleValidF = new Date(d1);
            gObj.RuleValidT = new Date(d2);
        }).catch((error) => {
            return "error:" + JSON.stringify(error.response);
        });
    }

    if (check == 'X') {
        return gObj;
    }

};

const _rule_h_read = async (request, next) => {

    var obj = [];
    const ODATA_A1 = await cds.connect.to('odata_api');

    const result_o = await ODATA_A1.send('GET',
        "/sap/opu/odata/sap/ZSOD_UAS_SRV/Rule_CreateSet?$format=json"
    ).then((result) => {
        // gObj = result;

        for (var a = 0; a < result.length; a++) {
            var str = {};
            str = result[a];

            if (result[a].RuleValidF != undefined && result[a].RuleValidF != '') {
                var d1 = eval('new ' + result[a].RuleValidF.replace(/\//g, ''));
                str.RuleValidF = new Date(d1);
            }

            if (result[a].RuleValidT != undefined && result[a].RuleValidT != '') {
                var d2 = eval('new ' + result[a].RuleValidT.replace(/\//g, ''));
                str.RuleValidT = new Date(d2);
            }
            obj.push(str);
        }
    }).catch((error) => {
        return "error:" + JSON.stringify(error.response);
    });

    return obj;
};