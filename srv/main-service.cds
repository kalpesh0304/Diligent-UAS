using { diligent.uas as uas } from '../db/schema';

service MainService{
  @cds.persistence.skip
  entity Home as projection on uas.home;
  @cds.persistence.skip
  entity Rule_Head as projection on uas.rule_h;

  @cds.persistence.skip
  entity Rule_Item as projection on uas.rule_i;

  @cds.persistence.skip
  entity Rule_Conf_Rep as projection on uas.rule_conf_r;

  @cds.persistence.skip
  entity User_Conf_Rep as projection on uas.user_conf_r;

    @cds.persistence.skip
  entity User_role_conf_r as projection on uas.user_role_conf_r;


  action downloadRCExcel() returns Binary;
}
