using {
  Currency,
  managed
} from '@sap/cds/common';

namespace diligent.uas;

@cds.persistence.exists
entity home : managed {
  key ID               : Integer;
      @mandatory title : localized String(111);
      descr            : localized String(1111);
      stock            : Integer;
      price            : Decimal;
      currency         : Currency;
};


@cds.persistence.exists
entity rule_h : managed {
  key RuleId     : String;
      RuleName   : String;
      RuleDesc   : String;
      RuleValidF : Date;
      RuleValidT : Date;

};

@cds.persistence.exists
entity rule_i : managed {
  key ConfId     : String;
      ConfName   : String;
      RuleId     : String;
      AuthTyp1   : String;
      AuthVal1   : String;
      AuthActvt1 : String;
      AuthTyp2   : String;
      AuthVal2   : String;
      AuthActvt2 : String;
      RiskCat    : String;
};


@cds.persistence.exists
entity rule_conf_r : managed {
  key Id         : String;
  key Name       : String;
  key Rule_Name  : String;
      System     : String;
      User       : String;
      Riskcat    : String;
      Riskcattxt : String;
      Rstate     : String;

};


@cds.persistence.exists
entity user_conf_r : managed {
  key Id         : String;
  key Name       : String;
  key Rule_Name  : String;
  key Unname     : String;
      System     : String;
      User       : String;
      Riskcat    : String;
      Riskcattxt : String;
      Rstate     : String;

};

@cds.persistence.exists
entity user_role_conf_r : managed {
  key Id         : String;
  key Name       : String;
  key Rule_Name  : String;
  key Unname     : String;
      System     : String;
      User       : String;
      Riskcat    : String;
      Riskcattxt : String;
      Rstate     : String;

};
