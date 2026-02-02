TYPE=VIEW
query=select `detail`.`mother_cert_id` AS `mother_cert_id`,`detail`.`screen_register_time` AS `screen_register_time`,`detail`.`upper_limbs_spo2` AS `upper_limbs_spo2`,`detail`.`lower_limbs_spo2` AS `lower_limbs_spo2`,`detail`.`doctor_name` AS `doctor_name`,`voice`.`voice_analysis_result` AS `voice_analysis_result`,`detail`.`result_desc` AS `result_desc`,`patient`.`patient_type` AS `patient_type`,`detail`.`flag` AS `flag` from ((`biosan`.`screenDetails` `detail` left join `biosan`.`voice_analysic_type` `voice` on((`voice`.`id` = `detail`.`voice_analysis_result`))) left join `biosan`.`patientType` `patient` on((`patient`.`id` = `detail`.`patient_type`)))
md5=35639e6fd3c4717c8ca7f44ea68f4cde
updatable=0
algorithm=0
definer_user=root
definer_host=%
suid=1
with_check_option=0
timestamp=2022-03-14 02:12:30
create-version=1
source=select `detail`.`mother_cert_id` AS `mother_cert_id`,`detail`.`screen_register_time` AS `screen_register_time`,`detail`.`upper_limbs_spo2` AS `upper_limbs_spo2`,`detail`.`lower_limbs_spo2` AS `lower_limbs_spo2`,`detail`.`doctor_name` AS `doctor_name`,`voice`.`voice_analysis_result` AS `voice_analysis_result`,`detail`.`result_desc` AS `result_desc`,`patient`.`patient_type` AS `patient_type`,`detail`.`flag` AS `flag` from ((`screenDetails` `detail` left join `voice_analysic_type` `voice` on((`voice`.`id` = `detail`.`voice_analysis_result`))) left join `patientType` `patient` on((`patient`.`id` = `detail`.`patient_type`)))
client_cs_name=utf8mb4
connection_cl_name=utf8mb4_general_ci
view_body_utf8=select `detail`.`mother_cert_id` AS `mother_cert_id`,`detail`.`screen_register_time` AS `screen_register_time`,`detail`.`upper_limbs_spo2` AS `upper_limbs_spo2`,`detail`.`lower_limbs_spo2` AS `lower_limbs_spo2`,`detail`.`doctor_name` AS `doctor_name`,`voice`.`voice_analysis_result` AS `voice_analysis_result`,`detail`.`result_desc` AS `result_desc`,`patient`.`patient_type` AS `patient_type`,`detail`.`flag` AS `flag` from ((`biosan`.`screenDetails` `detail` left join `biosan`.`voice_analysic_type` `voice` on((`voice`.`id` = `detail`.`voice_analysis_result`))) left join `biosan`.`patientType` `patient` on((`patient`.`id` = `detail`.`patient_type`)))
