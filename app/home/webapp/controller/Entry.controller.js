sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
	"use strict";

	return Controller.extend("diligent.com.uas.home.controller.Entry", {
		onInit() {
			var that = this;
			var oData = {
				activeConflicts: 10,
				activeRules: 2,
				systemsConnected: 1,
				recentConflicts: [
					{ user: "Rahul M", rule: "F001", severity: "HIGH", status: "Active", statusState: "Error" },
					{ user: "Amit", rule: "F001", severity: "MEDIUM", status: "Mitigated", statusState: "Warning" }
				]
			};


			// var sDataPath = sap.ui.require.toUrl("diligent/com/uas/home/model/ProcessFlowNodes.json");
			// var oModel = new JSONModel(sDataPath);
			// this.getView().setModel(oModel);

			// this.oProcessFlow = this.getView().byId("processflow");
			// this.oProcessFlow.updateModel();

			var oModel = new JSONModel(oData);
			this.getView().setModel(oModel);

			this.intializeModels();
			this.loadData();
			this.Role_R_loadData();
			this.Role_U_loadData();

		},


		onSearch : function(){
			this.Role_R_loadData();
		},

		onuasrC : function(){
          MessageToast.show("User Creation SUbmitted");
		},

		onRoleAdd: function(){

		},

		Role_U_loadData:function (){
			var addModel = this.getView().getModel("User_Rep");

			var aItems = [];

			const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
			for (var a = 0; a < 4; a++) {
				var newItem = {};
				if(a == 1){
					newItem.User = 'DG0072';
					newItem.Role = 'Z_FI_GL_MANAGER';
					newItem.Id   = 'Z_FI_GL_MANAGER';
					newItem.Name = 'Z_FI_GL_MANAGER';
					newItem.Rule_Name = 'FI Change Document'
					newItem.Risk = 'FI Change Document'
					newItem.System = 'Development';
					newItem.Riskcat = '4'

					newItem.UName = 'Rahul M'
					newItem.Depart = 'FI'
					newItem.LatL = '2024-07-23'
					newItem.NoD  = '191'
				}else if(a == 2){
					newItem.User = 'D001';
					newItem.Role = 'Z_FI_GL_MANAGER';

					newItem.Id   = 'Z_FI_GL_MANAGER';
					newItem.Name = 'Z_FI_GL_MANAGER';
					newItem.Rule_Name = 'FI Change Document'

					newItem.Risk = 'FI Change Document'
					newItem.System = 'Development';
					newItem.Riskcat = '2'

					newItem.UName = 'Atul S'
					newItem.Depart = 'Director'
					newItem.LatL = '2024-10-15'
					newItem.NoD  = '127'
				}else if(a == 3){
					newItem.User = 'DG0372';
					newItem.Role = 'Z_FI_GL_EXECUTIVE';

					newItem.Id   = 'Z_FI_GL_EXECUTIVE';
					newItem.Name = 'Z_FI_GL_EXECUTIVE';
					newItem.Rule_Name = 'FI Posting'

					newItem.Risk = 'FI Posting'
					newItem.System = 'Development';
					newItem.Riskcat = '3'

					newItem.UName = 'Arif A'
					newItem.Depart = 'FI'
					newItem.LatL = '2025-01-07'
					newItem.NoD  = '48'
				}else if(a == 0){
					newItem.User = 'DG0156';
					newItem.Role = 'Z_FI_GL_EXECUTIVE';

					newItem.Id   = 'Z_FI_GL_MANAGER';
					newItem.Name = 'Z_FI_GL_MANAGER';
					newItem.Rule_Name = 'FI Posting'

					newItem.Risk = 'FI Posting'
					newItem.System = 'Development';
					newItem.Riskcat = '5'

					newItem.UName = 'Hitesh V'
					newItem.Depart = 'Development'
					newItem.LatL = '2025-02-02'
					newItem.NoD  = '25'
				}

				if (newItem.Riskcat == '1' || newItem.Riskcat == '2') {
					newItem.RState = "Error";
				} else if (newItem.Riskcat == '3' || newItem.Riskcat == '4') {
					newItem.RState = "Warning";
				} else {
					newItem.RState = "Success";
				}

				switch (newItem.Riskcat) {
					case '1':
						newItem.RiskCattxt = 'Very Critical';
						break;
					case '2':
						newItem.RiskCattxt = 'Critical';
						break;
					case '3':
						newItem.RiskCattxt = 'High';
						break;
					case '4':
						newItem.RiskCattxt = 'Medium';
						break;
					case '5':
						newItem.RiskCattxt = 'Low';
						break;
				};

				aItems.push(newItem);
			}
			// addModel.setProperty("/SoDList", aItems);
			addModel.setData({ RoleList: aItems });
			addModel.refresh();
		},
		Role_R_loadData: function () {
			var that = this;
			var backendMstrModel = this.getOwnerComponent().getModel("mainService");
			var inputEnableModel = this.getView().getModel("inputEnableModel");

			var entityPath = "/Rule_Conf_Rep";
			inputEnableModel.setProperty("/busy", true);

			backendMstrModel.read(entityPath, {
				success: function (oData, response) {
					if (oData) {

						var addModel = that.getView().getModel("Role_Rep");

						var aItems = [];

						var cc = 0;

						var c2 = 0;

						const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
						for (var a = 0; a < oData.results.length; a++) {
							var newItem = {};
							newItem = oData.results[a];

							if (oData.results[a].Riskcat == '1' || oData.results[a].Riskcat == '2') {
								newItem.RState = "Error";
							} else if (oData.results[a].Riskcat == '3' || oData.results[a].Riskcat == '4') {
								newItem.RState = "Warning";
							} else {
								newItem.RState = "Success";
							}

							switch (oData.results[a].Riskcat) {
								case '1':
									cc = cc + 1;
									newItem.RiskCattxt = 'Very Critical';
									break;
								case '2':
									cc = cc + 1;
									newItem.RiskCattxt = 'Critical';
									break;
								case '3':
									c2 = c2 + 1;
									newItem.RiskCattxt = 'High';
									break;
								case '4':
									newItem.RiskCattxt = 'Medium';
									break;
								case '5':
									newItem.RiskCattxt = 'Low';
									break;
							};

							aItems.push(newItem);
						}
						// addModel.setProperty("/SoDList", aItems);
						addModel.setData({ RoleList: aItems });
						addModel.refresh();
						inputEnableModel.setProperty("/busy", false)
						inputEnableModel.setProperty("/RCount",aItems.length)
						inputEnableModel.setProperty("/RCCount",cc)
						inputEnableModel.setProperty("/RHCount",c2)
					}
				},
				error: function (oError) {
					if (oError.statusCode === '404')
						MessageToast.show();
					else {
						MessageToast.show("Error Load Data" + oError.responseText);

					}
					inputEnableModel.setProperty("/busy", false)
				}
			});

		},
		loadData: function () {

			var that = this;
			var backendMstrModel = this.getOwnerComponent().getModel("mainService");
			var inputEnableModel = this.getView().getModel("inputEnableModel");

			var entityPath = "/Rule_Head";
			inputEnableModel.setProperty("/busy", true);

			backendMstrModel.read(entityPath, {
				success: function (oData, response) {
					if (oData) {

						var addModel = that.getView().getModel("SoDHeaderModel");

						// var aItems = addModel.getProperty("/SoDList") || [];
						var aItems = [];

						const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
						for (var a = 0; a < oData.results.length; a++) {
							var newItem = {};
							newItem.SoD_ID = oData.results[a].RuleId;
							newItem.SoD_Name = oData.results[a].RuleName;
							newItem.SoD_Desc = oData.results[a].RuleDesc;
							newItem.SoD_Vf = formatter.format(oData.results[a].RuleValidF);
							newItem.SoD_Vt = formatter.format(oData.results[a].RuleValidT);
							newItem.change = true;
							aItems.push(newItem);
						}
						// addModel.setProperty("/SoDList", aItems);
						addModel.setData({ SoDList: aItems });
						addModel.refresh();
						inputEnableModel.setProperty("/busy", false)
					}
				},
				error: function (oError) {
					if (oError.statusCode === '404')
						MessageToast.show();
					else {
						MessageToast.show("Error Load Data" + oError.responseText);

					}
					inputEnableModel.setProperty("/busy", false)
				}
			});


		},

		loadData_Coflict: function () {

			debugger;

			var that = this;
			var backendMstrModel = this.getOwnerComponent().getModel("mainService");
			var inputEnableModel = this.getView().getModel("inputEnableModel");
			var addModel_h = this.getView().getModel("SoDHeaderModel");

			var oFilterID = new sap.ui.model.Filter("RuleId", sap.ui.model.FilterOperator.EQ, addModel_h.oData.SoD_ID);

			var entityPath = "/Rule_Item";
			inputEnableModel.setProperty("/busy", true);

			backendMstrModel.read(entityPath, {
				filters: [oFilterID],
				success: function (oData, response) {
					if (oData) {


						var addModel = that.getView().getModel("SoD_Item");

						// var aItems = addModel.getProperty("/SoDList") || [];
						var aItems = [];

						const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
						for (var a = 0; a < oData.results.length; a++) {
							var newItem = {};

							newItem = oData.results[a];

							if (oData.results[a].RiskCat == '1' || oData.results[a].RiskCat == '2') {
								newItem.RState = "Error";
							} else if (oData.results[a].RiskCat == '3' || oData.results[a].RiskCat == '4') {
								newItem.RState = "Warning";
							} else {
								newItem.RState = "Success";
							}

							switch (oData.results[a].RiskCat) {
								case '1':
									newItem.RiskCattxt = 'Very Critical';
									break;
								case '2':
									newItem.RiskCattxt = 'Critical';
									break;
								case '3':
									newItem.RiskCattxt = 'High';
									break;
								case '4':
									newItem.RiskCattxt = 'Medium';
									break;
								case '5':
									newItem.RiskCattxt = 'Low';
									break;
							};

							switch (oData.results[a].AuthTyp1) {
								case 'T':
									newItem.AuthTyp1txt = 'T-Code';
									break;
								case 'O':
									newItem.AuthTyp1txt = 'Object';
									break;
							};

							switch (oData.results[a].AuthTyp2) {
								case 'T':
									newItem.AuthTyp2txt = 'T-Code';
									break;
								case 'O':
									newItem.AuthTyp2txt = 'Object';
									break;
							};

							switch (oData.results[a].AuthActvt1) {
								case '01':
									newItem.AuthActvt1txt = 'Create';
									break;
								case '02':
									newItem.AuthActvt1txt = 'Change';
									break;
								case '03':
									newItem.AuthActvt1txt = 'Display';
									break;
							};

							switch (oData.results[a].AuthActvt2) {
								case '01':
									newItem.AuthActvt2txt = 'Create';
									break;
								case '02':
									newItem.AuthActvt2txt = 'Change';
									break;
								case '03':
									newItem.AuthActvt2txt = 'Display';
									break;
							};

							aItems.push(newItem);
						}

						addModel.setData({ SoDIList: aItems });
						addModel.refresh();
						inputEnableModel.setProperty("/busy", false)
					}
				},
				error: function (oError) {
					if (oError.statusCode === '404')
						MessageToast.show();
					else {
						MessageToast.show("Error Load Data" + oError.responseText);

					}
					inputEnableModel.setProperty("/busy", false)
				}
			});


		},

		intializeModels: function () {

			var SoDH = new JSONModel();
			this.getView().setModel(SoDH, "SoDHeaderModel");

			var SoDIt = new JSONModel();
			this.getView().setModel(SoDIt, "SoD_Item");

			var Role_rep = new JSONModel();
			this.getView().setModel(Role_rep, "Role_Rep");

			var User_Rep = new JSONModel();
			this.getView().setModel(User_Rep, "User_Rep");
	


			var SoDI = new JSONModel();
			this.getView().setModel(SoDI, "SoDI");

			var Inp = new JSONModel();
			Inp.setProperty("/isInputEnabled", true)
			this.getView().setModel(Inp, "inputEnableModel");


			var auth = [
				{
					"key": "T",
					"Name": "SAP Transcation Code"
				},
				{
					"key": "O",
					"Name": "SAP Object"
				}
			];
			var Auth_Typ = new JSONModel(auth);
			this.getView().setModel(Auth_Typ, "AuthhTyp");


			var Sys = [
				{
					"key": "0",
					"Name": "All"
				},
				{
					"key": "1",
					"Name": "Development"
				}
			];

			var Sys = new JSONModel(Sys);
			this.getView().setModel(Sys, "Sys");


			var Role_Selected = ["0"];


			var avt = [
				{
					"key": "01",
					"Name": "Create"
				},
				{
					"key": "02",
					"Name": "Edit"
				},
				{
					"key": "03",
					"Name": "Display"
				}
			];
			var Avt = new JSONModel(avt);
			this.getView().setModel(Avt, "Avt");


			var risk = [
				{
					"key": "1",
					"Name": "Very Critical"
				},
				{
					"key": "2",
					"Name": "Critical"
				},
				{
					"key": "3",
					"Name": "High"
				},
				{
					"key": "4",
					"Name": "Medium"
				},
				{
					"key": "5",
					"Name": "Low"
				}
			];
			var Auth_Cat = new JSONModel(risk);
			this.getView().setModel(Auth_Cat, "AuthhCat");


			var risk_f = [
				{
					"key": "0",
					"Name": "All Risk Factor"
				},
				{
					"key": "1",
					"Name": "Very Critical"
				},
				{
					"key": "2",
					"Name": "Critical"
				},
				{
					"key": "3",
					"Name": "High"
				},
				{
					"key": "4",
					"Name": "Medium"
				},
				{
					"key": "5",
					"Name": "Low"
				}
			];
			var Auth_Cat_f = new JSONModel(risk_f);
			this.getView().setModel(Auth_Cat_f, "AuthhCat_f");


		},
		onSoDitem: function (oEvent) {
			var spath = oEvent.getSource().getBindingContext("SoDHeaderModel").sPath.split("/")[2]
			var value = this.getView().getModel("SoDHeaderModel").oData.SoDList[spath]
			if (value.SoD_ID) {

				var inputEnableModel = this.getView().getModel("inputEnableModel");
				inputEnableModel.setProperty("/isInputEnabled", false)
				inputEnableModel.setProperty("/isInputEnabledID", false);

				var addModel = this.getView().getModel("SoDHeaderModel");


				const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
				const d1 = new Date(value.SoD_Vf);
				const d2 = new Date(value.SoD_Vt);
				const vf = formatter.format(d1.getTime());
				const vt = formatter.format(d2.getTime());

				addModel.setProperty("/SoD_ID", value.SoD_ID);
				addModel.setProperty("/SoD_Name", value.SoD_Name);
				addModel.setProperty("/SoD_Desc", value.SoD_Desc);
				addModel.setProperty("/SoD_Vf", vf);
				addModel.setProperty("/SoD_Vt", vt);

				this.loadData_Coflict();

				this.getSplitContObj().toDetail(this.createId("SOD_R_I"));
			}
		},
		onListItemPress: function (oEvent) {
			var sToPageId = oEvent.getParameter("listItem").getCustomData()[0].getValue();

			this.getSplitContObj().toDetail(this.createId(sToPageId));
		},
		getSplitContObj: function () {
			var result = this.byId("SplitContDemo");
			if (!result) {
				Log.error("SplitApp object can't be found");
			}
			return result;
		},
		onPressDetailBack: function () {
			this.getSplitContObj().backDetail();
		},
		onReprolepress : function (oEvent) {
			this.getSplitContObj().toDetail(this.createId("SOD_Rep_Role"));
		},

		onTerpress: function (oEvent) {
			this.getSplitContObj().toDetail(this.createId("SOD_Rep_Ter"));
		},
		onDorpress: function (oEvent) {
			this.getSplitContObj().toDetail(this.createId("SOD_Rep_Dor"));
		},
		onURpress: function (oEvent) {
			this.getSplitContObj().toDetail(this.createId("SOD_Rep_URole"));
		},
		onUserpress: function (oEvent) {
			this.getSplitContObj().toDetail(this.createId("SOD_Rep_User"));
		},
		async onCoNAddItem() {

			var inputEnableModel = this.getView().getModel("inputEnableModel");

			this.oDialog1 ??= await this.loadFragment({
				name: "diligent.com.uas.home.view.Conflict_Create_Form"
			});

			this.oDialog1.open();

		},
		async onSoDAddItem() {
			// create dialog lazily

			var inputEnableModel = this.getView().getModel("inputEnableModel");
			inputEnableModel.setProperty("/isInputEnabled", true)
			inputEnableModel.setProperty("/isInputEnabledID", true);

			this.oDialog ??= await this.loadFragment({
				name: "diligent.com.uas.home.view.Sodrule_Create_Add"
			});

			var addModel = this.getView().getModel("SoDHeaderModel");

			const d1 = new Date();
			const d2 = new Date(2040, 11, 31);
			const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
			const vf = formatter.format(d1);
			const vt = formatter.format(d2);

			addModel.setProperty("/SoD_ID", "");
			addModel.setProperty("/SoD_Name", "");
			addModel.setProperty("/SoD_Desc", "");
			addModel.setProperty("/SoD_Vf", vf);
			addModel.setProperty("/SoD_Vt", vt);

			this.oDialog.open();
		},

		async onCoNchange(oEvent) {
			debugger;
			var spath = oEvent.getSource().getBindingContext("SoD_Item").sPath.split("/")[2]
			var value = this.getView().getModel("SoD_Item").oData.SoDIList[spath]
			if (value.ConfId) {

				var addModel = this.getView().getModel("inputEnableModel");
				addModel.setProperty("/isInputEnabledC", true);
				addModel.setProperty("/isInputEnabledCID", false);


				this.oDialog1 ??= await this.loadFragment({
					name: "diligent.com.uas.home.view.Conflict_Create_Form"
				});

				var addModel = this.getView().getModel("SoD_Item");


				addModel.setProperty("/ConfId", value.ConfId);
				addModel.setProperty("/ConfName", value.ConfName);
				addModel.setProperty("/AuthTyp1", value.AuthTyp1);
				addModel.setProperty("/AuthVal1", value.AuthVal1);
				addModel.setProperty("/AuthActvt1", value.AuthActvt1);
				addModel.setProperty("/AuthTyp2", value.AuthTyp2);
				addModel.setProperty("/AuthVal2", value.AuthVal2);
				addModel.setProperty("/AuthActvt2", value.AuthActvt2);
				addModel.setProperty("/RiskCat", value.RiskCat);

				this.oDialog1.open();

			}
		},
		async onSoDchange(oEvent) {


			var spath = oEvent.getSource().getBindingContext("SoDHeaderModel").sPath.split("/")[2]
			var value = this.getView().getModel("SoDHeaderModel").oData.SoDList[spath]
			if (value.SoD_ID) {
				// pqcControllerRef.backendDelete(value, oEvent)

				var addModel = this.getView().getModel("inputEnableModel");
				addModel.setProperty("/isInputEnabled", true);
				addModel.setProperty("/isInputEnabledID", false);


				this.oDialog ??= await this.loadFragment({
					name: "diligent.com.uas.home.view.Sodrule_Create_Add"
				});

				var addModel = this.getView().getModel("SoDHeaderModel");


				const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'short' });
				const d1 = new Date(value.SoD_Vf);
				const d2 = new Date(value.SoD_Vt);
				const vf = formatter.format(d1.getTime());
				const vt = formatter.format(d2.getTime());

				addModel.setProperty("/SoD_ID", value.SoD_ID);
				addModel.setProperty("/SoD_Name", value.SoD_Name);
				addModel.setProperty("/SoD_Desc", value.SoD_Desc);
				addModel.setProperty("/SoD_Vf", vf);
				addModel.setProperty("/SoD_Vt", vt);

				this.oDialog.open();

			}
		},
		onCloseDialog() {
			// note: We don't need to chain to the pDialog promise, since this event handler
			// is only called from within the loaded dialog itself.
			this.byId("SoD_C_D").close();
		},

		onCloseCoNDialog() {
			this.byId("CoN_form").close();
		},
		onCoNSave() {

			debugger;
			var that = this;

			var addModel = this.getView().getModel("SoD_Item");
			var addModel_h = this.getView().getModel("SoDHeaderModel");
			var inputEnableModel = this.getView().getModel("inputEnableModel");


			var sod_rule_i = {
				ConfId: addModel.oData.ConfId,
				ConfName: addModel.oData.ConfName,
				RuleId: addModel_h.oData.SoD_ID,
				AuthTyp1: addModel.oData.AuthTyp1,
				AuthVal1: addModel.oData.AuthVal1,
				AuthActvt1: addModel.oData.AuthActvt1,
				AuthTyp2: addModel.oData.AuthTyp2,
				AuthVal2: addModel.oData.AuthVal2,
				AuthActvt2: addModel.oData.AuthActvt2,
				RiskCat: addModel.oData.RiskCat
			};

			inputEnableModel.setProperty("/busy", true);
			var backendMstrModel = this.getOwnerComponent().getModel("mainService"); {
				var entityPath = "/Rule_Item"
				backendMstrModel.create(entityPath, sod_rule_i, {
					success: function (oData, response) {
						MessageToast.show("Data Save Successfully");
						that.loadData_Coflict();
						that.byId("CoN_form").close();
						inputEnableModel.setProperty("/busy", false)
					},
					error: function (oError) {
						inputEnableModel.setProperty("/busy", false)
						MessageToast.show("Error Save Data" + oError.responseText);

					}
				});
			}
		},
		onSoDHSave() {


			var that = this;

			var addModel = this.getView().getModel("SoDHeaderModel");
			var inputEnableModel = this.getView().getModel("inputEnableModel");

			var vf = new Date(addModel.oData.SoD_Vf);
			var vt = new Date(addModel.oData.SoD_Vt);

			var sod_rule = {
				RuleId: addModel.oData.SoD_ID,
				RuleName: addModel.oData.SoD_Name,
				RuleDesc: addModel.oData.SoD_Desc,
				RuleValidF: vf,
				RuleValidT: vt
			};

			inputEnableModel.setProperty("/busy", true);
			var backendMstrModel = this.getOwnerComponent().getModel("mainService"); {
				var entityPath = "/Rule_Head"
				backendMstrModel.create(entityPath, sod_rule, {
					success: function (oData, response) {
						MessageToast.show("Data Save Successfully");
						that.loadData();
						that.byId("SoD_C_D").close();
						inputEnableModel.setProperty("/busy", false)
					},
					error: function (oError) {
						inputEnableModel.setProperty("/busy", false)
						MessageToast.show("Error Save Data" + oError.responseText);

					}
				});
			}
		},
		onAfterRendering: function () {
			var oSplitCont = this.getSplitContObj(),
				ref = oSplitCont.getDomRef() && oSplitCont.getDomRef().parentNode;
			// set all parent elements to 100% height, this should be done by app developer, but just in case
			if (ref && !ref._sapUI5HeightFixed) {
				ref._sapUI5HeightFixed = true;
				while (ref && ref !== document.documentElement) {
					var $ref = jQuery(ref);
					if ($ref.attr("data-sap-ui-root-content")) { // Shell as parent does this already
						break;
					}
					if (!ref.style.height) {
						ref.style.height = "100%";
					}
					ref = ref.parentNode;
				}
			}
		},
	});
});