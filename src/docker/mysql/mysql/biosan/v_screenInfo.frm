TYPE=VIEW
query=select `info`.`mother_cert_id` AS `mother_cert_id`,`info`.`screening_center` AS `screening_center`,`info`.`screening_hos_name` AS `screening_hos_name`,`type`.`sex` AS `sex`,`info`.`baby_weight` AS `baby_weight`,`info`.`baby_birthday` AS `baby_birthday`,`info`.`baby_num` AS `baby_num`,`born`.`born_type` AS `born_type`,`info`.`pregnant_week` AS `pregnant_week`,`info`.`flag` AS `flag` from ((`biosan`.`screenInfos` `info` left join `biosan`.`sexType` `type` on((`type`.`id` = `info`.`baby_sex`))) left join `biosan`.`bornType` `born` on((`born`.`id` = `info`.`born_type`)))
md5=c2a242974491743d525eec410743ba29
updatable=0
algorithm=0
definer_user=root
definer_host=%
suid=1
with_check_option=0
timestamp=2022-03-14 02:13:21
create-version=1
source=select `info`.`mother_cert_id` AS `mother_cert_id`,`info`.`screening_center` AS `screening_center`,`info`.`screening_hos_name` AS `screening_hos_name`,`type`.`sex` AS `sex`,`info`.`baby_weight` AS `baby_weight`,`info`.`baby_birthday` AS `baby_birthday`,`info`.`baby_num` AS `baby_num`,`born`.`born_type` AS `born_type`,`info`.`pregnant_week` AS `pregnant_week`,`info`.`flag` AS `flag` from ((`screenInfos` `info` left join `sexType` `type` on((`type`.`id` = `info`.`baby_sex`))) left join `bornType` `born` on((`born`.`id` = `info`.`born_type`)))
client_cs_name=utf8mb4
connection_cl_name=utf8mb4_general_ci
view_body_utf8=select `info`.`mother_cert_id` AS `mother_cert_id`,`info`.`screening_center` AS `screening_center`,`info`.`screening_hos_name` AS `screening_hos_name`,`type`.`sex` AS `sex`,`info`.`baby_weight` AS `baby_weight`,`info`.`baby_birthday` AS `baby_birthday`,`info`.`baby_num` AS `baby_num`,`born`.`born_type` AS `born_type`,`info`.`pregnant_week` AS `pregnant_week`,`info`.`flag` AS `flag` from ((`biosan`.`screenInfos` `info` left join `biosan`.`sexType` `type` on((`type`.`id` = `info`.`baby_sex`))) left join `biosan`.`bornType` `born` on((`born`.`id` = `info`.`born_type`)))
