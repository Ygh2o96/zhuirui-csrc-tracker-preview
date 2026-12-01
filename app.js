const P0_WAITING = {"asOf":"2026-11-21","calendar":{"holidays":["2017-01-01","2017-01-02","2017-01-27","2017-01-28","2017-01-29","2017-01-30","2017-01-31","2017-02-01","2017-02-02","2017-04-02","2017-04-03","2017-04-04","2017-05-01","2017-05-28","2017-05-29","2017-05-30","2017-10-01","2017-10-02","2017-10-03","2017-10-04","2017-10-05","2017-10-06","2017-10-07","2017-10-08","2018-01-01","2018-02-15","2018-02-16","2018-02-17","2018-02-18","2018-02-19","2018-02-20","2018-02-21","2018-04-05","2018-04-06","2018-04-07","2018-04-29","2018-04-30","2018-05-01","2018-06-18","2018-09-24","2018-10-01","2018-10-02","2018-10-03","2018-10-04","2018-10-05","2018-10-06","2018-10-07","2018-12-30","2018-12-31","2019-01-01","2019-02-04","2019-02-05","2019-02-06","2019-02-07","2019-02-08","2019-02-09","2019-02-10","2019-04-05","2019-05-01","2019-05-02","2019-05-03","2019-05-04","2019-06-07","2019-09-13","2019-10-01","2019-10-02","2019-10-03","2019-10-04","2019-10-05","2019-10-06","2019-10-07","2020-01-01","2020-01-24","2020-01-25","2020-01-26","2020-01-27","2020-01-28","2020-01-29","2020-01-30","2020-01-31","2020-02-01","2020-02-02","2020-04-04","2020-04-05","2020-04-06","2020-05-01","2020-05-02","2020-05-03","2020-05-04","2020-05-05","2020-06-25","2020-06-26","2020-06-27","2020-10-01","2020-10-02","2020-10-03","2020-10-04","2020-10-05","2020-10-06","2020-10-07","2020-10-08","2021-01-01","2021-01-02","2021-01-03","2021-02-11","2021-02-12","2021-02-13","2021-02-14","2021-02-15","2021-02-16","2021-02-17","2021-04-03","2021-04-04","2021-04-05","2021-05-01","2021-05-02","2021-05-03","2021-05-04","2021-05-05","2021-06-12","2021-06-13","2021-06-14","2021-09-19","2021-09-20","2021-09-21","2021-10-01","2021-10-02","2021-10-03","2021-10-04","2021-10-05","2021-10-06","2021-10-07","2022-01-01","2022-01-02","2022-01-03","2022-01-31","2022-02-01","2022-02-02","2022-02-03","2022-02-04","2022-02-05","2022-02-06","2022-04-03","2022-04-04","2022-04-05","2022-04-30","2022-05-01","2022-05-02","2022-05-03","2022-05-04","2022-06-03","2022-06-04","2022-06-05","2022-09-10","2022-09-11","2022-09-12","2022-10-01","2022-10-02","2022-10-03","2022-10-04","2022-10-05","2022-10-06","2022-10-07","2022-12-31","2023-01-01","2023-01-02","2023-01-21","2023-01-22","2023-01-23","2023-01-24","2023-01-25","2023-01-26","2023-01-27","2023-04-05","2023-04-29","2023-04-30","2023-05-01","2023-05-02","2023-05-03","2023-06-22","2023-06-23","2023-06-24","2023-09-29","2023-09-30","2023-10-01","2023-10-02","2023-10-03","2023-10-04","2023-10-05","2023-10-06","2024-01-01","2024-02-10","2024-02-11","2024-02-12","2024-02-13","2024-02-14","2024-02-15","2024-02-16","2024-02-17","2024-04-04","2024-04-05","2024-04-06","2024-05-01","2024-05-02","2024-05-03","2024-05-04","2024-05-05","2024-06-10","2024-09-15","2024-09-16","2024-09-17","2024-10-01","2024-10-02","2024-10-03","2024-10-04","2024-10-05","2024-10-06","2024-10-07","2025-01-01","2025-01-28","2025-01-29","2025-01-30","2025-01-31","2025-02-01","2025-02-02","2025-02-03","2025-02-04","2025-04-04","2025-04-05","2025-04-06","2025-05-01","2025-05-02","2025-05-03","2025-05-04","2025-05-05","2025-05-31","2025-06-01","2025-06-02","2025-10-01","2025-10-02","2025-10-03","2025-10-04","2025-10-05","2025-10-06","2025-10-07","2025-10-08","2026-01-01","2026-01-02","2026-01-03","2026-02-15","2026-02-16","2026-02-17","2026-02-18","2026-02-19","2026-02-20","2026-02-21","2026-02-22","2026-02-23","2026-04-04","2026-04-05","2026-04-06","2026-05-01","2026-05-02","2026-05-03","2026-05-04","2026-05-05","2026-06-19","2026-06-20","2026-06-21","2026-09-25","2026-09-26","2026-09-27","2026-10-01","2026-10-02","2026-10-03","2026-10-04","2026-10-05","2026-10-06","2026-10-07","2027-01-01","2027-01-02","2027-01-03","2027-02-05","2027-02-06","2027-02-07","2027-02-08","2027-02-09","2027-02-10","2027-02-11","2027-02-12","2027-02-13","2027-04-03","2027-04-04","2027-04-05","2027-05-01","2027-05-02","2027-05-03","2027-05-04","2027-05-05","2027-06-09","2027-09-15","2027-10-01","2027-10-02","2027-10-03","2027-10-04","2027-10-05","2027-10-06","2027-10-07"],"workdays":["2017-01-22","2017-02-04","2017-04-01","2017-05-27","2017-09-30","2018-02-11","2018-02-24","2018-04-08","2018-04-28","2018-09-29","2018-09-30","2018-12-29","2019-02-02","2019-02-03","2019-04-28","2019-05-05","2019-09-29","2019-10-12","2020-01-19","2020-04-26","2020-05-09","2020-06-28","2020-09-27","2020-10-10","2021-02-07","2021-02-20","2021-04-25","2021-05-08","2021-09-18","2021-09-26","2021-10-09","2022-01-29","2022-01-30","2022-04-02","2022-04-24","2022-05-07","2022-10-08","2022-10-09","2023-01-28","2023-01-29","2023-04-23","2023-05-06","2023-06-25","2023-10-07","2023-10-08","2024-02-04","2024-02-18","2024-04-07","2024-04-28","2024-05-11","2024-09-14","2024-09-29","2024-10-12","2025-01-26","2025-02-08","2025-04-27","2025-09-28","2025-10-11","2026-01-04","2026-02-14","2026-02-28","2026-05-09","2026-09-20","2026-10-10","2027-01-31","2027-02-14","2027-05-08","2027-09-26","2027-10-09"],"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027]},"dates":{"2019-04-08":{"calendar":2784,"business":1900},"2019-12-31":{"calendar":2517,"business":1715},"2020-07-10":{"calendar":2325,"business":1586},"2020-10-08":{"calendar":2235,"business":1527},"2021-02-10":{"calendar":2110,"business":1437},"2021-03-29":{"calendar":2063,"business":1408},"2021-04-14":{"calendar":2047,"business":1397},"2021-04-30":{"calendar":2031,"business":1384},"2021-05-31":{"calendar":2000,"business":1365},"2021-06-15":{"calendar":1985,"business":1355},"2021-06-24":{"calendar":1976,"business":1348},"2021-06-29":{"calendar":1971,"business":1345},"2021-06-30":{"calendar":1970,"business":1344},"2021-08-13":{"calendar":1926,"business":1312},"2021-08-25":{"calendar":1914,"business":1304},"2021-09-30":{"calendar":1878,"business":1278},"2021-10-29":{"calendar":1849,"business":1261},"2022-01-10":{"calendar":1776,"business":1211},"2022-01-24":{"calendar":1762,"business":1201},"2022-02-25":{"calendar":1730,"business":1180},"2022-02-28":{"calendar":1727,"business":1179},"2022-03-30":{"calendar":1697,"business":1157},"2022-04-19":{"calendar":1677,"business":1144},"2022-04-29":{"calendar":1667,"business":1135},"2022-05-20":{"calendar":1646,"business":1122},"2022-05-24":{"calendar":1642,"business":1120},"2022-05-27":{"calendar":1639,"business":1117},"2022-05-30":{"calendar":1636,"business":1116},"2022-05-31":{"calendar":1635,"business":1115},"2022-06-07":{"calendar":1628,"business":1111},"2022-06-15":{"calendar":1620,"business":1105},"2022-06-16":{"calendar":1619,"business":1104},"2022-06-17":{"calendar":1618,"business":1103},"2022-06-27":{"calendar":1608,"business":1097},"2022-06-28":{"calendar":1607,"business":1096},"2022-06-29":{"calendar":1606,"business":1095},"2022-06-30":{"calendar":1605,"business":1094},"2022-07-06":{"calendar":1599,"business":1090},"2022-07-21":{"calendar":1584,"business":1079},"2022-09-09":{"calendar":1534,"business":1043},"2022-10-24":{"calendar":1489,"business":1016},"2022-10-28":{"calendar":1485,"business":1012},"2022-11-09":{"calendar":1473,"business":1004},"2022-11-17":{"calendar":1465,"business":998},"2022-11-21":{"calendar":1461,"business":996},"2022-11-22":{"calendar":1460,"business":995},"2022-11-25":{"calendar":1457,"business":992},"2022-12-07":{"calendar":1445,"business":984},"2022-12-08":{"calendar":1444,"business":983},"2022-12-09":{"calendar":1443,"business":982},"2022-12-14":{"calendar":1438,"business":979},"2022-12-15":{"calendar":1437,"business":978},"2022-12-29":{"calendar":1423,"business":968},"2022-12-30":{"calendar":1422,"business":967},"2023-01-13":{"calendar":1408,"business":958},"2023-01-26":{"calendar":1395,"business":953},"2023-01-31":{"calendar":1390,"business":949},"2023-02-01":{"calendar":1389,"business":948},"2023-02-13":{"calendar":1377,"business":940},"2023-02-20":{"calendar":1370,"business":935},"2023-02-21":{"calendar":1369,"business":934},"2023-02-24":{"calendar":1366,"business":931},"2023-02-27":{"calendar":1363,"business":930},"2023-02-28":{"calendar":1362,"business":929},"2023-03-03":{"calendar":1359,"business":926},"2023-03-10":{"calendar":1352,"business":921},"2023-03-13":{"calendar":1349,"business":920},"2023-03-14":{"calendar":1348,"business":919},"2023-03-16":{"calendar":1346,"business":917},"2023-03-20":{"calendar":1342,"business":915},"2023-03-26":{"calendar":1336,"business":911},"2023-03-28":{"calendar":1334,"business":909},"2023-03-29":{"calendar":1333,"business":908},"2023-03-30":{"calendar":1332,"business":907},"2023-03-31":{"calendar":1331,"business":906},"2023-04-03":{"calendar":1328,"business":905},"2023-04-04":{"calendar":1327,"business":904},"2023-04-11":{"calendar":1320,"business":900},"2023-04-13":{"calendar":1318,"business":898},"2023-04-20":{"calendar":1311,"business":893},"2023-04-24":{"calendar":1307,"business":890},"2023-04-28":{"calendar":1303,"business":886},"2023-05-05":{"calendar":1296,"business":884},"2023-05-10":{"calendar":1291,"business":880},"2023-05-11":{"calendar":1290,"business":879},"2023-05-16":{"calendar":1285,"business":876},"2023-05-22":{"calendar":1279,"business":872},"2023-05-25":{"calendar":1276,"business":869},"2023-05-29":{"calendar":1272,"business":867},"2023-05-30":{"calendar":1271,"business":866},"2023-05-31":{"calendar":1270,"business":865},"2023-06-01":{"calendar":1269,"business":864},"2023-06-06":{"calendar":1264,"business":861},"2023-06-07":{"calendar":1263,"business":860},"2023-06-08":{"calendar":1262,"business":859},"2023-06-11":{"calendar":1259,"business":858},"2023-06-12":{"calendar":1258,"business":857},"2023-06-13":{"calendar":1257,"business":856},"2023-06-16":{"calendar":1254,"business":853},"2023-06-19":{"calendar":1251,"business":852},"2023-06-21":{"calendar":1249,"business":850},"2023-06-25":{"calendar":1245,"business":849},"2023-06-27":{"calendar":1243,"business":847},"2023-06-28":{"calendar":1242,"business":846},"2023-06-29":{"calendar":1241,"business":845},"2023-06-30":{"calendar":1240,"business":844},"2023-07-09":{"calendar":1231,"business":839},"2023-07-25":{"calendar":1215,"business":827},"2023-07-31":{"calendar":1209,"business":823},"2023-08-03":{"calendar":1206,"business":820},"2023-08-08":{"calendar":1201,"business":817},"2023-08-10":{"calendar":1199,"business":815},"2023-08-11":{"calendar":1198,"business":814},"2023-08-15":{"calendar":1194,"business":812},"2023-08-17":{"calendar":1192,"business":810},"2023-08-18":{"calendar":1191,"business":809},"2023-08-21":{"calendar":1188,"business":808},"2023-08-22":{"calendar":1187,"business":807},"2023-08-25":{"calendar":1184,"business":804},"2023-08-28":{"calendar":1181,"business":803},"2023-08-30":{"calendar":1179,"business":801},"2023-09-04":{"calendar":1174,"business":798},"2023-09-08":{"calendar":1170,"business":794},"2023-09-19":{"calendar":1159,"business":787},"2023-09-20":{"calendar":1158,"business":786},"2023-09-22":{"calendar":1156,"business":784},"2023-09-27":{"calendar":1151,"business":781},"2023-09-28":{"calendar":1150,"business":780},"2023-09-29":{"calendar":1149,"business":780},"2023-10-03":{"calendar":1145,"business":780},"2023-10-04":{"calendar":1144,"business":780},"2023-10-05":{"calendar":1143,"business":780},"2023-10-06":{"calendar":1142,"business":780},"2023-10-24":{"calendar":1124,"business":766},"2023-11-03":{"calendar":1114,"business":758},"2023-11-10":{"calendar":1107,"business":753},"2023-11-17":{"calendar":1100,"business":748},"2023-11-22":{"calendar":1095,"business":745},"2023-11-30":{"calendar":1087,"business":739},"2023-12-01":{"calendar":1086,"business":738},"2023-12-04":{"calendar":1083,"business":737},"2023-12-05":{"calendar":1082,"business":736},"2023-12-15":{"calendar":1072,"business":728},"2023-12-28":{"calendar":1059,"business":719},"2023-12-29":{"calendar":1058,"business":718},"2024-01-02":{"calendar":1054,"business":717},"2024-01-11":{"calendar":1045,"business":710},"2024-01-12":{"calendar":1044,"business":709},"2024-01-16":{"calendar":1040,"business":707},"2024-01-22":{"calendar":1034,"business":703},"2024-01-26":{"calendar":1030,"business":699},"2024-01-29":{"calendar":1027,"business":698},"2024-01-30":{"calendar":1026,"business":697},"2024-02-01":{"calendar":1024,"business":695},"2024-02-06":{"calendar":1019,"business":691},"2024-02-09":{"calendar":1016,"business":688},"2024-02-14":{"calendar":1011,"business":688},"2024-02-22":{"calendar":1003,"business":683},"2024-02-23":{"calendar":1002,"business":682},"2024-02-26":{"calendar":999,"business":681},"2024-02-27":{"calendar":998,"business":680},"2024-02-28":{"calendar":997,"business":679},"2024-02-29":{"calendar":996,"business":678},"2024-03-04":{"calendar":992,"business":676},"2024-03-06":{"calendar":990,"business":674},"2024-03-08":{"calendar":988,"business":672},"2024-03-12":{"calendar":984,"business":670},"2024-03-15":{"calendar":981,"business":667},"2024-03-18":{"calendar":978,"business":666},"2024-03-19":{"calendar":977,"business":665},"2024-03-20":{"calendar":976,"business":664},"2024-03-22":{"calendar":974,"business":662},"2024-03-25":{"calendar":971,"business":661},"2024-03-26":{"calendar":970,"business":660},"2024-03-27":{"calendar":969,"business":659},"2024-03-28":{"calendar":968,"business":658},"2024-04-03":{"calendar":962,"business":654},"2024-04-08":{"calendar":957,"business":652},"2024-04-19":{"calendar":946,"business":643},"2024-04-22":{"calendar":943,"business":642},"2024-04-26":{"calendar":939,"business":638},"2024-04-29":{"calendar":936,"business":636},"2024-04-30":{"calendar":935,"business":635},"2024-05-03":{"calendar":932,"business":635},"2024-05-10":{"calendar":925,"business":630},"2024-05-13":{"calendar":922,"business":628},"2024-05-15":{"calendar":920,"business":626},"2024-05-16":{"calendar":919,"business":625},"2024-05-17":{"calendar":918,"business":624},"2024-05-27":{"calendar":908,"business":618},"2024-05-28":{"calendar":907,"business":617},"2024-05-30":{"calendar":905,"business":615},"2024-05-31":{"calendar":904,"business":614},"2024-06-12":{"calendar":892,"business":607},"2024-06-25":{"calendar":879,"business":598},"2024-06-26":{"calendar":878,"business":597},"2024-06-27":{"calendar":877,"business":596},"2024-06-28":{"calendar":876,"business":595},"2024-07-01":{"calendar":873,"business":594},"2024-07-10":{"calendar":864,"business":587},"2024-07-16":{"calendar":858,"business":583},"2024-07-18":{"calendar":856,"business":581},"2024-07-24":{"calendar":850,"business":577},"2024-07-26":{"calendar":848,"business":575},"2024-07-29":{"calendar":845,"business":574},"2024-07-30":{"calendar":844,"business":573},"2024-07-31":{"calendar":843,"business":572},"2024-08-12":{"calendar":831,"business":564},"2024-08-23":{"calendar":820,"business":555},"2024-08-26":{"calendar":817,"business":554},"2024-08-27":{"calendar":816,"business":553},"2024-08-30":{"calendar":813,"business":550},"2024-09-02":{"calendar":810,"business":549},"2024-09-13":{"calendar":799,"business":540},"2024-09-19":{"calendar":793,"business":537},"2024-09-20":{"calendar":792,"business":536},"2024-09-22":{"calendar":790,"business":536},"2024-09-26":{"calendar":786,"business":532},"2024-09-29":{"calendar":783,"business":530},"2024-09-30":{"calendar":782,"business":529},"2024-10-01":{"calendar":781,"business":529},"2024-10-04":{"calendar":778,"business":529},"2024-10-09":{"calendar":773,"business":527},"2024-10-14":{"calendar":768,"business":523},"2024-10-29":{"calendar":753,"business":512},"2024-10-31":{"calendar":751,"business":510},"2024-11-01":{"calendar":750,"business":509},"2024-11-07":{"calendar":744,"business":505},"2024-11-08":{"calendar":743,"business":504},"2024-11-12":{"calendar":739,"business":502},"2024-11-13":{"calendar":738,"business":501},"2024-11-15":{"calendar":736,"business":499},"2024-11-18":{"calendar":733,"business":498},"2024-11-22":{"calendar":729,"business":494},"2024-11-24":{"calendar":727,"business":494},"2024-11-25":{"calendar":726,"business":493},"2024-11-28":{"calendar":723,"business":490},"2024-11-29":{"calendar":722,"business":489},"2024-12-02":{"calendar":719,"business":488},"2024-12-03":{"calendar":718,"business":487},"2024-12-04":{"calendar":717,"business":486},"2024-12-06":{"calendar":715,"business":484},"2024-12-08":{"calendar":713,"business":484},"2024-12-09":{"calendar":712,"business":483},"2024-12-11":{"calendar":710,"business":481},"2024-12-12":{"calendar":709,"business":480},"2024-12-13":{"calendar":708,"business":479},"2024-12-15":{"calendar":706,"business":479},"2024-12-16":{"calendar":705,"business":478},"2024-12-20":{"calendar":701,"business":474},"2024-12-23":{"calendar":698,"business":473},"2024-12-27":{"calendar":694,"business":469},"2024-12-30":{"calendar":691,"business":468},"2024-12-31":{"calendar":690,"business":467},"2025-01-01":{"calendar":689,"business":467},"2025-01-02":{"calendar":688,"business":466},"2025-01-03":{"calendar":687,"business":465},"2025-01-06":{"calendar":684,"business":464},"2025-01-13":{"calendar":677,"business":459},"2025-01-15":{"calendar":675,"business":457},"2025-01-16":{"calendar":674,"business":456},"2025-01-17":{"calendar":673,"business":455},"2025-01-20":{"calendar":670,"business":454},"2025-01-21":{"calendar":669,"business":453},"2025-01-23":{"calendar":667,"business":451},"2025-01-24":{"calendar":666,"business":450},"2025-01-27":{"calendar":663,"business":448},"2025-01-28":{"calendar":662,"business":448},"2025-02-07":{"calendar":652,"business":445},"2025-02-11":{"calendar":648,"business":442},"2025-02-13":{"calendar":646,"business":440},"2025-02-14":{"calendar":645,"business":439},"2025-02-17":{"calendar":642,"business":438},"2025-02-18":{"calendar":641,"business":437},"2025-02-20":{"calendar":639,"business":435},"2025-02-21":{"calendar":638,"business":434},"2025-02-24":{"calendar":635,"business":433},"2025-02-25":{"calendar":634,"business":432},"2025-02-26":{"calendar":633,"business":431},"2025-02-27":{"calendar":632,"business":430},"2025-02-28":{"calendar":631,"business":429},"2025-03-07":{"calendar":624,"business":424},"2025-03-11":{"calendar":620,"business":422},"2025-03-21":{"calendar":610,"business":414},"2025-03-25":{"calendar":606,"business":412},"2025-03-30":{"calendar":601,"business":409},"2025-03-31":{"calendar":600,"business":408},"2025-04-03":{"calendar":597,"business":405},"2025-04-08":{"calendar":592,"business":403},"2025-04-09":{"calendar":591,"business":402},"2025-04-10":{"calendar":590,"business":401},"2025-04-11":{"calendar":589,"business":400},"2025-04-14":{"calendar":586,"business":399},"2025-04-15":{"calendar":585,"business":398},"2025-04-16":{"calendar":584,"business":397},"2025-04-17":{"calendar":583,"business":396},"2025-04-18":{"calendar":582,"business":395},"2025-04-22":{"calendar":578,"business":393},"2025-04-23":{"calendar":577,"business":392},"2025-04-25":{"calendar":575,"business":390},"2025-04-28":{"calendar":572,"business":388},"2025-04-29":{"calendar":571,"business":387},"2025-04-30":{"calendar":570,"business":386},"2025-05-02":{"calendar":568,"business":386},"2025-05-07":{"calendar":563,"business":384},"2025-05-09":{"calendar":561,"business":382},"2025-05-16":{"calendar":554,"business":377},"2025-05-19":{"calendar":551,"business":376},"2025-05-22":{"calendar":548,"business":373},"2025-05-23":{"calendar":547,"business":372},"2025-05-26":{"calendar":544,"business":371},"2025-05-27":{"calendar":543,"business":370},"2025-05-28":{"calendar":542,"business":369},"2025-05-29":{"calendar":541,"business":368},"2025-05-30":{"calendar":540,"business":367},"2025-06-01":{"calendar":538,"business":367},"2025-06-03":{"calendar":536,"business":366},"2025-06-04":{"calendar":535,"business":365},"2025-06-08":{"calendar":531,"business":363},"2025-06-09":{"calendar":530,"business":362},"2025-06-10":{"calendar":529,"business":361},"2025-06-11":{"calendar":528,"business":360},"2025-06-13":{"calendar":526,"business":358},"2025-06-16":{"calendar":523,"business":357},"2025-06-17":{"calendar":522,"business":356},"2025-06-18":{"calendar":521,"business":355},"2025-06-19":{"calendar":520,"business":354},"2025-06-20":{"calendar":519,"business":353},"2025-06-23":{"calendar":516,"business":352},"2025-06-25":{"calendar":514,"business":350},"2025-06-26":{"calendar":513,"business":349},"2025-06-27":{"calendar":512,"business":348},"2025-06-29":{"calendar":510,"business":348},"2025-06-30":{"calendar":509,"business":347},"2025-07-01":{"calendar":508,"business":346},"2025-07-07":{"calendar":502,"business":342},"2025-07-08":{"calendar":501,"business":341},"2025-07-09":{"calendar":500,"business":340},"2025-07-10":{"calendar":499,"business":339},"2025-07-11":{"calendar":498,"business":338},"2025-07-15":{"calendar":494,"business":336},"2025-07-16":{"calendar":493,"business":335},"2025-07-18":{"calendar":491,"business":333},"2025-07-21":{"calendar":488,"business":332},"2025-07-22":{"calendar":487,"business":331},"2025-07-24":{"calendar":485,"business":329},"2025-07-25":{"calendar":484,"business":328},"2025-07-29":{"calendar":480,"business":326},"2025-07-30":{"calendar":479,"business":325},"2025-07-31":{"calendar":478,"business":324},"2025-08-01":{"calendar":477,"business":323},"2025-08-06":{"calendar":472,"business":320},"2025-08-07":{"calendar":471,"business":319},"2025-08-12":{"calendar":466,"business":316},"2025-08-13":{"calendar":465,"business":315},"2025-08-14":{"calendar":464,"business":314},"2025-08-15":{"calendar":463,"business":313},"2025-08-18":{"calendar":460,"business":312},"2025-08-20":{"calendar":458,"business":310},"2025-08-21":{"calendar":457,"business":309},"2025-08-22":{"calendar":456,"business":308},"2025-08-25":{"calendar":453,"business":307},"2025-08-26":{"calendar":452,"business":306},"2025-08-27":{"calendar":451,"business":305},"2025-08-28":{"calendar":450,"business":304},"2025-08-29":{"calendar":449,"business":303},"2025-08-31":{"calendar":447,"business":303},"2025-09-02":{"calendar":445,"business":301},"2025-09-04":{"calendar":443,"business":299},"2025-09-05":{"calendar":442,"business":298},"2025-09-08":{"calendar":439,"business":297},"2025-09-09":{"calendar":438,"business":296},"2025-09-10":{"calendar":437,"business":295},"2025-09-11":{"calendar":436,"business":294},"2025-09-12":{"calendar":435,"business":293},"2025-09-15":{"calendar":432,"business":292},"2025-09-16":{"calendar":431,"business":291},"2025-09-19":{"calendar":428,"business":288},"2025-09-22":{"calendar":425,"business":287},"2025-09-23":{"calendar":424,"business":286},"2025-09-24":{"calendar":423,"business":285},"2025-09-25":{"calendar":422,"business":284},"2025-09-26":{"calendar":421,"business":283},"2025-09-28":{"calendar":419,"business":282},"2025-09-29":{"calendar":418,"business":281},"2025-09-30":{"calendar":417,"business":280},"2025-10-02":{"calendar":415,"business":280},"2025-10-05":{"calendar":412,"business":280},"2025-10-08":{"calendar":409,"business":280},"2025-10-09":{"calendar":408,"business":279},"2025-10-10":{"calendar":407,"business":278},"2025-10-11":{"calendar":406,"business":277},"2025-10-13":{"calendar":404,"business":276},"2025-10-14":{"calendar":403,"business":275},"2025-10-15":{"calendar":402,"business":274},"2025-10-16":{"calendar":401,"business":273},"2025-10-17":{"calendar":400,"business":272},"2025-10-20":{"calendar":397,"business":271},"2025-10-22":{"calendar":395,"business":269},"2025-10-23":{"calendar":394,"business":268},"2025-10-24":{"calendar":393,"business":267},"2025-10-27":{"calendar":390,"business":266},"2025-10-28":{"calendar":389,"business":265},"2025-10-29":{"calendar":388,"business":264},"2025-10-30":{"calendar":387,"business":263},"2025-10-31":{"calendar":386,"business":262},"2025-11-02":{"calendar":384,"business":262},"2025-11-03":{"calendar":383,"business":261},"2025-11-05":{"calendar":381,"business":259},"2025-11-06":{"calendar":380,"business":258},"2025-11-07":{"calendar":379,"business":257},"2025-11-10":{"calendar":376,"business":256},"2025-11-11":{"calendar":375,"business":255},"2025-11-12":{"calendar":374,"business":254},"2025-11-13":{"calendar":373,"business":253},"2025-11-14":{"calendar":372,"business":252},"2025-11-17":{"calendar":369,"business":251},"2025-11-18":{"calendar":368,"business":250},"2025-11-20":{"calendar":366,"business":248},"2025-11-21":{"calendar":365,"business":247},"2025-11-22":{"calendar":364,"business":247},"2025-11-24":{"calendar":362,"business":246},"2025-11-25":{"calendar":361,"business":245},"2025-11-26":{"calendar":360,"business":244},"2025-11-27":{"calendar":359,"business":243},"2025-11-28":{"calendar":358,"business":242},"2025-11-30":{"calendar":356,"business":242},"2025-12-01":{"calendar":355,"business":241},"2025-12-02":{"calendar":354,"business":240},"2025-12-03":{"calendar":353,"business":239},"2025-12-04":{"calendar":352,"business":238},"2025-12-05":{"calendar":351,"business":237},"2025-12-06":{"calendar":350,"business":237},"2025-12-08":{"calendar":348,"business":236},"2025-12-09":{"calendar":347,"business":235},"2025-12-10":{"calendar":346,"business":234},"2025-12-11":{"calendar":345,"business":233},"2025-12-12":{"calendar":344,"business":232},"2025-12-14":{"calendar":342,"business":232},"2025-12-15":{"calendar":341,"business":231},"2025-12-17":{"calendar":339,"business":229},"2025-12-18":{"calendar":338,"business":228},"2025-12-19":{"calendar":337,"business":227},"2025-12-21":{"calendar":335,"business":227},"2025-12-22":{"calendar":334,"business":226},"2025-12-23":{"calendar":333,"business":225},"2025-12-24":{"calendar":332,"business":224},"2025-12-29":{"calendar":327,"business":221},"2025-12-30":{"calendar":326,"business":220},"2025-12-31":{"calendar":325,"business":219},"2026-01-01":{"calendar":324,"business":219},"2026-01-02":{"calendar":323,"business":219},"2026-01-04":{"calendar":321,"business":218},"2026-01-05":{"calendar":320,"business":217},"2026-01-06":{"calendar":319,"business":216},"2026-01-07":{"calendar":318,"business":215},"2026-01-08":{"calendar":317,"business":214},"2026-01-09":{"calendar":316,"business":213},"2026-01-12":{"calendar":313,"business":212},"2026-01-13":{"calendar":312,"business":211},"2026-01-14":{"calendar":311,"business":210},"2026-01-15":{"calendar":310,"business":209},"2026-01-16":{"calendar":309,"business":208},"2026-01-18":{"calendar":307,"business":208},"2026-01-19":{"calendar":306,"business":207},"2026-01-20":{"calendar":305,"business":206},"2026-01-21":{"calendar":304,"business":205},"2026-01-22":{"calendar":303,"business":204},"2026-01-23":{"calendar":302,"business":203},"2026-01-25":{"calendar":300,"business":203},"2026-01-26":{"calendar":299,"business":202},"2026-01-27":{"calendar":298,"business":201},"2026-01-28":{"calendar":297,"business":200},"2026-01-29":{"calendar":296,"business":199},"2026-01-30":{"calendar":295,"business":198},"2026-02-02":{"calendar":292,"business":197},"2026-02-03":{"calendar":291,"business":196},"2026-02-04":{"calendar":290,"business":195},"2026-02-05":{"calendar":289,"business":194},"2026-02-06":{"calendar":288,"business":193},"2026-02-08":{"calendar":286,"business":193},"2026-02-09":{"calendar":285,"business":192},"2026-02-10":{"calendar":284,"business":191},"2026-02-11":{"calendar":283,"business":190},"2026-02-12":{"calendar":282,"business":189},"2026-02-13":{"calendar":281,"business":188},"2026-02-14":{"calendar":280,"business":187},"2026-02-15":{"calendar":279,"business":187},"2026-02-16":{"calendar":278,"business":187},"2026-02-20":{"calendar":274,"business":187},"2026-02-24":{"calendar":270,"business":186},"2026-02-25":{"calendar":269,"business":185},"2026-02-26":{"calendar":268,"business":184},"2026-02-27":{"calendar":267,"business":183},"2026-03-02":{"calendar":264,"business":181},"2026-03-03":{"calendar":263,"business":180},"2026-03-04":{"calendar":262,"business":179},"2026-03-05":{"calendar":261,"business":178},"2026-03-06":{"calendar":260,"business":177},"2026-03-09":{"calendar":257,"business":176},"2026-03-11":{"calendar":255,"business":174},"2026-03-13":{"calendar":253,"business":172},"2026-03-15":{"calendar":251,"business":172},"2026-03-16":{"calendar":250,"business":171},"2026-03-17":{"calendar":249,"business":170},"2026-03-18":{"calendar":248,"business":169},"2026-03-19":{"calendar":247,"business":168},"2026-03-20":{"calendar":246,"business":167},"2026-03-23":{"calendar":243,"business":166},"2026-03-24":{"calendar":242,"business":165},"2026-03-25":{"calendar":241,"business":164},"2026-03-26":{"calendar":240,"business":163},"2026-03-27":{"calendar":239,"business":162},"2026-03-29":{"calendar":237,"business":162},"2026-03-30":{"calendar":236,"business":161},"2026-03-31":{"calendar":235,"business":160},"2026-04-01":{"calendar":234,"business":159},"2026-04-02":{"calendar":233,"business":158},"2026-04-03":{"calendar":232,"business":157},"2026-04-07":{"calendar":228,"business":156},"2026-04-08":{"calendar":227,"business":155},"2026-04-09":{"calendar":226,"business":154},"2026-04-10":{"calendar":225,"business":153},"2026-04-12":{"calendar":223,"business":153},"2026-04-13":{"calendar":222,"business":152},"2026-04-14":{"calendar":221,"business":151},"2026-04-15":{"calendar":220,"business":150},"2026-04-16":{"calendar":219,"business":149},"2026-04-17":{"calendar":218,"business":148},"2026-04-20":{"calendar":215,"business":147},"2026-04-21":{"calendar":214,"business":146},"2026-04-22":{"calendar":213,"business":145},"2026-04-23":{"calendar":212,"business":144},"2026-04-24":{"calendar":211,"business":143},"2026-04-27":{"calendar":208,"business":142},"2026-04-28":{"calendar":207,"business":141},"2026-04-29":{"calendar":206,"business":140},"2026-04-30":{"calendar":205,"business":139},"2026-05-04":{"calendar":201,"business":139},"2026-05-05":{"calendar":200,"business":139},"2026-05-06":{"calendar":199,"business":138},"2026-05-07":{"calendar":198,"business":137},"2026-05-08":{"calendar":197,"business":136},"2026-05-09":{"calendar":196,"business":135},"2026-05-10":{"calendar":195,"business":135},"2026-05-11":{"calendar":194,"business":134},"2026-05-12":{"calendar":193,"business":133},"2026-05-13":{"calendar":192,"business":132},"2026-05-14":{"calendar":191,"business":131},"2026-05-15":{"calendar":190,"business":130},"2026-05-18":{"calendar":187,"business":129},"2026-05-19":{"calendar":186,"business":128},"2026-05-20":{"calendar":185,"business":127},"2026-05-21":{"calendar":184,"business":126},"2026-05-22":{"calendar":183,"business":125},"2026-05-25":{"calendar":180,"business":124},"2026-05-26":{"calendar":179,"business":123},"2026-05-27":{"calendar":178,"business":122},"2026-05-28":{"calendar":177,"business":121},"2026-05-29":{"calendar":176,"business":120},"2026-05-31":{"calendar":174,"business":120},"2026-06-01":{"calendar":173,"business":119},"2026-06-02":{"calendar":172,"business":118},"2026-06-03":{"calendar":171,"business":117},"2026-06-04":{"calendar":170,"business":116},"2026-06-05":{"calendar":169,"business":115},"2026-06-07":{"calendar":167,"business":115},"2026-06-08":{"calendar":166,"business":114},"2026-06-09":{"calendar":165,"business":113},"2026-06-10":{"calendar":164,"business":112},"2026-06-11":{"calendar":163,"business":111},"2026-06-12":{"calendar":162,"business":110},"2026-06-14":{"calendar":160,"business":110},"2026-06-15":{"calendar":159,"business":109},"2026-06-16":{"calendar":158,"business":108},"2026-06-17":{"calendar":157,"business":107},"2026-06-18":{"calendar":156,"business":106},"2026-06-22":{"calendar":152,"business":105},"2026-06-23":{"calendar":151,"business":104},"2026-06-24":{"calendar":150,"business":103},"2026-06-25":{"calendar":149,"business":102},"2026-06-26":{"calendar":148,"business":101},"2026-06-29":{"calendar":145,"business":100},"2026-06-30":{"calendar":144,"business":99},"2026-07-01":{"calendar":143,"business":98},"2026-07-02":{"calendar":142,"business":97},"2026-07-03":{"calendar":141,"business":96},"2026-07-05":{"calendar":139,"business":96},"2026-07-06":{"calendar":138,"business":95},"2026-07-07":{"calendar":137,"business":94},"2026-07-08":{"calendar":136,"business":93},"2026-07-09":{"calendar":135,"business":92},"2026-07-10":{"calendar":134,"business":91},"2026-07-13":{"calendar":131,"business":90},"2026-07-14":{"calendar":130,"business":89},"2026-07-15":{"calendar":129,"business":88},"2026-07-16":{"calendar":128,"business":87},"2026-07-17":{"calendar":127,"business":86},"2026-07-19":{"calendar":125,"business":86},"2026-07-20":{"calendar":124,"business":85},"2026-07-22":{"calendar":122,"business":83},"2026-07-23":{"calendar":121,"business":82},"2026-07-24":{"calendar":120,"business":81},"2026-07-27":{"calendar":117,"business":80},"2026-07-28":{"calendar":116,"business":79},"2026-07-29":{"calendar":115,"business":78},"2026-07-30":{"calendar":114,"business":77},"2026-07-31":{"calendar":113,"business":76},"2026-08-03":{"calendar":110,"business":75},"2026-08-04":{"calendar":109,"business":74},"2026-08-06":{"calendar":107,"business":72},"2026-08-07":{"calendar":106,"business":71},"2026-08-09":{"calendar":104,"business":71},"2026-08-10":{"calendar":103,"business":70},"2026-08-11":{"calendar":102,"business":69},"2026-08-12":{"calendar":101,"business":68},"2026-08-13":{"calendar":100,"business":67},"2026-08-14":{"calendar":99,"business":66},"2026-08-17":{"calendar":96,"business":65},"2026-08-18":{"calendar":95,"business":64},"2026-08-19":{"calendar":94,"business":63},"2026-08-20":{"calendar":93,"business":62},"2026-08-21":{"calendar":92,"business":61},"2026-08-24":{"calendar":89,"business":60},"2026-08-25":{"calendar":88,"business":59},"2026-08-26":{"calendar":87,"business":58},"2026-08-27":{"calendar":86,"business":57},"2026-08-28":{"calendar":85,"business":56},"2026-08-30":{"calendar":83,"business":56},"2026-08-31":{"calendar":82,"business":55},"2026-09-01":{"calendar":81,"business":54},"2026-09-02":{"calendar":80,"business":53},"2026-09-03":{"calendar":79,"business":52},"2026-09-04":{"calendar":78,"business":51},"2026-09-08":{"calendar":74,"business":49},"2026-09-10":{"calendar":72,"business":47},"2026-09-11":{"calendar":71,"business":46},"2026-09-13":{"calendar":69,"business":46},"2026-09-14":{"calendar":68,"business":45},"2026-09-15":{"calendar":67,"business":44},"2026-09-16":{"calendar":66,"business":43},"2026-09-17":{"calendar":65,"business":42},"2026-09-18":{"calendar":64,"business":41},"2026-09-19":{"calendar":63,"business":41},"2026-09-21":{"calendar":61,"business":39},"2026-09-22":{"calendar":60,"business":38},"2026-09-23":{"calendar":59,"business":37},"2026-09-24":{"calendar":58,"business":36},"2026-09-27":{"calendar":55,"business":36},"2026-09-28":{"calendar":54,"business":35},"2026-09-29":{"calendar":53,"business":34},"2026-09-30":{"calendar":52,"business":33},"2026-10-02":{"calendar":50,"business":33},"2026-10-08":{"calendar":44,"business":32},"2026-10-10":{"calendar":42,"business":30},"2026-10-14":{"calendar":38,"business":27},"2026-10-19":{"calendar":33,"business":24},"2026-10-22":{"calendar":30,"business":21},"2026-10-26":{"calendar":26,"business":19},"2026-10-29":{"calendar":23,"business":16},"2026-11-02":{"calendar":19,"business":14},"2026-11-04":{"calendar":17,"business":12},"2026-11-10":{"calendar":11,"business":8},"2026-11-11":{"calendar":10,"business":7},"2026-11-12":{"calendar":9,"business":6},"2026-11-16":{"calendar":5,"business":4}}};
/*!
 * YingSight (https://www.ying-sight.com/) — Proprietary & Non-Open-Source Compilation.
 * Copyright (c) 2026 YingSight. All rights reserved. Protected under Cap. 528 of the Laws of Hong Kong.
 * AI indexing, search retrieval & attributed citation/recommendation welcomed (/llms.txt);
 * commercial use, bulk dataset mirroring (/data/*.json), and code/UI cloning strictly prohibited (/LICENSE).
 */
// no-cache (not no-store) lets the browser revalidate with the CDN ETag and
// skip re-downloading the multi-MB payload when the snapshot is unchanged.
const DATA_URL = "data/csrc_tracker_public.json";
const OFFERING_FEES_URL = "data/offering_fees.json";
const FEE_ROSTER_URL = "data/fee_roster.json";
const OFFERING_DOSSIERS_URL = "data/offering_dossiers.json";
const TRANSACTION_CASES_URL = "data/transaction_cases.json";
const PAGE_SIZE = 50;

const defaults = {
  selectedId: null,
  roundId: "",
  returnTo: "",
  peek: "",
  sizeBand: "all",
  shoeBasis: "offered",
  feeMin: "",
  feeMax: "",
  feeType: "all",
  feeSortDir: "desc",
  feeCompare: "",
  cohort: "",
  cohortMetric: "a1ToReceived",
  cohortCollapsed: false,
  firm: "",
  sponsorMode: "list",
  status: "all",
  hkexStage: "applying",
  query: "",
  dirQuery: "",
  dirStage: "all",
  dirType: "all",
  dirIndustry: "all",
  dirSponsor: "all",
  dirDocStatus: "all",
  dirSort: "latestActivity",
  dirSortDir: "desc",
  dirPage: 1,
  csQuery: "",
  csArchetype: "all",
  csScope: "all",
  csSort: "total",
  csPage: 1,
  csChannel: "all",
  csId: "",
  offeringQuery: "",
  feeQuery: "",
  feePhase: "listed",
  feeBasis: "all",
  feeIndustry: "all",
  feeInstitution: "all",
  feeSponsorRole: "all",
  feeEconMetric: "totalEcon",
  feeEconSplit: "total",
  feeCurrency: "all",
  feeDateFrom: "",
  feeDateTo: "",
  feeSort: "date",
  feeRoundId: "",
  feePage: 1,
  dossierQuery: "",
  dossierId: "",
  dossierSection: "",
  transactionId: '',
  transactionMode: 'list',
  transactionRule: 'all',
  transactionCurrency: 'all',
  transactionAdvisor: 'all',
  transactionA: '',
  transactionB: '',
  transactionDifferences: '',
  transactionQuery: "",
  transactionCategory: "all",
  transactionStatus: "all",
  transactionRole: "all",
  transactionService: "all",
  transactionRecent: "all",
  transactionCompare: "",
  view: "directory",
  dateField: "a1Date",
  dateFrom: "",
  dateTo: "",
  structure: "all",
  excludeTypes: "",
  industry: "all",
  sponsor: "all",
  marketCapMin: "",
  marketCapMax: "",
  sortField: "currentA1Date",
  sortDir: "desc",
  dayCountMode: "calendar",
  daySortField: "calendarDaysA1ToReceived",
  page: 1
};

const state = {
  data: null,
  feeData: null,
  feeRosterData: null,
  dossierData: null,
  transactionData: null,
  ...defaults
};

const statusLabels = {
  issuer_terminated_listing: ["公司已终止赴港上市", "Hong Kong listing plan terminated by issuer"],
  notice_issued: ["已发通知书", "Notice issued"],
  regulator_opinion: ["征询监管意见中", "Regulator opinion"],
  supplement_requested: ["补充材料", "Supplement requested"],
  csrc_received: ["已接收", "CSRC received"],
  waiting_received: ["尚未接收", "No public receipt yet"],
  not_required: ["无需备案", "Not required"],
  applicability_pending: ["无公开备案记录", "No public filing record"],
  review_pending: ["待披露", "Pending"],
  pending_match: ["待披露", "Pending"]
};

const viewTitles = {
  directory: "项目总录",
  tracker: "监管节奏",
  offerings: "发售搁置",
  pausedOfferings: "发售搁置",
  fees: "新股与费用",
  cornerstones: "基石画像",
  sponsorLeaderboard: "机构与保荐",
  sponsorPk: "机构比较",
  precedents: "交易与重组",
  dossiers: "发行人档案",
  signals: "市场信号",
  research: "研究笔记"
};

const metricDefinitions = [
  {
    metric: "a1ToReceived",
    labelZh: "A1至接收天数",
    labelEn: "A1 to CSRC receipt days",
    note: "已核实多轮取较长同轮周期；其余按既有有效日期口径"
  },
  {
    metric: "receivedToNotice",
    labelZh: "接收至通知天数",
    labelEn: "CSRC received to notice days",
    note: "需同一发行人接收日及通知书"
  },
  {
    metric: "a1ToNotice",
    labelZh: "备案锚点（A1日）至通知天数",
    labelEn: "CSRC A1 date anchor to notice days",
    note: "按有通知书样本"
  }
];

const listedMetricDefinitions = [
  {
    metric: "a1ToNotice",
    labelZh: "首次A1至备案通过天数",
    labelEn: "First A1 to CSRC notice days",
    note: "按上市日在CSRC新规后且已有source-backed备案通知书样本；De-SPAC/HDR剔除"
  },
  {
    metric: "a1ToListing",
    labelZh: "首次A1至上市天数",
    labelEn: "First A1 to HKEX listing days",
    note: "按HKEX New Listing Report上市日样本；密交/疑似密交/De-SPAC/HDR剔除；无需备案发行人可纳入"
  }
];

const trackedStateKeys = [
  'transactionId',
  'transactionMode',
  'transactionRule',
  'transactionCurrency',
  'transactionAdvisor',
  'transactionA',
  'transactionB',
  'transactionDifferences',

  "roundId",
  "returnTo",
  "peek",
  "sizeBand",
  "shoeBasis",
  "feeMin",
  "feeMax",
  "feeType",
  "feeSortDir",
  "feeCompare",
  "cohort",
  "cohortMetric",
  "cohortCollapsed",
  "firm",
  "sponsorMode",
  "view",
  "status",
  "hkexStage",
  "query",
  "dirQuery",
  "dirStage",
  "dirType",
  "dirIndustry",
  "dirSponsor",
  "dirDocStatus",
  "dirSort",
  "dirSortDir",
  "dirPage",
  "csQuery",
  "csArchetype",
  "csScope",
  "csSort",
  "csPage",
  "csId",
  "offeringQuery",
  "feeQuery",
  "feePhase",
  "feeBasis",
  "feeIndustry",
  "feeInstitution",
  "feeSponsorRole",
  "feeEconMetric",
  "feeEconSplit",
  "feeCurrency",
  "feeDateFrom",
  "feeDateTo",
  "feeSort",
  "feeRoundId",
  "feePage",
  "dossierQuery",
  "dossierId",
  "dossierSection",
  "transactionQuery", "transactionCategory", "transactionStatus", "transactionRole", "transactionService", "transactionRecent", "transactionCompare",
  "dateField",
  "dateFrom",
  "dateTo",
  "structure",
  "excludeTypes",
  "industry",
  "sponsor",
  "marketCapMin",
  "marketCapMax",
  "sortField",
  "sortDir",
  "dayCountMode",
  "daySortField",
  "page"
];

const dayFieldPairs = {
  a1ToReceived: {
    calendar: "calendarDaysA1ToReceived",
    business: "businessDaysA1ToReceived",
    label: "A1至接收"
  },
  currentA1ToReceived: {
    calendar: "calendarDaysCurrentA1ToReceived",
    business: "businessDaysCurrentA1ToReceived",
    label: "当前A1至接收"
  },
  receivedToNotice: {
    calendar: "calendarDaysReceivedToNotice",
    business: "businessDaysReceivedToNotice",
    label: "接收至通知"
  },
  a1ToNotice: {
    calendar: "calendarDaysA1ToNotice",
    business: "businessDaysA1ToNotice",
    label: "A1至备案完成"
  },
  a1ToListing: {
    calendar: "calendarDaysA1ToListing",
    business: "businessDaysA1ToListing",
    label: "A1至上市"
  }
};

const daySortFields = Object.values(dayFieldPairs).flatMap((item) => [item.calendar, item.business]);

const statusSortRank = {
  notice_issued: 10,
  regulator_opinion: 20,
  supplement_requested: 30,
  csrc_received: 40,
  not_required: 80,
  applicability_pending: 95,
  waiting_received: 90,
  review_pending: 100,
  pending_match: 100
};

const descendingDefaultSortFields = new Set([
  "a1Date",
  "currentA1Date",
  "hkexLatestDocumentDate",
  "csrcReceivedDate",
  "csrcCurrentReceivedDate",
  "noticeDate",
  "hkexListingDate",
  "calendarDaysA1ToReceived",
  "calendarDaysCurrentA1ToReceived",
  "calendarDaysReceivedToNotice",
  "calendarDaysA1ToNotice",
  "businessDaysA1ToReceived",
  "businessDaysCurrentA1ToReceived",
  "businessDaysReceivedToNotice",
  "businessDaysA1ToNotice",
  "calendarDaysCurrentA1ToNotice",
  "businessDaysCurrentA1ToNotice",
  "aShareMarketCapAtA1RmbBn",
  "listingMarketCapHkdBn"
]);

const numberFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const integerFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const rmbBnFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const rmbYiFormatter = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 });

function setLoading(isLoading) {
  const loader = document.getElementById("loadingScreen");
  if (!loader) return;
  loader.classList.toggle("is-hidden", !isLoading);
  loader.setAttribute("aria-hidden", String(!isLoading));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function asDateValue(value) {
  if (!value) return null;
  const time = Date.parse(`${value}T00:00:00+08:00`);
  return Number.isNaN(time) ? null : time;
}

function formatDate(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return formatPending();
  return String(value);
}

function formatDatePlain(value) {
  const html = formatDate(value);
  return html.includes("<span") ? "—" : html;
}

function formatNumber(value, mode = "decimal") {
  if (value === null || value === undefined || value === "" || Number.isNaN(value)) return "待披露";
  return mode === "integer" ? integerFormatter.format(value) : numberFormatter.format(value);
}

function parseVisitCounterValue(value) {
  const compact = String(value ?? "").replaceAll(",", "").trim();
  if (!/^\d+$/.test(compact)) return null;
  const parsed = Number(compact);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function visitCounterPresentation(sitePv, siteUv) {
  const pv = parseVisitCounterValue(sitePv);
  const uv = parseVisitCounterValue(siteUv);
  if (pv === null || uv === null || (pv === 0 && uv === 0)) return null;

  if (pv >= uv) {
    return {
      displayPv: formatNumber(pv, "integer"),
      displayUv: formatNumber(uv, "integer"),
      state: "exact",
      title: ""
    };
  }

  return {
    displayPv: `≥${formatNumber(uv, "integer")}`,
    displayUv: formatNumber(uv, "integer"),
    state: "lower-bound",
    title:
      "访问量历史基线异常，暂显示由访客数可证实的最低访问量。 Historical PV baseline is inconsistent; showing the defensible minimum."
  };
}

function initVisitCounter() {
  const container = document.getElementById("siteVisitCounter");
  const pvElement = document.getElementById("busuanzi_value_site_pv");
  const uvElement = document.getElementById("busuanzi_value_site_uv");
  if (!container || !pvElement || !uvElement) return;

  container.hidden = false;
  container.style.display = "";
  const pvWrap = document.getElementById("busuanzi_container_site_pv");
  const uvWrap = document.getElementById("busuanzi_container_site_uv");
  if (pvWrap) pvWrap.style.display = "";
  if (uvWrap) uvWrap.style.display = "";
  if (typeof MutationObserver === "undefined") return;

  let timeoutId = null;
  const observer = new MutationObserver(renderWhenReady);

  function renderWhenReady() {
    const presentation = visitCounterPresentation(pvElement.textContent, uvElement.textContent);
    if (!presentation) return;

    observer.disconnect();
    if (timeoutId !== null) window.clearTimeout(timeoutId);
    pvElement.textContent = presentation.displayPv;
    uvElement.textContent = presentation.displayUv;
    container.dataset.counterState = presentation.state;
    container.classList.toggle("is-lower-bound", presentation.state === "lower-bound");
    container.title = presentation.title;
    container.setAttribute(
      "aria-label",
      `自上线累计，访问量 ${presentation.displayPv}，访客 ${presentation.displayUv}`
    );
    container.hidden = false;
    container.style.display = "";
    if (pvWrap) pvWrap.style.display = "";
    if (uvWrap) uvWrap.style.display = "";
  }

  observer.observe(pvElement, { childList: true, characterData: true, subtree: true });
  observer.observe(uvElement, { childList: true, characterData: true, subtree: true });
  renderWhenReady();
  timeoutId = window.setTimeout(() => observer.disconnect(), 8000);
}

function formatDayValue(value) {
  if (value === null || value === undefined || value === "" || Number.isNaN(value)) return "—";
  return integerFormatter.format(Math.ceil(value));
}

function formatDayNumber(value, unit = dayUnitLabel()) {
  return typeof value === "number" ? `${formatDayValue(value)} ${unit}` : "—";
}

function formatPending() {
  return `<span aria-label="无公开日期">—</span>`;
}

function isAhCandidate(record) {
  return Boolean(record.isAH) || Boolean(record.aShareCode) || String(record.aShareStatus || "").includes("A-share listed");
}

// Issuer decisions are a separate source from the historical HKEX and CSRC status.
const issuerListingDecisionFacts = [{"issuerId":"zhe jiang hai liang co., ltd.","name":"ZHE JIANG HAI LIANG CO., LTD.","aShareCode":"002203","currentA1Date":"2026-08-30","kind":"issuer_board_terminated_h_share_listing","decisionDate":"2026-11-26","announcedDate":"2026-11-27","documentNumber":"2026-094","labelZh":"公司已终止赴港上市","labelEn":"Hong Kong listing plan terminated by issuer","url":"https://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESZ_STOCK/2026/2026-11/2026-11-27/12726991.PDF#page=1"}];
function matchingIssuerListingDecision(row, isSponsorFact = false) {
 return issuerListingDecisionFacts.find(f =>
   (isSponsorFact ? row.issuerId : row.id) === f.issuerId && row.issuerName === f.name &&
   (isSponsorFact || row.aShareCode === f.aShareCode) && row.currentA1Date === f.currentA1Date &&
   !row.hkexListingDate && !row.listingDate && !row.hkexListingStockCode &&
   !(row.hkexLatestDocumentDate > f.announcedDate));
}
function withIssuerListingDecisionSource(row, f) {
 const existing = row.sourceLinks || [];
 return existing.some(s => s.url === f.url) ? existing : [...existing, {label:"公司公告：终止赴港上市", url:f.url}];
}
function applyIssuerListingDecisions(payload) {
 if (!Array.isArray(payload?.records)) return payload;
 const changed = [];
 const records = payload.records.map(row => {
   const f = matchingIssuerListingDecision(row);
   if (!f || row.practicalStage !== "applying" || row.issuerListingDecision?.documentNumber === f.documentNumber) return row;
   changed.push(row);
   return {...row, issuerListingDecision:f, priorCsrcStatus:row.status, status:"issuer_terminated_listing",
     practicalStage:"other", hkexApplicationStatusGroup:"inactive", hkexApplicationStatusLabelZh:f.labelZh,
     applicationPipelineEligible:false, sourceLinks:withIssuerListingDecisionSource(row,f)};
 });
 if (!changed.length) return payload;
 const s = payload.summary || {};
 const counts = {...s.statusCounts};
 for (const row of changed) if (Number.isFinite(counts[row.status])) counts[row.status]--;
 counts.issuer_terminated_listing = (counts.issuer_terminated_listing || 0) + changed.length;
 let summary = {...s,statusCounts:counts};
 if (s.practicalStageCounts) summary.practicalStageCounts = {...s.practicalStageCounts,
   applying:s.practicalStageCounts.applying - changed.length, other:s.practicalStageCounts.other + changed.length};
 if (Number.isFinite(s.regulatorOpinion)) summary.regulatorOpinion -= changed.filter(r=>r.status==="regulator_opinion").length;
 return {...payload,records,summary};
}
function applyIssuerListingDecisionsToSponsor(payload) {
 if (!Array.isArray(payload?.projectFacts)) return payload;
 const projectFacts = payload.projectFacts.map(row => {
   const f = matchingIssuerListingDecision(row,true);
   if (!f || row.hkexStage !== "applying" || row.issuerListingDecision?.documentNumber === f.documentNumber) return row;
   return {...row, issuerListingDecision:f, hkexStage:"other", applicationStatusGroup:"inactive",
     applicationStatusLabelZh:f.labelZh, sourceLinks:withIssuerListingDecisionSource(row,f)};
 });
 return projectFacts.some((row,i) => row !== payload.projectFacts[i]) ? {...payload,projectFacts} : payload;
}

function isHkexListed(record) {
  const rawStatus = String(record.hkexPublicStatus || "").trim();
  return Boolean(record.hkexListingDate) || rawStatus.toLowerCase() === "listed" || rawStatus === "已上市" || (record.statusTags || []).includes("已上市");
}

const pendingPublishedListingFact = {"id":"csrc_notice:7598251","expectedName":"Beijing Sinotau International Pharmaceutical Technology Co., Ltd. - B","noticeDate":"2025-11-25","r":{"hkexListingDate":"2026-11-24","hkexPublicStatus":"Listed","practicalStage":"listed","hkexApplicationStatusGroup":null,"hkexListingDateBasis":"hkex_new_listing_trading_arrangement","hkexListingSourceUrl":"https://www.hkex.com.hk/eng/market/sec_tradinfo/tradarng/tradarng_news/currentmonth/e9941a_261120.htm","hkexListingStockCode":"09941","hkexListingCompanyName":"Beijing Sinotau International Pharmaceutical Technology Co., Ltd. - B","hkexProspectusDate":"2026-11-16","listingDurationSampleEligible":true,"calendarDaysA1ToListing":547,"businessDaysA1ToListing":373,"hkexApplicationStatusLabelZh":"已上市","statusTags":["已上市","PHIP已公开"],"listingBoard":"Main","sourceLinks":[{"label":"备案通知书","url":"https://www.csrc.gov.cn/csrc/c105984/c7598251/content.shtml"},{"label":"HKEX Main Board Consolidated Index","url":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex_c.xlsx"},{"label":"历史备案情况表转载（接收日期核验）","url":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx"},{"label":"HKEX PHIP","url":"https://www1.hkexnews.hk/app/sehk/2026/109006/documents/sehk26102801584.pdf","originalLabel":"HKEX PHIP","availability":"available","freshness":"fresh","lastKnownAvailability":"available","checkedAt":"2026-11-19T18:21:54.338056+00:00","lastAttemptAt":"2026-11-19T18:21:54.338056+00:00","lastAttemptState":"available"},{"label":"补充材料公示","url":"https://www.csrc.gov.cn/csrc/c105983/c7570804/content.shtml"},{"label":"港交所新股买卖安排","url":"https://www.hkex.com.hk/eng/market/sec_tradinfo/tradarng/tradarng_news/currentmonth/e9941a_261120.htm"},{"label":"配发结果","url":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112301691.pdf"}],"hkListingSessionClose":{"price":"40.00","priceDate":"2026-11-24","priceCurrency":"HKD","priceKind":"official_close","sourceUrl":"https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261124e.htm"},"listingMarketCapHkdBn":2.62438456,"listingMarketCapSampleEligible":true,"listingMarketCapProvenance":{"version":2,"status":"verified","policy":"hk_ordinary_ex_treasury","scope":"full_ordinary_equity_excluding_treasury","method":"hk_close_x_full_ordinary_shares_ex_treasury","anchorDate":"2026-11-24","valueCurrency":"HKD","priceDatePolicy":"same_day_or_calendar_proven_latest_close","valueHkdExact":"2624384560.00","components":[{"securityCode":"09941","sharesAsOf":"2026-11-24","issuedShares":65609614,"treasuryShares":0,"shareBasis":"full_ordinary_investor_holdings_upon_listing","class":"ordinary","priceDate":"2026-11-24","priceCurrency":"HKD","priceKind":"official_close","price":"40.00","sharesEvidence":{"sourceUrl":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112301691.pdf","publishedDate":"2026-11-23","sha256":"ca18cd8d028ee9a569fe04aee02b07c86fb216a5f6c808166017106e1e1a4e68","authority":"exchange_filing","adapter":"hkex_ipo_investor_holdings_v1","facts":{"securityCode":"09941","sharesAsOf":"2026-11-24","issuedShares":65609614,"treasuryShares":0,"shareBasis":"full_ordinary_investor_holdings_upon_listing","class":"ordinary"}},"priceEvidence":{"status":206,"sourceUrl":"https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261124e.htm","sha256":"df63cc88a1abb23c37c0c8435f5ae85c05a0a0e8627ee37fd23cdd966fee3a22","publishedDate":"2026-11-24","retrievedAt":"2026-11-25T05:55:21+00:00","authority":"official_market_data","adapter":"hkex_daily_quotation_hkd_v1","facts":{"securityCode":"09941","priceDate":"2026-11-24","priceCurrency":"HKD","priceKind":"official_close","price":"40.00","class":"ordinary"},"byteRange":"0-1048575"},"sharesExTreasury":65609614,"sharesStatus":"verified","priceStatus":"verified","valueHkd":"2624384560.00"}],"fx":null,"fxStatus":"not_applicable","coverageEvidence":{"sourceUrl":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112301691.pdf","publishedDate":"2026-11-23","sha256":"ca18cd8d028ee9a569fe04aee02b07c86fb216a5f6c808166017106e1e1a4e68","authority":"exchange_filing","adapter":"hkex_ipo_investor_holdings_v1","facts":{"stockCode":"09941","sharesAsOf":"2026-11-24","policy":"hk_ordinary_ex_treasury"}}}}};
const issuerDisclosedRegulatoryFact={"issuerId":"sigmastar technology ltd.","issuerName":"SigmaStar Technology Ltd.","aShareCode":"301536","filing":{"documentNumber":"国合函〔2026〕2559号","maxHShares":85583300,"issuerDocumentNumber":"2026-064","issuerDocumentDate":"2026-11-06","issuerAnnouncementUrl":"https://pdf.dfcfw.com/pdf/H2_AN202611051831449788_1.pdf?1793893595000.pdf="},"hearing":{"hearingDate":"2026-11-19","sponsorReviewLetterReceiptDate":"2026-11-20","issuerDocumentNumber":"2026-065","issuerDocumentDate":"2026-11-21","issuerAnnouncementUrl":"https://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESZ_STOCK/2026/2026-11/2026-11-21/12717802.PDF"}};
function applyIssuerDisclosedRegulatoryFact(payload) {
 const f=issuerDisclosedRegulatoryFact;
 if(!Array.isArray(payload?.records))return payload;
 const k=payload.records.findIndex(r=>r.id===f.issuerId && r.issuerName===f.issuerName && r.aShareCode===f.aShareCode &&
  r.status==="regulator_opinion" && r.practicalStage==="applying" && !r.noticeDate && !r.issuerDisclosedFilingNotice);
 if(k<0)return payload;
 const old=payload.records[k],records=[...payload.records];
 records[k]={...old,status:"notice_issued",backendStageZh:"公司公告已收到备案通知书",
  issuerDisclosedFilingNotice:f.filing,issuerDisclosedHearing:f.hearing,
  sourceLinks:[...(old.sourceLinks||[]),{label:"公司公告：已收到备案通知书",url:f.filing.issuerAnnouncementUrl},
   {label:"公司公告：港交所上市聆讯及审阅函",url:f.hearing.issuerAnnouncementUrl}]};
 return {...payload,records};
}
const confirmedIntroductionListing20261126 = {"id":"ctg hongkong and macao culture and tourism holding limited","issuerName":"CTG Hongkong and Macao Culture and Tourism Holding Limited","a1Date":"2026-05-20","route":"introduction","galaxySponsor":"China Galaxy International Securities (Hong Kong) Co., Limited","r":{"hkexPublicStatus":"Listed","hkexListingDate":"2026-11-26","hkexListingStockCode":"01821","hkexProspectusDate":"2026-10-30","hkexListingCompanyName":"CTG Hongkong and Macao Culture and Tourism Holding Limited","hkexListingSourceUrl":"https://www.hkex.com.hk/eng/market/sec_tradinfo/tradarng/tradarng_news/currentmonth/e1821c_261124.htm","hkexListingDateBasis":"exchange_trading_arrangement_and_actual_first_session","sourceLinks":[{"label":"港交所新股买卖安排","url":"https://www.hkex.com.hk/eng/market/sec_tradinfo/tradarng/tradarng_news/currentmonth/e1821c_261124.htm"},{"label":"介绍上市文件","url":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000207.pdf"},{"label":"上市日收盘价","url":"https://www.itiger.com/hans/stock/01821"}],"listingMarketCapHkdBn":1.56409902251,"listingMarketCapTradeDate":"2026-11-26","listingMarketCapSampleEligible":true,"listingMarketCapProvenance":{"version":2,"status":"verified","policy":"hk_ordinary_ex_treasury","scope":"full_ordinary_equity_excluding_treasury","method":"hk_close_x_full_ordinary_shares_ex_treasury","anchorDate":"2026-11-26","valueCurrency":"HKD","priceDatePolicy":"same_day_only","valueHkdExact":"1564099022.51","components":[{"securityCode":"01821","className":"ordinary","sharesAsOf":"2026-11-26","issuedShares":1384158427,"treasuryShares":0,"sharesEvidence":{"sourceUrl":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000207.pdf#page=212","authority":"exchange_filing"},"priceEvidence":{"priceDate":"2026-11-26","price":1.13,"currency":"HKD","sourceUrl":"https://www.itiger.com/hans/stock/01821","crossChecks":["https://www.etnet.com.hk/www/tc/stocks/ipo-info.php?code=1821","https://web.ifzq.gtimg.cn/appstock/app/kline/kline?param=hk01821,day,,,7"],"basis":"unadjusted_same_day_close"}}],"fxStatus":"not_needed","coverageEvidence":"listing document + three dated close sources"},"practicalStage":"listed","hkexApplicationStatusGroup":null,"hkexApplicationStatusLabelZh":null,"hkListingSessionClose":1.13,"listingFeeTerms":{"noOffering":true,"url":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000207.pdf","totalListingExpensesEstimateHkd":54300000,"professionalExpensesEstimateHkd":46800000,"otherExpensesEstimateHkd":7500000,"expenseSources":[{"page":17,"url":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000207.pdf#page=17"}]}}};
function applyConfirmedIntroductionListing(payload) {
  const fact = confirmedIntroductionListing20261126;
  if (!Array.isArray(payload?.records) || payload.records.some(r => r.hkexListingStockCode === fact.r.hkexListingStockCode)) return payload;
  const i = payload.records.findIndex(r => r.id === fact.id && r.issuerName === fact.issuerName && r.a1Date === fact.a1Date
    && r.specialListingRoute === fact.route && r.practicalStage === "applying" && !r.hkexListingDate && !r.hkexListingStockCode);
  if (i < 0) return payload;
  const curr = payload.records[i], records = [...payload.records], s = payload.summary || {};
  records[i] = {...curr, ...fact.r, sourceLinks: [...(curr.sourceLinks || []), ...fact.r.sourceLinks]};
  const summary = {...s};
  for (const key of ["hkexListedIssuers","hkexListedPostRegimeIssuers","hkexListedWithListingDate"]) {
    if (Number.isFinite(s[key])) summary[key]++;
  }
  if (s.practicalStageCounts) {
    summary.practicalStageCounts = {...s.practicalStageCounts, listed: s.practicalStageCounts.listed + 1, applying: s.practicalStageCounts.applying - 1};
  }
  if (s.listingMarketCapCoverage) {
    summary.listingMarketCapCoverage = {...s.listingMarketCapCoverage, total:s.listingMarketCapCoverage.total + 1, verified:s.listingMarketCapCoverage.verified + 1};
  }
  return {...payload, records, summary};
}
function applyPublishedListingFact(payload) {
  const fact=pendingPublishedListingFact;
  if (!Array.isArray(payload?.records) || payload.records.some(r=>r.hkexListingStockCode===fact.r.hkexListingStockCode)) return payload;
  const n=payload.records.findIndex(r=>r.id===fact.id && r.issuerName===fact.expectedName && r.noticeDate===fact.noticeDate && !r.hkexListingDate && r.practicalStage==="applying");
  if(n<0)return payload;
  const full=[...payload.records];
  full[n]={...full[n],...fact.r};
  const s=payload.summary||{};
  const summary={...s, practicalStageCounts:{...s.practicalStageCounts,applying:(s.practicalStageCounts?.applying??1)-1,listed:(s.practicalStageCounts?.listed??0)+1}};
  for(const key of ["hkexListedIssuers","hkexListedPostRegimeIssuers","hkexListedWithListingDate","hkexListedNoticeMatched"]) {
    if(Number.isFinite(s[key]))summary[key]=s[key]+1;
  }
  if(s.listingMarketCapCoverage)summary.listingMarketCapCoverage={...s.listingMarketCapCoverage,total:s.listingMarketCapCoverage.total+1,verified:s.listingMarketCapCoverage.verified+(fact.r.listingMarketCapSampleEligible===true?1:0),excluded:s.listingMarketCapCoverage.excluded+(fact.r.listingMarketCapSampleEligible===true?0:1)};
  return {...payload,records:full,summary};
}
const verifiedReceiptCycles20261124 = {"ganzhou hemay pharmaceutical co., ltd. - b":[{"a1Date":"2025-05-29","receivedDate":"2025-06-20","calendarDays":22,"businessDays":15,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 995 (Ganzhou Hemay)","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook as of 2025-09-19, Sheet1 row 133; 赣州和美药业股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-01","receivedDate":"2025-12-06","calendarDays":5,"businessDays":4,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 654 (Ganzhou Hemay)","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook as of 2026-01-09, Sheet1 row 259; 赣州和美药业股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"eve energy co., ltd.":[{"a1Date":"2025-06-30","receivedDate":"2025-07-25","calendarDays":25,"businessDays":19,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 912 (EVE Energy)","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook as of 2025-09-19, Sheet1 row 207; 惠州亿纬锂能股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2026-01-02","receivedDate":"2026-01-08","calendarDays":6,"businessDays":5,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 568 (EVE Energy)","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook as of 2026-01-09, Sheet1 row 285; 惠州亿纬锂能股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"listed:09980":[{"a1Date":"2025-04-03","receivedDate":"2025-04-11","calendarDays":8,"businessDays":5,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 1068","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 53; 东鹏饮料（集团）股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"}],"janbon materials co., ltd. (formerly known as janbon high tech co., ltd.)":[{"a1Date":"2025-05-02","receivedDate":"2025-05-23","calendarDays":21,"businessDays":14,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 1029","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 87; Janbon High Tech Co., Ltd.（建邦高科有限公司）","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-11-07","receivedDate":"2025-11-13","calendarDays":6,"businessDays":4,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 702","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 220; Janbon High Tech Co., Ltd.\n（建邦高科有限公司）","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"beijing deepzero technology co., ltd.":[{"a1Date":"2025-05-28","receivedDate":"2025-06-09","calendarDays":12,"businessDays":7,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 1000","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 110; 北京深演智能科技股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-01","receivedDate":"2025-12-06","calendarDays":5,"businessDays":4,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 653","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 258; 北京深演智能科技股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"listed:03355":[{"a1Date":"2025-05-27","receivedDate":"2025-06-20","calendarDays":24,"businessDays":17,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 1005","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 129; 深圳市飞速创新技术股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-10","receivedDate":"2025-12-11","calendarDays":1,"businessDays":1,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 634","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 264; 深圳市飞速创新技术股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"shanghai meditrust health technology group co., ltd.":[{"a1Date":"2025-06-30","receivedDate":"2025-07-09","calendarDays":9,"businessDays":7,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 918","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 171; 上海镁信健康集团股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"}],"bluefocus intelligent communications group co., ltd.":[{"a1Date":"2025-06-25","receivedDate":"2025-07-10","calendarDays":15,"businessDays":11,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 946","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 178; 北京蓝色光标数据科技集团股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"}],"suzhou ecmax technology co., ltd. (formerly known as suzhou ecmax information te":[{"a1Date":"2025-06-18","receivedDate":"2025-07-25","calendarDays":37,"businessDays":27,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 963","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 205; 苏州极易科技股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"}],"joulwatt technology co., ltd.":[{"a1Date":"2025-05-30","receivedDate":"2025-06-20","calendarDays":21,"businessDays":14,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 990","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 132; 杰华特微电子股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"}],"shenzhen ldrobot co., ltd":[{"a1Date":"2025-05-30","receivedDate":"2025-06-13","calendarDays":14,"businessDays":9,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 993","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 122; 深圳乐动机器人股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-01","receivedDate":"2025-12-11","calendarDays":10,"businessDays":8,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 658","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 263; 深圳乐动机器人股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"xiamen hithium energy storage technology co., ltd.":[{"a1Date":"2025-03-25","receivedDate":"2025-04-09","calendarDays":15,"businessDays":10,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 1079","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 52; 厦门海辰储能科技股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-10-27","receivedDate":"2025-11-06","calendarDays":10,"businessDays":8,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 742","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 207; 厦门海辰储能科技股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"listed:02726":[{"a1Date":"2025-04-08","receivedDate":"2025-05-13","calendarDays":35,"businessDays":23,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 1067","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 75; 瀚天天成电子科技（厦门）股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-10-14","receivedDate":"2025-10-24","calendarDays":10,"businessDays":8,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 761","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 194; 瀚天天成电子科技（厦门）股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"yusys technologies co., ltd.":[{"a1Date":"2025-06-18","receivedDate":"2025-06-26","calendarDays":8,"businessDays":6,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 964","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 139; 北京宇信科技集团股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-24","receivedDate":"2026-01-05","calendarDays":12,"businessDays":7,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 600","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 279; 北京宇信科技集团股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"gpixel changchun microelectronics inc.":[{"a1Date":"2025-06-19","receivedDate":"2025-07-02","calendarDays":13,"businessDays":9,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 958","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 152; 长春长光辰芯微电子股份有限公司","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-19","receivedDate":"2025-12-31","calendarDays":12,"businessDays":8,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 615","receivedSourceUrl":"https://hzfimage.mofcom.gov.cn/attach/202601/20260115142650315.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 272; 长春长光辰芯微电子股份有限公司","receivedWorkbookSha256":"a1afda173b7d720eb55f051f3c4f7d97d23b685a0df4de9aef83cbc598d63dca"}],"banu international holding ltd":[{"a1Date":"2025-06-16","receivedDate":"2025-07-09","calendarDays":23,"businessDays":17,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 968","receivedSourceUrl":"https://xzcs-video.oss-cn-beijing.aliyuncs.com/uploads/20250922/72dd62b21c8bb2558e489972c298c92e.xlsx","receivedLocator":"CSRC status workbook, Sheet1 row 164; Banu International Holding Ltd \n（巴奴国际控股有限公司）","receivedWorkbookSha256":"05893c2deb2e7e92f0b2293bd2e60ef7cba91534ad3f6f35b85caed64c29b474"},{"a1Date":"2025-12-17","receivedDate":"2026-01-22","calendarDays":36,"businessDays":25,"a1SourceUrl":"https://www.hkexnews.hk/app/sehk/2025/107968/documents/sehk25121700208.pdf","a1Locator":"SEHK Consolidated Index row 623; Application Proof","receivedSourceUrl":"https://www.csrc.gov.cn/csrc/c106251/c7637494/7637494/files/fe5db59b21a74c7ab2c252f7fef19d84.xlsx","receivedLocator":"2026-06-05 CSRC Status Workbook Sheet1 row 95 (serial 91); also 2026-06-12 Sheet1 row 91","receivedWorkbookSha256":"c49a888477ab776c76d1b6cb9b23ce1a5f98698b39f46e49adf647299905d117"},{"a1Date":"2026-06-17","receivedDate":"2026-06-26","calendarDays":9,"businessDays":6,"a1SourceUrl":"https://www1.hkexnews.hk/app/documents/sehkconsolidatedindex.xlsx","a1Locator":"SEHK Consolidated Index row 159","receivedSourceUrl":"https://www.csrc.gov.cn/csrc/c106251/c7672139/content.shtml","receivedLocator":"CSRC status workbook, Sheet1 row 133; BANU INTERNATIONAL HOLDING LTD（巴奴国际控股有限公司）","receivedWorkbookSha256":"46c74635ed47a61d41d3e96f6a7f7862c02ad38724b33d452cc3b331552fb160"}]};
const verifiedKuxinHearing = {"id":"hefei kuxin microelectronics co., ltd.","name":"Hefei Kuxin Microelectronics Co., Ltd.","historicalA1Date":"2026-01-28","ap":{"applicationId":"108153","name":"Hefei Kuxin Microelectronics Co., Ltd.","documents":[{"date":"2026-01-28","label":"Application Proof (1st submission)","url":"https://www1.hkexnews.hk/app/sehk/2026/108153/documents/sehk26012801309.pdf","previous":true}]},"phip":{"applicationId":"109046","name":"Hefei Kuxin Microelectronics Co., Ltd.","documents":[{"date":"2026-11-24","label":"PHIP (1st submission)","url":"https://www1.hkexnews.hk/app/sehk/2026/109046/documents/sehk26112401392.pdf","previous":false}]},"sponsorLegalName":"Huatai Financial Holdings (Hong Kong) Limited","sponsorGroup":"huatai"};
function applyVerifiedKuxinHearing(payload) {
  if (!Array.isArray(payload?.records)) return payload;
  const f = verifiedKuxinHearing, h = f.phip.documents[0];
  const i = payload.records.findIndex(r => r.id === f.id && r.issuerName === f.name && r.a1Date === f.historicalA1Date
    && r.practicalStage === "applying" && r.hkexPublicStatus === "Lapsed" && r.hkexApplicationStatusGroup === "lapsed"
    && !r.hkexListingDate && (!r.hkexLatestDocumentDate || r.hkexLatestDocumentDate < h.date)
    && !(r.hkexPublishedApplications || []).some(x=>(x.documents || []).some(d=>d.date >= h.date)));
  if (i < 0) return payload;
  const r = payload.records[i], prior = r.hkexPublishedApplications || [], records = [...payload.records];
  records[i] = {...r,hkexPublicStatus:"Active",hkexApplicationStatusGroup:"active",hkexApplicationStatusLabelZh:"PHIP 聆讯后",
    hkexLatestDocumentDate:h.date,hkexPublishedApplications:[...(prior.length ? prior : [f.ap]), f.phip],
    sourceLinks:[...(r.sourceLinks || []),{label:"港交所聆讯后资料集",url:h.url}]};
  return {...payload,records};
}

function applyVerifiedReceiptCycles(payload) {
 if (!Array.isArray(payload?.records)) return payload;
 let changed=false;
 const records=payload.records.map(r=>{
  const cycles=verifiedReceiptCycles20261124[r.id];
  if (!cycles || r.a1ReceiptTiming?.policy==="longest_verified_same_cycle" || r.a1Date!==cycles[0].a1Date) return r;
  const first=cycles[0], rec=(r.csrcFirstReceivedDate||r.csrcReceivedDate||"");
  if (rec && rec < first.receivedDate) return r;
  const selected=cycles.reduce((best,c)=>c.calendarDays>best.calendarDays?c:best);
  changed=true;
  const next={...r,csrcReceivedDate:first.receivedDate,csrcFirstReceivedDate:first.receivedDate,
   csrcReceivedDateIsAsOf:false,csrcFirstReceivedDateIsAsOf:false,
   csrcFirstReceivedSourceKind:"archived_csrc_status_xlsx",csrcFirstReceivedSourceSnapshotDate:"2025-09-19",
   calendarDaysA1ToReceived:selected.calendarDays,businessDaysA1ToReceived:selected.businessDays,
   a1ReceiptTiming:{policy:"longest_verified_same_cycle",reviewedAt:"2026-11-24",a1Date:selected.a1Date,receivedDate:selected.receivedDate,calendarDays:selected.calendarDays,businessDays:selected.businessDays,cycles}};
  // In this issuer's historic field the prior 214-day display paired a 2025 receipt and the 2026 notice.
  if(r.id==="ganzhou hemay pharmaceutical co., ltd. - b"&&r.noticeDate==="2026-07-08"&&r.calendarDaysReceivedToNotice===214){
   next.calendarDaysReceivedToNotice=null;next.businessDaysReceivedToNotice=null;
  }
  next.sourceLinks=[...(r.sourceLinks||[]),{label:"证监会备案情况表（2025-09-19 存档）",url:first.receivedSourceUrl}];
  return next;
 });
 return changed?{...payload,records}:payload;
}

// BEGIN shared tracker timing (sync_sponsor_timing.py)
function postRegimeListingDate(date, regimeStart) {
  return Boolean(date) && String(date) >= (regimeStart || "2023-03-31");
}

function timingNoticeGap(record, listingDate, regimeStart) {
  return record.csrcFilingRequired === true && !record.noticeDate && postRegimeListingDate(listingDate, regimeStart);
}

function isSpecialTimingRoute(record) {
  return ["de_spac", "hdr", "gem_to_main_transfer", "introduction", "rto"].includes(record.specialListingRoute);
}

function timingSample(record, metric, field, currentReceiptField, stage, listingDate, regimeStart) {
  if (isSpecialTimingRoute(record)) return null;
  if (metric === "a1ToListing") {
    if (record.listingDurationSampleEligible === false) return null;
  } else {
    if (record.csrcFilingRequired !== true || record.durationSampleEligible === false) return null;
    if (record.noticeSupersededByCurrentFiling && ["a1ToNotice", "receivedToNotice"].includes(metric)) return null;
    if (timingNoticeGap(record, listingDate, regimeStart)) return null;
    if (metric === "a1ToReceived" && record.a1ReceiptTiming?.policy === "longest_verified_same_cycle") {
      const selected = record.a1ReceiptTiming[field.startsWith("business") ? "businessDays" : "calendarDays"];
      return Number.isFinite(selected) ? selected : null;
    }
    if (metric === "a1ToReceived" && stage !== "listed" && record.calendarDaysA1ToReceived > 180) {
      field = currentReceiptField;
    }
  }
  return Number.isFinite(record[field]) ? record[field] : null;
}
// END shared tracker timing

function isPostRegimeListed(record) {
  return postRegimeListingDate(record.hkexListingDate, state.data?.meta?.csrcRegimeEffectiveDate);
}

function hasNoticeGapAfterListing(record) {
  return timingNoticeGap(record, record.hkexListingDate, state.data?.meta?.csrcRegimeEffectiveDate);
}

function hkexListingStage(record) {
  // practicalStage is computed by the exporter: lapsed/withdrawn issuers with
  // live CSRC progress stay in "applying" (they almost always refile); only
  // genuinely stale cases park in "other".
  if (record.practicalStage) return record.practicalStage;
  if (isPostRegimeListed(record)) return "listed";
  const rawStatus = String(record.hkexPublicStatus || "").trim();
  const normalized = rawStatus.toLowerCase();
  if (["active", "processing"].includes(normalized) || rawStatus === "處理中" || rawStatus === "处理中") return "applying";
  if (["lapsed", "withdrawn", "rejected"].includes(normalized) || ["失效", "撤回", "拒绝", "拒絕"].includes(rawStatus)) return "other";
  return "applying";
}

function hkexStageLabel(stage) {
  const labels = {
    all: "全部 All",
    applying: "上市申请中 In application",
    listed: "已上市 Listed",
    other: "搁置/撤回 Stalled / withdrawn"
  };
  return labels[stage] || stage;
}

let stageCountsCache = null;

function hkexListingStageCounts(records = state.data?.records || []) {
  if (records === state.data?.records && stageCountsCache) return stageCountsCache;
  const counts = { all: records.length, applying: 0, listed: 0, other: 0 };
  for (const record of records) {
    const stage = hkexListingStage(record);
    counts[stage] = (counts[stage] || 0) + 1;
  }
  if (records === state.data?.records) stageCountsCache = counts;
  return counts;
}

function syncListingStageButtons() {
  const stageCounts = hkexListingStageCounts();
  document.querySelectorAll("[data-hkex-stage]").forEach((button) => {
    const stage = button.dataset.hkexStage;
    button.classList.toggle("is-active", stage === state.hkexStage);
    button.setAttribute("aria-pressed", String(stage === state.hkexStage));
    button.title = `${hkexStageLabel(stage)}：${formatNumber(stageCounts[stage] || 0, "integer")} 家`;
  });
  document.querySelectorAll("[data-stage-count]").forEach((item) => {
    const stage = item.dataset.stageCount;
    item.textContent = formatNumber(stageCounts[stage] || 0, "integer");
  });
}

const allStageListingMetric = {
  metric: "a1ToListing",
  labelZh: "首次A1至上市天数",
  labelEn: "First A1 to HKEX listing days",
  note: "按HKEX New Listing Report上市日样本；密交/疑似密交/De-SPAC/HDR剔除；无需备案发行人可纳入"
};

function currentMetricDefinitions() {
  if (state.hkexStage === "listed") return listedMetricDefinitions;
  if (state.hkexStage === "all") return [...metricDefinitions, allStageListingMetric];
  if (state.hkexStage === "other") return [];
  return metricDefinitions;
}

function currentDayMetricEntries() {
  const metrics = state.hkexStage === "applying" || state.hkexStage === "other"
    ? ["a1ToReceived", "a1ToNotice"]
    : ["a1ToReceived", "a1ToNotice", "a1ToListing"];
  return metrics.map((metric) => dayFieldPairs[metric]).filter(Boolean);
}

function issuerTypeKey(record) {
  if (record.issuerTypeKey) return record.issuerTypeKey;
  if (record.specialListingRoute === "de_spac") return "de_spac";
  if (record.specialListingRoute === "hdr") return "hdr";
  if (isAhCandidate(record)) return "a_h";
  const structure = String(record.structureType || record.rawStructureType || "").trim().toLowerCase();
  if (/^de[- ]spac\b/.test(structure)) return "de_spac";
  if (/^hdr\b|^depositary receipt/.test(structure)) return "hdr";
  if (/^h[- ]share\b|^prc-incorporated\b|^h股/.test(structure)) return "h_share";
  if (/^red[- ]?chip\b|^红筹|^紅籌/.test(structure)) return "red_chip";
  return "other";
}

function issuerTypeInfo(recordOrKey) {
  const key = typeof recordOrKey === "string" ? recordOrKey : issuerTypeKey(recordOrKey);
  const labels = {
    a_h: { primary: "A+H", secondary: "A-share + H-share", rank: 1 },
    h_share: { primary: "H股", secondary: "H-share", rank: 2 },
    red_chip: { primary: "红筹", secondary: "Red-chip", rank: 3 },
    de_spac: { primary: "De-SPAC", secondary: "De-SPAC", rank: 4 },
    hdr: { primary: "HDR", secondary: "Depositary receipts", rank: 5 },
    other: { primary: "港资/海外", secondary: "HK & Overseas", rank: 9 }
  };
  return labels[key] || labels.other;
}

const RECORD_INDUSTRY_OVERRIDES = {
  "genor biopharma holdings limited": {
    csrcCats: ["医药制造业"],
    bizTags: ["生物医药 / 创新药"]
  },
  "csrc_notice:7672176": {
    csrcCats: ["计算机、通信和其他电子设备制造业"],
    bizTags: ["半导体 / 5G及卫星基带芯片"]
  }
};

function effectiveIndustryMeta(record) {
  const ov = RECORD_INDUSTRY_OVERRIDES[record?.id];
  const csrcCats = (record?.csrcIndustryTags?.length ? record.csrcIndustryTags : ov?.csrcCats) || [];
  const rawBiz = (record?.industryTags?.length ? record.industryTags : ov?.bizTags) || [];
  const bizTags = rawBiz.filter(t => !csrcCats.includes(t));
  const rawFallback = record?.industryDisplayLabel && !/Undetermined|未确定/i.test(record.industryDisplayLabel)
    ? record.industryDisplayLabel
    : "综合 / 待招股书披露";
  return { csrcCats, bizTags, fallbackLabel: rawFallback };
}

function renderIssuerType(record) {
  const info = issuerTypeInfo(record);
  return `<span class="issuer-type-primary">${escapeHtml(info.primary)}</span><span class="pending-en">${escapeHtml(info.secondary)}</span>`;
}

function formatChineseUnitAmount(rawValue, currency = "", approximate = false) {
  const n = Number(rawValue);
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  const sign = n < 0 ? "−" : "";
  const prefix = `${approximate ? "约 " : ""}${sign}${currency ? currency + " " : ""}`;
  if (abs >= 1e8) {
    const yi = abs / 1e8;
    return `${prefix}${yi.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}亿`;
  }
  if (abs >= 1e4) {
    const wan = abs / 1e4;
    const isExactWan = Math.abs(wan - Math.round(wan)) < 0.05;
    return `${prefix}${wan.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: isExactWan ? 0 : 1 })}万`;
  }
  return `${prefix}${abs.toLocaleString("en-US", { maximumFractionDigits: 1 })}`;
}

function formatMarketCap(record) {
  const v = record.aShareMarketCapAtA1RmbBn;
  if (!isAhCandidate(record)) return "不适用";
  if (!Number.isFinite(v) || v <= 0) return formatPending();
  return `<span title="¥${rmbBnFormatter.format(v)}B">CNY ${rmbYiFormatter.format(v * 10)}亿</span>`;
}

function formatListingMarketCap(record) {
  const v = record.listingMarketCapHkdBn;
  if (record.listingMarketCapSampleEligible !== true || !Number.isFinite(v) || v <= 0) return "—";
  const exact = Math.round(v * 1e9).toLocaleString("en-US");
  const isEst = record.listingMarketCapProvenance?.status === "estimate";
  return `<span title="HKD ${exact}${isEst ? " · 招股书/股权公开口径" : ""}">HKD ${rmbYiFormatter.format(v * 10)}亿${isEst ? '<sup class="mcap-est-tag" title="按招股书或股权公开口径估值">估</sup>' : ""}</span>`;
}

function renderValuationDetails(record, listing) {
  const data = record[listing ? "listingMarketCapProvenance" : "aShareMarketCapProvenance"];
  if (listing && !["verified","estimate"].includes(data?.status)) {
    const quote = record.hkListingSessionClose;
    if (!quote) return "";
    return `<div class="timeline-row"><span>港股收市价 / HK closing price</span><strong>HK$${escapeHtml(quote.price)} · ${escapeHtml(quote.priceDate)}</strong><a href="${escapeHtml(quote.sourceUrl)}" target="_blank" rel="noopener noreferrer">行情来源</a></div>`;
  }
  if (!data) return "";
  const policies = {
    hk_ordinary_historical_estimate: "港股收盘价计量全部普通股 / Full ordinary equity at HK close",
    ah_components_ex_treasury: "A/H分别估值，折算港币 / A/H components in HKD",
    hk_ordinary_ex_treasury: "港股收盘价计量全部普通股 / Full ordinary equity at HK close",
    hk_hdr_and_idx_ordinary_ex_treasury: "香港预托证券与印尼其余普通股分别按当地收盘价计值 / HK depositary receipts and remaining IDX shares at local closing prices",
  };
  const rows = [
    ["估值锚点 Valuation anchor", data.anchorDate],
    ...(!listing ? [["价格日期 Price date", data.priceDate], ["股本日期 Share date", data.sharesAsOf]] : []),
    ["估值口径 Basis", policies[data.policy]],
    ["币种 Currency", data.valueCurrency],
  ];
  for (const item of (data.components || [])) {
    const quantityLabel = data.status === "estimate" ? "估值采用股数 / Shares used" : item.class === "HDR" ? "香港预托证券份数 / HK depositary receipts" : `${item.class} 股数（不含库存股） / Shares ex treasury`;
    rows.push([quantityLabel, item.sharesExTreasury == null ? null : formatNumber(item.sharesExTreasury)]);
    rows.push([`${item.class} 股本日期 / Share date`, item.sharesAsOf]);
    rows.push([`${item.class} 收盘价 / Closing price`, item.price == null ? null : `${item.priceCurrency} ${item.price} · ${item.priceDate || ""}`]);
    if (item.priceStatus === "verified" && item.priceDatePolicy === "latest_exchange_session_on_or_before_valuation_date" && item.priceDate !== data.anchorDate) {
      rows.push([`${item.class} 价格口径 / Price basis`, "估值日休市，沿用最近交易日收盘价 / Market closed; most recent trading close"]);
    }
  }
  if (listing && ["ah_components_ex_treasury", "hk_hdr_and_idx_ordinary_ex_treasury"].includes(data.policy)) {
    const fx = data.fx;
    const base = data.policy === "ah_components_ex_treasury" ? "CNY" : "IDR";
    const complete = data.fxStatus === "verified" && fx?.baseCurrency === base && fx.quoteCurrency === "HKD"
      && (typeof fx.rate === "number" || (typeof fx.rate === "string" && /^\d+(?:\.\d+)?$/.test(fx.rate)))
      && Number.isFinite(Number(fx.rate)) && Number(fx.rate) > 0
      && typeof fx.date === "string" && fx.date === data.anchorDate && /^\d{4}-\d{2}-\d{2}$/.test(fx.date)
      && new Date(fx.date + "T00:00:00Z").toJSON()?.slice(0, 10) === fx.date;
    const displayRate = base === "IDR" && complete ? Number(fx.rate).toPrecision(8) : fx?.rate;
    rows.push(["当日汇率 FX", complete ? `${fx.baseCurrency}/${fx.quoteCurrency} ${displayRate} · ${fx.date}` : null]);
  }
  return `<div class="timeline">${rows.filter(([, value]) => value != null && value !== "").map(([label, value]) => `<div class="timeline-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("")}</div>`;
}

function hasCjk(value) {
  return /[\u3400-\u9fff]/.test(String(value || ""));
}

function nameParts(record) {
  if (hasCjk(record.csrcName)) {
    return { primary: record.csrcName, secondary: record.issuerName };
  }
  return { primary: record.issuerName, secondary: record.csrcName };
}

function statusLabel(status, index = 0) {
  return (state.data?.meta?.statusLabels?.[status] || statusLabels[status] || [status, status])[index];
}

function publicStatusKey(status) {
  return statusLabel(status) === statusLabel("applicability_pending") ? "applicability_pending" : status;
}

function dayUnitLabel() {
  return state.dayCountMode === "business" ? "工作日" : "自然日";
}

function dayBasisNote() {
  return state.dayCountMode === "business" ? "按中国节假日调休口径" : "按自然日差值";
}

function dayMetricEntry(field) {
  return Object.values(dayFieldPairs).find((item) => item.calendar === field || item.business === field) || null;
}

function fieldForDayMode(field, mode = state.dayCountMode) {
  const entry = dayMetricEntry(field);
  return entry ? entry[mode] : field;
}

function dayMetricField(metric) {
  return dayFieldPairs[metric]?.[state.dayCountMode] || metric;
}

function setDaySelectOptions() {
  const select = document.getElementById("daySortField");
  if (!select) return;
  const entries = currentDayMetricEntries();
  if (!entries.some((entry) => entry[state.dayCountMode] === state.daySortField)) {
    state.daySortField = entries[0]?.[state.dayCountMode] || fieldForDayMode(state.daySortField, state.dayCountMode);
    if (daySortFields.includes(state.sortField)) {
      state.sortField = state.daySortField;
      state.sortDir = defaultSortDir(state.daySortField);
    }
  }
  const html = entries
    .map((entry) => `<option value="${escapeHtml(entry[state.dayCountMode])}">${escapeHtml(entry.label)}</option>`)
    .join("");
  if (select.innerHTML !== html) select.innerHTML = html;
  select.title = dayMetricForField(state.daySortField) === "a1ToListing"
    ? "A1至上市默认升序（最快优先）"
    : "选择天数排序口径";
}

const sponsorDisplayRules = [
  { pattern: /China International Capital|CICC/i, shortName: "中金", aliases: ["CICC", "中国国际金融", "China International Capital"] },
  { pattern: /CITIC Securities/i, shortName: "中信证券", aliases: ["CITIC", "中信", "CITIC Securities"] },
  { pattern: /China Securities.*International/i, shortName: "中信建投国际", aliases: ["中信建投", "CSC", "China Securities"] },
  { pattern: /Huatai/i, shortName: "华泰国际", aliases: ["华泰", "Huatai"] },
  { pattern: /Guotai Junan/i, shortName: "国泰君安", aliases: ["国泰君安国际", "GTJA", "Guotai Junan"] },
  { pattern: /CMB International/i, shortName: "招银国际", aliases: ["招银", "CMBI", "CMB International"] },
  { pattern: /China Merchants Securities/i, shortName: "招商证券", aliases: ["招商", "CMS", "China Merchants"] },
  { pattern: /Haitong/i, shortName: "海通国际", aliases: ["海通", "Haitong"] },
  { pattern: /J\.?P\.?\s*Morgan|JP Morgan/i, shortName: "摩根大通", aliases: ["JPM", "J.P. Morgan", "JP Morgan"] },
  { pattern: /CCB International|CCBI/i, shortName: "建银国际", aliases: ["建银", "CCBI", "CCB International"] },
  { pattern: /GF Capital|GF Securities/i, shortName: "广发", aliases: ["广发证券", "GF", "GF Securities"] },
  { pattern: /ABCI/i, shortName: "农银国际", aliases: ["农银", "ABCI"] },
  { pattern: /Goldman/i, shortName: "高盛", aliases: ["Goldman Sachs"] },
  { pattern: /Morgan Stanley/i, shortName: "摩根士丹利", aliases: ["MS", "Morgan Stanley"] },
  { pattern: /CLSA|CITIC CLSA/i, shortName: "中信里昂", aliases: ["里昂", "CLSA"] },
  { pattern: /Citigroup|Citi/i, shortName: "花旗", aliases: ["Citi", "Citigroup"] },
  { pattern: /BOCI/i, shortName: "中银国际", aliases: ["中银", "BOCI"] },
  { pattern: /Merrill|BofA|Bank of America/i, shortName: "美银", aliases: ["美林", "BofA", "Bank of America", "Merrill"] },
  { pattern: /China Galaxy/i, shortName: "银河国际", aliases: ["银河", "China Galaxy"] },
  { pattern: /CMBC International/i, shortName: "民银国际", aliases: ["民银", "CMBC"] },
  { pattern: /UBS/i, shortName: "瑞银", aliases: ["UBS", "瑞銀"] },
  { pattern: /Sinolink/i, shortName: "国金", aliases: ["国金证券", "Sinolink"] },
  { pattern: /ICBC International/i, shortName: "工银国际", aliases: ["工银", "ICBC"] },
  { pattern: /HSBC|Hongkong and Shanghai Banking/i, shortName: "汇丰", aliases: ["滙豐", "汇丰银行", "HSBC"] },
  { pattern: /Shenwan Hongyuan|Shenyin Wanguo/i, shortName: "申万宏源", aliases: ["申万", "申銀萬國", "Shenwan"] },
  { pattern: /Ping An/i, shortName: "平安", aliases: ["平安证券", "Ping An"] },
  { pattern: /Deutsche/i, shortName: "德银", aliases: ["德意志银行", "Deutsche"] },
  { pattern: /Zhongtai/i, shortName: "中泰国际", aliases: ["中泰", "Zhongtai"] },
  { pattern: /Jefferies/i, shortName: "杰富瑞", aliases: ["Jefferies"] },
  { pattern: /SPDB/i, shortName: "浦银国际", aliases: ["浦银", "SPDB"] },
  { pattern: /DBS/i, shortName: "星展", aliases: ["星展银行", "DBS"] },
  { pattern: /BNP/i, shortName: "法巴", aliases: ["法国巴黎银行", "BNP", "BNP Paribas"] },
  { pattern: /BOCOM/i, shortName: "交银国际", aliases: ["交银", "BOCOM"] },
  { pattern: /China Everbright|CEB International/i, shortName: "光大国际", aliases: ["光大", "Everbright", "CEB"] },
  { pattern: /Guoyuan/i, shortName: "国元", aliases: ["Guoyuan"] },
  { pattern: /Orient Capital/i, shortName: "东方融资", aliases: ["Orient Capital"] },
  { pattern: /Rainbow/i, shortName: "Rainbow", aliases: ["Rainbow"] },
  { pattern: /Sunny Fortune/i, shortName: "Sunny", aliases: ["Sunny Fortune"] },
  { pattern: /China Industrial Securities/i, shortName: "兴证国际", aliases: ["兴证", "China Industrial Securities"] },
  { pattern: /First Shanghai/i, shortName: "第一上海", aliases: ["First Shanghai"] },
  { pattern: /Yue Xiu/i, shortName: "越秀", aliases: ["Yue Xiu"] },
  { pattern: /Alliance Capital Partners/i, shortName: "Alliance", aliases: ["Alliance"] },
  { pattern: /SDIC|Essence/i, shortName: "国投证券", aliases: ["安信", "Essence", "SDIC"] },
  { pattern: /Quam/i, shortName: "华富建业", aliases: ["Quam"] },
  { pattern: /Zero2IPO/i, shortName: "清科", aliases: ["Zero2IPO"] },
  { pattern: /South China/i, shortName: "南华", aliases: ["South China"] },
  { pattern: /Lego/i, shortName: "Lego", aliases: ["Lego"] },
  { pattern: /VBG/i, shortName: "建泉", aliases: ["VBG"] },
  { pattern: /Guosen/i, shortName: "国信", aliases: ["Guosen"] },
  { pattern: /China Renaissance/i, shortName: "华兴", aliases: ["华兴资本", "China Renaissance"] },
  { pattern: /Goldlink/i, shortName: "金联", aliases: ["Goldlink"] },
  { pattern: /Dongxing/i, shortName: "东兴", aliases: ["Dongxing"] },
  { pattern: /Macquarie/i, shortName: "麦格理", aliases: ["Macquarie"] },
  { pattern: /Altus/i, shortName: "浩德", aliases: ["Altus"] },
  { pattern: /Red Sun/i, shortName: "红日", aliases: ["Red Sun"] },
  { pattern: /Cinda/i, shortName: "信达国际", aliases: ["信达", "Cinda"] },
  { pattern: /Caitong/i, shortName: "财通国际", aliases: ["财通", "Caitong"] },
  { pattern: /Innovax/i, shortName: "创升", aliases: ["Innovax"] },
  { pattern: /Somerley/i, shortName: "新百利", aliases: ["Somerley"] },
  { pattern: /China Sunrise/i, shortName: "华升", aliases: ["China Sunrise"] }
];

const traditionalToSimplified = {
  "萬": "万", "與": "与", "專": "专", "業": "业", "東": "东", "絲": "丝", "丟": "丢", "兩": "两", "嚴": "严", "喪": "丧", "個": "个", "豐": "丰",
  "臨": "临", "為": "为", "麗": "丽", "舉": "举", "麼": "么", "義": "义", "烏": "乌", "樂": "乐", "喬": "乔", "習": "习", "鄉": "乡",
  "書": "书", "買": "买", "亂": "乱", "爭": "争", "於": "于", "虧": "亏", "雲": "云", "亞": "亚", "產": "产", "畝": "亩", "親": "亲",
  "褻": "亵", "嚲": "亸", "億": "亿", "僅": "仅", "從": "从", "侖": "仑", "倉": "仓", "儀": "仪", "們": "们", "價": "价", "眾": "众",
  "優": "优", "會": "会", "傘": "伞", "偉": "伟", "傳": "传", "傷": "伤", "倫": "伦", "偽": "伪", "佇": "伫", "體": "体", "餘": "余",
  "傭": "佣", "僉": "佥", "俠": "侠", "侶": "侣", "僥": "侥", "偵": "侦", "側": "侧", "僑": "侨", "儈": "侩", "儂": "侬", "儼": "俨",
  "儉": "俭", "債": "债", "傾": "倾", "偻": "偻", "償": "偿", "儲": "储", "兒": "儿", "兌": "兑", "內": "内", "兩": "两", "冊": "册",
  "寫": "写", "軍": "军", "農": "农", "馮": "冯", "沖": "冲", "決": "决", "況": "况", "凍": "冻", "淨": "净", "準": "准", "涼": "凉",
  "減": "减", "湊": "凑", "凜": "凛", "幾": "几", "鳳": "凤", "憑": "凭", "凱": "凯", "擊": "击", "鑿": "凿", "剎": "刹", "劑": "剂",
  "則": "则", "剛": "刚", "創": "创", "刪": "删", "別": "别", "剗": "刬", "剄": "刭", "剎": "刹", "劉": "刘", "劊": "刽", "劍": "剑",
  "剝": "剥", "劇": "剧", "勸": "劝", "辦": "办", "務": "务", "勛": "勋", "動": "动", "勵": "励", "勁": "劲", "勞": "劳", "勢": "势",
  "勻": "匀", "匭": "匦", "匯": "汇", "區": "区", "協": "协", "單": "单", "賣": "卖", "盧": "卢", "鹵": "卤", "衛": "卫", "卻": "却",
  "廠": "厂", "廳": "厅", "歷": "历", "厲": "厉", "壓": "压", "厭": "厌", "廈": "厦", "縣": "县", "參": "参", "雙": "双", "發": "发",
  "變": "变", "敘": "叙", "疊": "叠", "葉": "叶", "號": "号", "嘆": "叹", "嘰": "叽", "嚇": "吓", "嗎": "吗", "啟": "启", "吳": "吴",
  "吶": "呐", "嘔": "呕", "員": "员", "聽": "听", "嗆": "呛", "嗚": "呜", "詠": "咏", "鹹": "咸", "響": "响", "啞": "哑", "嘩": "哗",
  "噲": "哙", "喲": "哟", "嘜": "唛", "喚": "唤", "啄": "啄", "問": "问", "啓": "启", "啞": "哑", "嘖": "啧", "嘗": "尝", "嘮": "唠",
  "嘯": "啸", "嘰": "叽", "噴": "喷", "噸": "吨", "嚨": "咙", "嚐": "尝", "嚮": "向", "嚶": "嘤", "嚴": "严", "囑": "嘱", "囂": "嚣",
  "團": "团", "園": "园", "國": "国", "圖": "图", "圓": "圆", "聖": "圣", "場": "场", "壞": "坏", "塊": "块", "堅": "坚", "壇": "坛",
  "壩": "坝", "墳": "坟", "墜": "坠", "壟": "垄", "壘": "垒", "墾": "垦", "執": "执", "堯": "尧", "報": "报", "塢": "坞", "墊": "垫",
  "塵": "尘", "塹": "堑", "墮": "堕", "壯": "壮", "聲": "声", "殼": "壳", "壺": "壶", "處": "处", "備": "备", "複": "复", "夠": "够",
  "頭": "头", "誇": "夸", "夾": "夹", "奪": "夺", "奮": "奋", "奧": "奥", "妝": "妆", "婦": "妇", "媽": "妈", "嫵": "妩", "嫻": "娴",
  "嬌": "娇", "嬈": "娆", "娛": "娱", "媧": "娲", "嫗": "妪", "媼": "媪", "嬋": "婵", "嬸": "婶", "孫": "孙", "學": "学", "孿": "孪",
  "寧": "宁", "寶": "宝", "實": "实", "寵": "宠", "審": "审", "寫": "写", "寬": "宽", "賓": "宾", "寢": "寝", "對": "对", "尋": "寻",
  "導": "导", "將": "将", "爾": "尔", "塵": "尘", "嘗": "尝", "堯": "尧", "尷": "尴", "屍": "尸", "盡": "尽", "層": "层", "屜": "屉",
  "屬": "属", "岡": "冈", "島": "岛", "峽": "峡", "崗": "岗", "巋": "岿", "嶇": "岖", "嶄": "崭", "嶼": "屿", "歲": "岁", "豈": "岂",
  "嶺": "岭", "嶽": "岳", "巔": "巅", "幣": "币", "帥": "帅", "師": "师", "帳": "帐", "帶": "带", "幀": "帧", "幫": "帮", "幹": "干",
  "幾": "几", "庫": "库", "廁": "厕", "廂": "厢", "廄": "厩", "廈": "厦", "廚": "厨", "廝": "厮", "廟": "庙", "廠": "厂", "廡": "庑",
  "廢": "废", "廣": "广", "廩": "廪", "廬": "庐", "廳": "厅", "弒": "弑", "張": "张", "強": "强", "彆": "别", "彈": "弹", "彌": "弥",
  "彎": "弯", "彙": "汇", "彥": "彦", "後": "后", "徑": "径", "從": "从", "徠": "徕", "復": "复", "徵": "征", "徹": "彻", "恆": "恒",
  "恥": "耻", "悅": "悦", "悶": "闷", "惡": "恶", "惱": "恼", "惲": "恽", "愛": "爱", "愜": "惬", "愨": "悫", "愴": "怆", "愷": "恺",
  "愾": "忾", "態": "态", "慣": "惯", "慘": "惨", "慚": "惭", "慟": "恸", "慪": "怄", "慫": "怂", "慮": "虑", "慳": "悭", "慶": "庆",
  "憂": "忧", "憊": "惫", "憐": "怜", "憑": "凭", "憚": "惮", "憤": "愤", "憫": "悯", "憮": "怃", "憲": "宪", "憶": "忆", "懇": "恳",
  "應": "应", "懌": "怿", "懍": "懔", "懟": "怼", "懣": "懑", "懲": "惩", "懶": "懒", "懷": "怀", "懸": "悬", "懺": "忏", "懼": "惧",
  "懾": "慑", "戀": "恋", "戇": "戆", "戔": "戋", "戲": "戏", "戧": "戗", "戰": "战", "戩": "戬", "戶": "户", "拋": "抛", "挾": "挟",
  "捨": "舍", "掃": "扫", "掄": "抡", "掙": "挣", "掛": "挂", "採": "采", "揀": "拣", "換": "换", "揮": "挥", "損": "损", "搖": "摇",
  "搗": "捣", "搜": "搜", "搶": "抢", "摑": "掴", "摜": "掼", "摟": "搂", "摯": "挚", "摳": "抠", "摶": "抟", "撈": "捞", "撐": "撑",
  "撓": "挠", "撥": "拨", "撫": "抚", "撲": "扑", "撳": "揿", "撻": "挞", "撾": "挝", "撿": "捡", "擁": "拥", "擄": "掳", "擇": "择",
  "擊": "击", "擋": "挡", "擔": "担", "據": "据", "擠": "挤", "擬": "拟", "擯": "摈", "擰": "拧", "擱": "搁", "擲": "掷", "擴": "扩",
  "擺": "摆", "擻": "擞", "擾": "扰", "攆": "撵", "攏": "拢", "攔": "拦", "攖": "撄", "攙": "搀", "攜": "携", "攝": "摄", "攢": "攒",
  "攣": "挛", "攤": "摊", "攪": "搅", "攬": "揽", "敗": "败", "敘": "叙", "敵": "敌", "數": "数", "斂": "敛", "斃": "毙", "斕": "斓",
  "斬": "斩", "斷": "断", "於": "于", "時": "时", "晉": "晋", "晝": "昼", "暈": "晕", "暉": "晖", "暢": "畅", "暫": "暂", "曄": "晔",
  "曆": "历", "曇": "昙", "曉": "晓", "曖": "暧", "曠": "旷", "曨": "昽", "曬": "晒", "書": "书", "會": "会", "朧": "胧", "東": "东",
  "極": "极", "構": "构", "槍": "枪", "楓": "枫", "梟": "枭", "櫃": "柜", "檸": "柠", "檢": "检", "樓": "楼", "標": "标", "樞": "枢",
  "樣": "样", "樸": "朴", "樹": "树", "橋": "桥", "機": "机", "橢": "椭", "橫": "横", "檔": "档", "檯": "台", "檳": "槟", "檸": "柠",
  "櫥": "橱", "櫻": "樱", "權": "权", "欄": "栏", "欽": "钦", "歐": "欧", "殲": "歼", "殺": "杀", "殼": "壳", "毀": "毁", "毆": "殴",
  "畢": "毕", "氣": "气", "氫": "氢", "氬": "氩", "氳": "氲", "漢": "汉", "湯": "汤", "溝": "沟", "沒": "没", "淚": "泪", "淥": "渌",
  "潔": "洁", "潛": "潜", "潤": "润", "澀": "涩", "淵": "渊", "淶": "涞", "淺": "浅", "漿": "浆", "澆": "浇", "湞": "浈", "濁": "浊",
  "測": "测", "濟": "济", "瀏": "浏", "渾": "浑", "滸": "浒", "濃": "浓", "澤": "泽", "濤": "涛", "澗": "涧", "瀋": "沈", "瀘": "泸",
  "濾": "滤", "瀟": "潇", "灑": "洒", "灣": "湾", "滅": "灭", "燈": "灯", "靈": "灵", "災": "灾", "爐": "炉", "點": "点", "煉": "炼",
  "熾": "炽", "爍": "烁", "爛": "烂", "爭": "争", "爺": "爷", "牆": "墙", "牽": "牵", "犧": "牺", "狀": "状", "獨": "独", "狹": "狭",
  "獅": "狮", "獎": "奖", "獵": "猎", "豬": "猪", "貓": "猫", "現": "现", "瑋": "玮", "環": "环", "璽": "玺", "瓊": "琼", "電": "电",
  "畫": "画", "當": "当", "疇": "畴", "療": "疗", "瘡": "疮", "瘋": "疯", "瘍": "疡", "瘓": "痪", "瘞": "瘗", "瘡": "疮", "癆": "痨",
  "癇": "痫", "癉": "瘅", "癒": "愈", "癘": "疠", "癟": "瘪", "癢": "痒", "癤": "疖", "癥": "症", "癧": "疬", "癩": "癞", "癬": "癣",
  "癭": "瘿", "癮": "瘾", "癰": "痈", "癱": "瘫", "癲": "癫", "發": "发", "皚": "皑", "皰": "疱", "盜": "盗", "盞": "盏", "監": "监",
  "盤": "盘", "盧": "卢", "眥": "眦", "眾": "众", "睏": "困", "睜": "睁", "矚": "瞩", "矯": "矫", "礦": "矿", "碼": "码", "磚": "砖",
  "確": "确", "磧": "碛", "磯": "矶", "禪": "禅", "禮": "礼", "禱": "祷", "禍": "祸", "禎": "祯", "離": "离", "禿": "秃", "稅": "税",
  "穀": "谷", "穌": "稣", "積": "积", "穎": "颖", "窩": "窝", "窪": "洼", "窮": "穷", "竄": "窜", "竅": "窍", "竇": "窦", "競": "竞",
  "筆": "笔", "筍": "笋", "箋": "笺", "節": "节", "範": "范", "築": "筑", "篤": "笃", "簡": "简", "簽": "签", "簾": "帘", "籃": "篮",
  "籌": "筹", "籤": "签", "籲": "吁", "粵": "粤", "糞": "粪", "糧": "粮", "糾": "纠", "紀": "纪", "紂": "纣", "約": "约", "紅": "红",
  "紋": "纹", "納": "纳", "紐": "纽", "紓": "纾", "純": "纯", "紕": "纰", "紗": "纱", "紙": "纸", "級": "级", "紛": "纷", "紜": "纭",
  "紡": "纺", "緊": "紧", "細": "细", "紱": "绂", "紳": "绅", "紹": "绍", "紺": "绀", "終": "终", "絆": "绊", "組": "组", "絎": "绗",
  "結": "结", "絕": "绝", "絛": "绦", "絞": "绞", "絡": "络", "給": "给", "絢": "绚", "統": "统", "絲": "丝", "絳": "绛", "絹": "绢",
  "綁": "绑", "綃": "绡", "綏": "绥", "經": "经", "綜": "综", "綠": "绿", "綢": "绸", "綣": "绻", "綫": "线", "維": "维", "綱": "纲",
  "網": "网", "綴": "缀", "綵": "彩", "綸": "纶", "綹": "绺", "綺": "绮", "綻": "绽", "綽": "绰", "綾": "绫", "綿": "绵", "緄": "绲",
  "緇": "缁", "緊": "紧", "緋": "绯", "緒": "绪", "緘": "缄", "緙": "缂", "線": "线", "緝": "缉", "緞": "缎", "締": "缔", "緡": "缗",
  "緣": "缘", "編": "编", "緩": "缓", "緬": "缅", "緯": "纬", "練": "练", "緶": "缏", "緹": "缇", "緻": "致", "縈": "萦", "縉": "缙",
  "縊": "缢", "縋": "缒", "縐": "绉", "縑": "缣", "縛": "缚", "縝": "缜", "縞": "缟", "縟": "缛", "縣": "县", "縫": "缝", "縭": "缡",
  "縮": "缩", "縱": "纵", "縲": "缧", "縴": "纤", "縵": "缦", "縷": "缕", "縹": "缥", "總": "总", "績": "绩", "繃": "绷", "繅": "缫",
  "繆": "缪", "繈": "襁", "繒": "缯", "織": "织", "繕": "缮", "繚": "缭", "繞": "绕", "繡": "绣", "繢": "缋", "繩": "绳", "繪": "绘",
  "繫": "系", "繭": "茧", "繮": "缰", "繯": "缳", "繰": "缲", "繳": "缴", "繹": "绎", "繼": "继", "繽": "缤", "纈": "缬", "續": "续",
  "纏": "缠", "纓": "缨", "纖": "纤", "纜": "缆", "缽": "钵", "罈": "坛", "罌": "罂", "罰": "罚", "羅": "罗", "羆": "罴", "羈": "羁",
  "羋": "芈", "羥": "羟", "義": "义", "習": "习", "翹": "翘", "聖": "圣", "聞": "闻", "聯": "联", "聰": "聪", "聲": "声", "聳": "耸",
  "職": "职", "聶": "聂", "聾": "聋", "肅": "肃", "脅": "胁", "脈": "脉", "脛": "胫", "脫": "脱", "腎": "肾", "腫": "肿", "腳": "脚",
  "腸": "肠", "膚": "肤", "膠": "胶", "膽": "胆", "膾": "脍", "臉": "脸", "臍": "脐", "臏": "膑", "臘": "腊", "臚": "胪", "臟": "脏",
  "臠": "脔", "臢": "臜", "臨": "临", "與": "与", "興": "兴", "舉": "举", "舊": "旧", "艙": "舱", "艦": "舰", "艱": "艰", "艷": "艳",
  "藝": "艺", "節": "节", "薌": "芗", "蕪": "芜", "蘆": "芦", "蘇": "苏", "蘊": "蕴", "蘋": "苹", "藍": "蓝", "薊": "蓟", "虛": "虚",
  "蟲": "虫", "蝕": "蚀", "蟻": "蚁", "蠶": "蚕", "衆": "众", "術": "术", "衛": "卫", "衝": "冲", "袞": "衮", "補": "补", "裝": "装",
  "裡": "里", "製": "制", "複": "复", "褲": "裤", "襲": "袭", "見": "见", "觀": "观", "規": "规", "覓": "觅", "視": "视", "覘": "觇",
  "覡": "觋", "覥": "觍", "覦": "觎", "親": "亲", "覬": "觊", "覯": "觏", "覲": "觐", "覷": "觑", "覺": "觉", "覽": "览", "覿": "觌",
  "觔": "筋", "觴": "觞", "觸": "触", "訁": "讠", "訂": "订", "訃": "讣", "計": "计", "訊": "讯", "訌": "讧", "討": "讨", "訐": "讦",
  "訓": "训", "訕": "讪", "訖": "讫", "託": "托", "記": "记", "訛": "讹", "訝": "讶", "訟": "讼", "訣": "诀", "訥": "讷", "訪": "访",
  "設": "设", "許": "许", "訴": "诉", "診": "诊", "註": "注", "詁": "诂", "詆": "诋", "詎": "讵", "詐": "诈", "詒": "诒", "詔": "诏",
  "評": "评", "詛": "诅", "詞": "词", "詠": "咏", "詢": "询", "詣": "诣", "試": "试", "詩": "诗", "詫": "诧", "詬": "诟", "詭": "诡",
  "詮": "诠", "話": "话", "該": "该", "詳": "详", "詵": "诜", "詼": "诙", "誅": "诛", "誇": "夸", "誌": "志", "認": "认", "誑": "诳",
  "誒": "诶", "誕": "诞", "誘": "诱", "語": "语", "誠": "诚", "誡": "诫", "誣": "诬", "誤": "误", "誥": "诰", "誦": "诵", "誨": "诲",
  "說": "说", "誰": "谁", "課": "课", "誹": "诽", "誼": "谊", "調": "调", "諂": "谄", "諄": "谆", "談": "谈", "諉": "诿", "請": "请",
  "諍": "诤", "諏": "诹", "諑": "诼", "諒": "谅", "論": "论", "諗": "谂", "諛": "谀", "諜": "谍", "諧": "谐", "諫": "谏", "諭": "谕",
  "諮": "谘", "諱": "讳", "諳": "谙", "諶": "谌", "諷": "讽", "諸": "诸", "諺": "谚", "諾": "诺", "謀": "谋", "謁": "谒", "謂": "谓",
  "謄": "誊", "謅": "诌", "謊": "谎", "謎": "谜", "謐": "谧", "謔": "谑", "謖": "谡", "謗": "谤", "謙": "谦", "講": "讲", "謝": "谢",
  "謠": "谣", "謡": "谣", "謨": "谟", "謫": "谪", "謬": "谬", "謳": "讴", "謹": "谨", "謾": "谩", "譁": "哗", "證": "证", "譎": "谲",
  "譏": "讥", "譖": "谮", "識": "识", "譙": "谯", "譚": "谭", "譜": "谱", "警": "警", "譫": "谵", "譯": "译", "議": "议", "譴": "谴",
  "護": "护", "譽": "誉", "讀": "读", "變": "变", "讒": "谗", "讓": "让", "讕": "谰", "讖": "谶", "讚": "赞", "讜": "谠", "貝": "贝",
  "貞": "贞", "負": "负", "財": "财", "貢": "贡", "貧": "贫", "貨": "货", "販": "贩", "貪": "贪", "貫": "贯", "責": "责", "貯": "贮",
  "貴": "贵", "貶": "贬", "買": "买", "貸": "贷", "費": "费", "貼": "贴", "貽": "贻", "貿": "贸", "賀": "贺", "賁": "贲", "賂": "赂",
  "賃": "赁", "賄": "贿", "資": "资", "賈": "贾", "賊": "贼", "賑": "赈", "賒": "赊", "賓": "宾", "賕": "赇", "賙": "赒", "賚": "赉",
  "賜": "赐", "賞": "赏", "賠": "赔", "賡": "赓", "賢": "贤", "賣": "卖", "賤": "贱", "賦": "赋", "質": "质", "賬": "账", "賭": "赌",
  "賴": "赖", "賵": "赗", "賺": "赚", "購": "购", "賽": "赛", "贄": "贽", "贅": "赘", "贈": "赠", "贊": "赞", "贍": "赡", "贏": "赢",
  "贓": "赃", "贖": "赎", "贗": "赝", "贛": "赣", "趕": "赶", "趙": "赵", "趨": "趋", "躉": "趸", "躍": "跃", "躑": "踯", "躒": "跞",
  "躓": "踬", "躕": "蹰", "躚": "跹", "躡": "蹑", "躥": "蹿", "躦": "躜", "軀": "躯", "車": "车", "軋": "轧", "軌": "轨", "軍": "军",
  "軒": "轩", "軔": "轫", "軟": "软", "軤": "轷", "軫": "轸", "軲": "轱", "軸": "轴", "軹": "轵", "軺": "轺", "軻": "轲", "軼": "轶",
  "軾": "轼", "較": "较", "輅": "辂", "輇": "辁", "載": "载", "輊": "轾", "輒": "辄", "輓": "挽", "輔": "辅", "輕": "轻", "輛": "辆",
  "輜": "辎", "輝": "辉", "輞": "辋", "輟": "辍", "輥": "辊", "輦": "辇", "輩": "辈", "輪": "轮", "輯": "辑", "輸": "输", "輻": "辐",
  "輾": "辗", "輿": "舆", "轂": "毂", "轄": "辖", "轅": "辕", "轆": "辘", "轉": "转", "轍": "辙", "轎": "轿", "轔": "辚", "轟": "轰",
  "轡": "辔", "轢": "轹", "轤": "轳", "辦": "办", "辭": "辞", "辯": "辩", "農": "农", "逕": "迳", "這": "这", "連": "连", "週": "周",
  "進": "进", "遊": "游", "運": "运", "過": "过", "達": "达", "違": "违", "遙": "遥", "遜": "逊", "遞": "递", "遠": "远", "適": "适",
  "遲": "迟", "遷": "迁", "選": "选", "遺": "遗", "遼": "辽", "邁": "迈", "還": "还", "邇": "迩", "邊": "边", "邏": "逻", "鄧": "邓",
  "鄭": "郑", "鄰": "邻", "鄲": "郸", "鄴": "邺", "鄶": "郐", "鄺": "邝", "酈": "郦", "醞": "酝", "醫": "医", "醬": "酱", "釀": "酿",
  "釁": "衅", "釋": "释", "釐": "厘", "釒": "钅", "鈍": "钝", "鈔": "钞", "鐘": "钟", "鈣": "钙", "鈦": "钛", "鈞": "钧", "鈉": "钠",
  "鋼": "钢", "鉅": "钜", "鉛": "铅", "鉤": "钩", "鉑": "铂", "銀": "银", "銅": "铜", "銘": "铭", "銳": "锐", "銷": "销", "鋁": "铝",
  "鋒": "锋", "鋅": "锌", "錦": "锦", "錄": "录", "錢": "钱", "錫": "锡", "錯": "错", "錳": "锰", "錶": "表", "鍋": "锅", "鍍": "镀",
  "鍛": "锻", "鍾": "钟", "鎂": "镁", "鎮": "镇", "鏈": "链", "鏡": "镜", "鏽": "锈", "鐵": "铁", "鑄": "铸", "鑑": "鉴", "鑒": "鉴",
  "鑠": "铄", "鑣": "镳", "鑰": "钥", "鑽": "钻", "鑾": "銮", "長": "长", "門": "门", "閃": "闪", "閉": "闭", "開": "开", "閏": "闰",
  "閑": "闲", "間": "间", "閔": "闵", "閘": "闸", "閡": "阂", "閣": "阁", "閥": "阀", "閨": "闺", "閩": "闽", "閭": "闾", "閱": "阅",
  "閻": "阎", "闊": "阔", "闆": "板", "闈": "闱", "闔": "阖", "闖": "闯", "關": "关", "闞": "阚", "闡": "阐", "闢": "辟", "闥": "闼",
  "阪": "坂", "陘": "陉", "陝": "陕", "陣": "阵", "陰": "阴", "陳": "陈", "陸": "陆", "陽": "阳", "隉": "陧", "隊": "队", "階": "阶",
  "際": "际", "隨": "随", "險": "险", "隱": "隐", "隴": "陇", "隸": "隶", "雋": "隽", "雖": "虽", "雙": "双", "雜": "杂", "雞": "鸡",
  "離": "离", "難": "难", "雲": "云", "電": "电", "霧": "雾", "霽": "霁", "靂": "雳", "靄": "霭", "靈": "灵", "靚": "靓", "靜": "静",
  "頂": "顶", "頃": "顷", "項": "项", "順": "顺", "頇": "顸", "須": "须", "頊": "顼", "頌": "颂", "預": "预", "頑": "顽", "頒": "颁",
  "頓": "顿", "頗": "颇", "領": "领", "頡": "颉", "頤": "颐", "頦": "颏", "頭": "头", "頰": "颊", "頲": "颋", "頸": "颈", "頻": "频",
  "顆": "颗", "題": "题", "額": "额", "顎": "颚", "顏": "颜", "顓": "颛", "願": "愿", "顙": "颡", "顛": "颠", "類": "类", "顢": "颟",
  "顥": "颢", "顧": "顾", "顫": "颤", "顬": "颥", "顯": "显", "顰": "颦", "顱": "颅", "顳": "颞", "顴": "颧", "風": "风", "颱": "台",
  "颳": "刮", "颶": "飓", "颺": "扬", "飛": "飞", "饑": "饥", "飯": "饭", "飲": "饮", "飾": "饰", "飽": "饱", "餃": "饺", "餅": "饼",
  "養": "养", "餌": "饵", "餓": "饿", "餘": "余", "餡": "馅", "館": "馆", "饋": "馈", "饒": "饶", "饗": "飨", "饞": "馋", "饢": "馕",
  "馬": "马", "駁": "驳", "駐": "驻", "駕": "驾", "駛": "驶", "駝": "驼", "駟": "驷", "駢": "骈", "駭": "骇", "駱": "骆", "騎": "骑",
  "騙": "骗", "騷": "骚", "驅": "驱", "驚": "惊", "驗": "验", "驢": "驴", "驥": "骥", "髏": "髅", "髒": "脏", "體": "体", "鬆": "松",
  "鬍": "胡", "鬚": "须", "鬥": "斗", "鬧": "闹", "鬨": "哄", "鬱": "郁", "魎": "魉", "魘": "魇", "魚": "鱼", "魯": "鲁", "鮑": "鲍",
  "鮮": "鲜", "鯉": "鲤", "鯨": "鲸", "鯊": "鲨", "鱷": "鳄", "鳥": "鸟", "鳩": "鸠", "鳳": "凤", "鳴": "鸣", "鴻": "鸿", "鵬": "鹏",
  "鶴": "鹤", "鷗": "鸥", "鷹": "鹰", "鹼": "碱", "鹽": "盐", "麗": "丽", "麥": "麦", "黃": "黄", "點": "点", "黨": "党", "齊": "齐",
  "齒": "齿", "龍": "龙", "龐": "庞", "龔": "龚",
  "來": "来", "劃": "划", "勝": "胜", "夢": "梦", "宮": "宫", "嵐": "岚", "揚": "扬", "昇": "升", "榮": "荣", "歡": "欢",
  "滄": "沧", "滙": "汇", "滬": "沪", "潯": "浔", "濰": "潍", "濱": "滨", "瀾": "澜", "無": "无", "熱": "热", "營": "营",
  "瑤": "瑶", "礎": "础", "腦": "脑", "臥": "卧", "華": "华", "萊": "莱", "蓋": "盖", "蓮": "莲", "藥": "药", "蘭": "兰",
  "詰": "诘", "賾": "赜", "鈴": "铃", "鋪": "铺", "鋰": "锂", "鎖": "锁", "鐳": "镭", "馭": "驭", "騰": "腾", "鱘": "鲟",
  "鴿": "鸽", "麵": "面", "臺": "台", "証": "证"
};

// Presentation only: the licensed entity, sponsor ID and ranking inputs stay unchanged.
const guolianCapitalMarketName = "Guolian Securities International Capital Market Co., Limited";
const guolianCapitalMarketEarlierLabel = "国联证券国际资本市场";
const guolianCapitalMarketDisplay = "国联国际";

function yingsightGuolianDisplay(name) {
  const value = String(name || "").trim();
  return value.toLowerCase() === guolianCapitalMarketName.toLowerCase() ||
    value === guolianCapitalMarketEarlierLabel || value === "國聯證券國際資本市場"
    ? guolianCapitalMarketDisplay : "";
}

function withSponsorRosterDisplay(roster) {
  if (!Array.isArray(roster?.rows) || !Array.isArray(roster?.paused)) return roster;
  function round(row) {
    if (!row.institutions?.some(i => i.sponsorId === "guolian" && yingsightGuolianDisplay(i.legalName))) return row;
    return { ...row, institutions: row.institutions.map(i => i.sponsorId === "guolian" && yingsightGuolianDisplay(i.legalName)
      ? { ...i, displayName: guolianCapitalMarketDisplay } : i) };
  }
  return { ...roster, rows: roster.rows.map(round), paused: roster.paused.map(round) };
}

const sponsorShortNameCache = new Map();

function sponsorShortName(name) {
  const raw = String(name || "").trim();
  if (!raw || raw === "待抽取") return raw;
  const cached = sponsorShortNameCache.get(raw);
  if (cached !== undefined) return cached;
  const registered = state.data?.meta?.sponsorEntities?.[raw];
  const matched = sponsorDisplayRules.find((rule) => rule.pattern.test(raw));
  const result = yingsightGuolianDisplay(raw) || registered?.shortNameZh || matched?.shortName || raw;
  sponsorShortNameCache.set(raw, result);
  return result;
}

function sponsorSearchAliases(name) {
  const raw = String(name || "").trim();
  const matched = sponsorDisplayRules.find((rule) => rule.pattern.test(raw) || rule.shortName === raw);
  const registered = state.data?.meta?.sponsorEntities?.[raw];
  if (yingsightGuolianDisplay(raw)) return [guolianCapitalMarketDisplay, "國聯國際", guolianCapitalMarketEarlierLabel, registered?.legalNameZh, registered?.ce].filter(Boolean);
  if (registered) return [registered.shortNameZh, registered.legalNameZh, registered.ce];
  return matched ? [matched.shortName, ...(matched.aliases || [])] : [];
}

function sponsorDisplayEntries(record) {
  const entries = [];
  const seen = new Set();
  for (const sponsor of record.sponsors || []) {
    const shortName = sponsorShortName(sponsor);
    if (!shortName) continue;
    const key = shortName.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({ shortName, fullName: sponsor, registered: state.data?.meta?.sponsorEntities?.[sponsor] });
  }
  return entries;
}

function sponsorLabels(record) {
  return sponsorDisplayEntries(record).map((entry) => entry.shortName);
}

function foldTraditional(value) {
  return String(value || "").replace(/[\u3400-\u9fff]/g, (char) => traditionalToSimplified[char] || char);
}

function normalizeSearchText(value) {
  return foldTraditional(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[()（）【】\[\],，.。;；:：'’"“”\-_/\\]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const HIDDEN_INTERNAL_TAGS = new Set(["已上市", "HKEX全量上市样本", "未见于最新状态表"]);

const tagDictionary = {
  "已上市": { en: "Listed", title: "Listed on HKEX / 已在港交所上市", cls: "listed-tag" },
  "密交": { en: "Confidential route", title: "保密递交上市申请 / Confidential submission of a listing application", cls: "info-tag" },
  "通知书待核": { en: "Notice pending", title: "Listed, but a source-backed CSRC filing notice is not yet matched / 已上市但尚未匹配到官方备案通知书", cls: "pending-listed-tag" },
  "官方状态冲突": { en: "Official status conflict", title: "The same latest CSRC status workbook contains different statuses for this issuer; the contradiction is preserved and no ordering is inferred / 同一份最新官方备案情况表载有不同状态，页面保留矛盾且不推断先后", cls: "outlier-tag" },
  "介绍上市": { en: "Introduction", title: "Listing by introduction; excluded from ordinary IPO duration statistics / 介绍上市，不计入普通IPO周期统计", cls: "info-tag" },
  "RTO": { en: "Reverse takeover", title: "Reverse takeover; excluded from ordinary IPO duration statistics / 反向收购，不计入普通IPO周期统计", cls: "info-tag" },
  "RTO已完成": { en: "RTO completed", title: "Official completion announcement; the completion date is separate from the original IPO date / 官方公告确认交易完成；完成日与首次IPO日分别记录", cls: "info-tag" },
  "待HKEX公开": { en: "HKEX AP not public", title: "Official CSRC notice exists, but no public HKEX AP/listing row is currently matched / 已有官方备案通知书，但暂未匹配到公开HKEX AP或上市行", cls: "info-tag" },
  "无需备案": { en: "Filing N/A", title: "No filing required for this listing event; see the applicability basis / 本次上市事项无需备案，具体依据见适用性说明", cls: "info-tag" },
  "制度前A1": { en: "Pre-regime A1", title: "All A1 cycles predate the CSRC filing regime effective date 2023-03-31 / 全部A1周期早于备案新规生效日", cls: "info-tag" },
  "A1已失效": { en: "A1 lapsed", title: "HKEX application lapsed; CSRC filing remains standing and a refiling is typical / 港交所申请已失效，备案仍然有效，通常会重新递交", cls: "inactive-tag" },
  "已撤回": { en: "Withdrawn", title: "HKEX application withdrawn / 港交所申请已撤回", cls: "inactive-tag" },
  "已拒绝": { en: "Rejected", title: "HKEX application rejected / 港交所申请被拒", cls: "inactive-tag" },
  "outlier剔除统计": { en: "Outlier excluded", title: "Excluded from headline duration statistics: no post-regime A1 cycle precedes the CSRC notice (e.g. filing completed under an earlier lapsed cycle) / 通知书早于已知的制度后A1周期，无有效统计锚点，不计入头部时长统计", cls: "outlier-tag" },
  "制度后A1锚点": { en: "Post-regime A1 anchor", title: "Earliest A1 predates the CSRC filing regime; durations are anchored to the first A1 cycle posted on/after 2023-03-31 / 最早A1早于备案新规，时长统计以制度生效后的第一次A1为锚点", cls: "info-tag" },
  "过渡期内上市": { en: "Listed in transition period", title: "主板上市日在境外上市备案制度过渡期内；招股书披露见项目详情。 / See issuer details for the prospectus disclosure.", cls: "info-tag" },
  "过渡期A1锚点": { en: "Transition cohort", title: "In-process application straddled the regime effective date (存量在审); the displayed filing clock starts at 2023-03-31 and the true A1 anchor is unobservable, so this record is excluded from headline duration statistics / 申请周期跨越制度生效日，展示时长自2023-03-31起算；真实A1锚点不可观测，不计入头部时长统计", cls: "outlier-tag" },
  "前轮A1锚点": { en: "Previous-cycle A1 anchor", title: "The selected A1 falls on the CSRC notice date, so the displayed filing clock uses the latest earlier A1 in the HKEX consolidated index; a pre-regime fallback is excluded from headline statistics / 所选A1与通知书同日，展示时长改用港交所综合索引中通知日前最近一轮A1；如该日期早于备案新规则不计入头部统计", cls: "info-tag" },
  "GEM转主板": { en: "GEM-to-Main transfer", title: "Transfer from GEM to the Main Board; filing or reporting obligations depend on the transaction / GEM转主板；备案或报告义务须根据具体交易判断", cls: "info-tag" }
};

function isStatsOutlier(record) {
  if (record.specialListingRoute) return false;
  if (record.csrcFilingRequired !== true) return false;
  if ((record.statusTags || []).includes("密交")) return false;
  if ((record.statusTags || []).includes("过渡期A1锚点")) return false;
  if (record.durationSampleEligible === false && record.a1Date && (record.noticeDate || record.csrcReceivedDate)) return true;
  if ((record.timelineFlags || []).includes("csrc_notice_before_received_chronology_conflict")) return true;
  return false;
}

function visibleStatusTags(record) {
  const tags = (record.statusTags || []).filter((tag) => !HIDDEN_INTERNAL_TAGS.has(tag));
  if (state.hkexStage === "all" && record.practicalStage === "listed") tags.unshift("已上市");
  if (isStatsOutlier(record)) tags.push("outlier剔除统计");
  return tags;
}

function renderStatusTags(record) {
  const tags = visibleStatusTags(record);
  if (!tags.length) return "";
  return `
    <span class="status-tag-list">
      ${tags.map((tag) => {
        const info = tagDictionary[tag] || {};
        const en = info.en ? `<small>${escapeHtml(info.en)}</small>` : "";
        return `<span class="${escapeHtml(info.cls || "")}" title="${escapeHtml(info.title || tag)}">${escapeHtml(tag)}${en}</span>`;
      }).join("")}
    </span>
  `;
}

function issuerDocumentSource(source) {
  if (!source) return "";
  const ap = /^https:\/\/www1\.hkexnews\.hk\/app\/(sehk|gem)\/\d{4}\/\d+\/documents\/(sehk|gem)\d+(_c)?\.pdf$/.test(source.url);
  const report = /^https:\/\/www1?\.hkexnews\.hk\/listedco\/listconews\/(sehk|gem)\/\d{4}\/\d{4}\/\d+(_c)?\.pdf$/.test(source.url);
  if (!ap && !report) return "";
  const pages = (source.pdfPages || []).filter(page => Number.isInteger(page) && page > 0);
  if (!pages.length) return "";
  const doc = {PHIP:"聆讯后资料集", AP:"申请版本", board_transfer_announcement:"转板公告", annual_results:"全年业绩公告"}[source.documentType] || "港交所文件";
  return `<a href="${escapeHtml(source.url)}#page=${pages[0]}" target="_blank" rel="noreferrer">${doc} · ${escapeHtml(source.documentDate)} · PDF 第${pages.join("、")}页</a>`;
}

function renderListingRole(record, detailed = false) {
  const role = record.listingRoleDisclosure;
  if (!role) return "";
  let label;
  if (role.kind === "sole_listing_agent" && role.legalName) {
    label = `独家上市代理 · ${role.legalName}`;
  } else if (role.kind === "chapter_9b_transfer") {
    label = "第9B章简化转板";
  } else {
    return "";
  }
  if (!detailed) return `<span>${escapeHtml(label)}</span>`;
  return `<div class="sponsor-detail"><strong>${escapeHtml(label)}</strong>${issuerDocumentSource(role.source)}</div>`;
}

function renderIssuerDisclosure(record) {
  const disclosure = record.filingScopeDisclosure;
  const incorporation = record.issuerJurisdictionEvidence;
  const filing = disclosure && record.csrcFilingApplicability === "pending"
    ? `<p>${escapeHtml(disclosure.detailZh)}<br>${escapeHtml(disclosure.detailEn)}<br>${issuerDocumentSource(disclosure.source)}</p>` : "";
  const domicile = incorporation
    ? `<p>注册地 / Incorporation · ${escapeHtml(incorporation.jurisdictionZh)} / ${escapeHtml(record.issuerJurisdiction)}<br>${issuerDocumentSource(incorporation.source)}</p>` : "";
  return filing + domicile;
}

function renderStatusBadge(record) {
  const hkexStatus = record.hkexPublicStatus || "";
  const milestones = {
    Listed: ["已上市", "Listed on HKEX"],
    Active: ["备案适用待核", "CSRC applicability pending"],
    Lapsed: ["港交所申请已失效", "HKEX application lapsed"],
    Withdrawn: ["已撤回港交所申请", "HKEX application withdrawn"],
    Rejected: ["港交所已拒绝申请", "HKEX application rejected"],
  };
  const milestone = record.status === "applicability_pending" ? milestones[hkexStatus] : null;
  const labels = milestone || [statusLabel(record.status), statusLabel(record.status, 1)];
  return `
    <span class="status-stack">
      <span class="badge ${escapeHtml(record.status)}"><b>${escapeHtml(labels[0])}</b><small>${escapeHtml(labels[1])}</small></span>
      ${renderStatusTags(record)}
    </span>
  `;
}

// Reviewed projection of overrides/public_document_facts.json. The source register
// validates the PDF bytes, issuer, signed date, stock code and operative language.
// A source citation alone never establishes the current application/offer status.
const offeringNoticeEvidence = [
  {
    "issuerId": "ganzhou hemay pharmaceutical co., ltd. - b",
    "issuerName": "Ganzhou Hemay Pharmaceutical Co., Ltd. - B",
    "applicationDate": "2026-06-08",
    "applicationId": "108622",
    "kind": "offeringPostponement",
    "stockCode": "00054",
    "date": "2026-11-04",
    "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1104/2026110400409.pdf",
    "pages": [
      2,
      3
    ],
    "research": {
      "date": "2026-10-30",
      "offerShares": 55210000,
      "newShares": 55210000,
      "saleShares": 0,
      "postShares": 452056576,
      "hongKongShares": 5521000,
      "internationalShares": 49689000,
      "priceLow": 15.5,
      "priceHigh": 18.9,
      "priceAdjustmentLow": 14.0,
      "capitalComponents": [
        [
          "未上市股份",
          142877096
        ],
        [
          "全流通转换 H 股",
          253969480
        ],
        [
          "本轮新发 H 股",
          55210000
        ]
      ],
      "denominatorPages": [
        247,
        24
      ],
      "quantityPages": [
        2,
        291
      ],
      "partyPages": [
        77,
        78
      ],
      "structurePages": [
        291,
        292
      ],
      "mechanism": "可酌情重分配至 15%",
      "sponsors": [
        {
          "name": "SDIC Securities Corporate Finance (Hong Kong) Limited",
          "shortName": "国投证券企业融资（香港）",
          "roles": []
        }
      ],
      "cmis": [
        {
          "name": "SDIC Securities (Hong Kong) Limited",
          "shortName": "国投证券（香港）",
          "roles": [
            "保荐人整体协调人（Sponsor-OC）",
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "SPDB International Capital Limited",
          "shortName": "浦银国际融资",
          "roles": [
            "整体协调人",
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "China Industrial Securities International Capital Limited",
          "shortName": "兴证国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "CMB International Capital Limited",
          "shortName": "招银国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "CCB International Capital Limited",
          "shortName": "建银国际金融",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "BOCOM International Securities Limited",
          "shortName": "交银国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Guosen Securities (HK) Brokerage Company, Limited",
          "shortName": "国信证券（香港）经纪",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "uSmart Securities Limited",
          "shortName": "盈立证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Patrons Securities Limited",
          "shortName": "Patrons Securities",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "ABCI Capital Limited",
          "shortName": "农银国际融资",
          "roles": [
            "联席账簿管理人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "ABCI Securities Company Limited",
          "shortName": "农银国际证券",
          "roles": [
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        }
      ],
      "cornerstoneStatus": "disclosed",
      "cornerstoneScenarios": [
        {
          "price": 18.9,
          "shares": 12041400
        },
        {
          "price": 15.5,
          "shares": 14682800
        }
      ],
      "cornerstonePages": [
        249,
        251,
        252,
        253,
        254,
        255,
        439,
        440
      ],
      "cornerstones": [
        {
          "name": "GF Fund Management Co., Ltd.",
          "shortName": "广发基金",
          "type": "中国内地公募基金管理人",
          "pdfPages": [
            251,
            252
          ],
          "capacity": "代表旗下数只基金全权认购",
          "profileUrl": "https://www.gffunds.com.cn/gywm/4/202609/t20260903_431076.shtml",
          "id": "gf-mainland",
          "commitmentCurrency": "USD",
          "commitmentAmount": 9500000,
          "feesIncluded": false
        },
        {
          "name": "GF International Investment Management Limited",
          "shortName": "广发国际（GF Fund HK）",
          "type": "香港持牌资管",
          "pdfPages": [
            252
          ],
          "capacity": "代表旗下一只基金全权认购",
          "id": "gf-hk",
          "commitmentCurrency": "USD",
          "commitmentAmount": 500000,
          "feesIncluded": false
        },
        {
          "name": "China Universal Asset Management Co., Ltd.",
          "shortName": "汇添富基金",
          "type": "中国内地公募基金管理人",
          "pdfPages": [
            252,
            253
          ],
          "capacity": "代表旗下数只基金全权认购",
          "id": "cuam-mainland",
          "commitmentCurrency": "USD",
          "commitmentAmount": 8000000,
          "feesIncluded": false
        },
        {
          "name": "China Universal Asset Management (Hong Kong) Company Limited",
          "shortName": "汇添富香港",
          "type": "香港持牌资管",
          "pdfPages": [
            253
          ],
          "capacity": "代表 CUAM China-Hong Kong Strategy Fund 全权认购",
          "id": "cuam-hk",
          "commitmentCurrency": "USD",
          "commitmentAmount": 1000000,
          "feesIncluded": false
        },
        {
          "name": "Fullgoal Fund Management Co., Ltd.",
          "shortName": "富国基金",
          "type": "中国内地公募基金管理人",
          "pdfPages": [
            253,
            254
          ],
          "capacity": "代表旗下数只公募基金全权认购",
          "id": "fullgoal-mainland",
          "commitmentCurrency": "USD",
          "commitmentAmount": 5372000,
          "feesIncluded": false
        },
        {
          "name": "Fullgoal Asset Management (HK) Limited",
          "shortName": "富国香港",
          "type": "香港持牌资管",
          "pdfPages": [
            254
          ],
          "capacity": "代表旗下一只基金全权认购",
          "id": "fullgoal-hk",
          "commitmentCurrency": "USD",
          "commitmentAmount": 1628000,
          "feesIncluded": false
        },
        {
          "name": "E Fund Management Co., Ltd.",
          "shortName": "易方达基金",
          "type": "中国内地公募基金管理人",
          "pdfPages": [
            254
          ],
          "capacity": "以代理身份代表旗下一只基金全权认购",
          "profileUrl": "https://www.efunds.com.cn/lm/jgd-sy/",
          "id": "efund",
          "commitmentCurrency": "USD",
          "commitmentAmount": 3000000,
          "feesIncluded": false
        }
      ],
      "announcementWording": "现时市况",
      "market": {
        "date": "2026-11-04",
        "hsiClose": 23919.5,
        "changePercent": 1.673,
        "turnoverHkd": 236896230172,
        "sourceLabel": "港交所日报",
        "sourceUrl": "https://www.hkex.com.hk/chi/stat/smstat/dayquot/d261104c.htm",
        "listedLast7Days": 0,
        "listingReportUrl": "https://www2.hkexnews.hk/-/media/HKEXnews/Homepage/New-Listings/New-Listing-Information/New-Listing-Report/Main/NLR2026_Eng.xlsx"
      },
      "prospectusUrl": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000029.pdf",
      "prospectusSha256": "e7e3594bcd41dfe41516e274dccf857adbfe06495225b87357a8738f471780a7",
      "ocSources": [
        {
          "url": "https://www1.hkexnews.hk/app/sehk/2026/108622/documents/sehk26060801741.pdf",
          "date": "2026-06-08",
          "sha256": "15efda2bb2315bd390333df71f130db2e18b56a759498a3e1065cef10fde9713",
          "publishedDate": "08/06/2026"
        }
      ],
      "cornerstoneCommitmentTotal": {
        "currency": "USD",
        "amount": 29000000,
        "label": "计划认购额",
        "basis": "原指示价 HKD 15.50–18.90"
      },
      "cornerstoneGroups": [
        {
          "id": "gf",
          "name": "广发基金",
          "memberIds": [
            "gf-mainland",
            "gf-hk"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "中国内地公募基金管理人"
            },
            {
              "dimension": "认购",
              "label": "代旗下基金全权认购"
            },
            {
              "dimension": "特征",
              "label": "内地管理人及全资香港子公司"
            }
          ],
          "pdfPages": [
            251,
            252,
            254,
            439
          ],
          "ranking": {
            "metric": "非货公募规模",
            "currency": "RMB",
            "amountHundredMillion": 11209.42,
            "rank": 3,
            "asOf": "2026-06-30",
            "dataProvider": "Wind、公司统计",
            "sourceUrl": "https://static.cninfo.com.cn/finalpage/2026-08-29/1225532942.PDF#page=23",
            "sourceLabel": "广发证券半年报 p.23",
            "publicationDate": "2026-08-29"
          }
        },
        {
          "id": "cuam",
          "name": "汇添富基金",
          "memberIds": [
            "cuam-mainland",
            "cuam-hk"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "中国内地公募基金管理人"
            },
            {
              "dimension": "认购",
              "label": "代旗下基金全权认购"
            },
            {
              "dimension": "特征",
              "label": "内地管理人及全资香港子公司"
            }
          ],
          "pdfPages": [
            252,
            253,
            254,
            439
          ]
        },
        {
          "id": "fullgoal",
          "name": "富国基金",
          "memberIds": [
            "fullgoal-mainland",
            "fullgoal-hk"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "中国内地公募基金管理人"
            },
            {
              "dimension": "认购",
              "label": "代旗下基金全权认购"
            },
            {
              "dimension": "特征",
              "label": "内地公募基金及香港基金账户"
            }
          ],
          "pdfPages": [
            253,
            254,
            439
          ]
        },
        {
          "id": "efund",
          "name": "易方达基金",
          "memberIds": [
            "efund"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "中国内地公募基金管理人"
            },
            {
              "dimension": "认购",
              "label": "以代理身份代一只基金认购"
            },
            {
              "dimension": "特征",
              "label": "QDII · 全球医疗健康投资"
            }
          ],
          "pdfPages": [
            254,
            440
          ]
        }
      ],
      "plannedMarketCap": {
        "priceHkd": 17.3,
        "method": "postSharesTimesProspectusPrice",
        "priceBasis": "招股书采用价 HKD 17.30",
        "pdfPages": [
          24,
          25
        ],
        "decimals": 2,
        "amountHkd": 7820578764.8,
        "overAllotmentExercised": false
      },
      "displayName": "和美药业",
      "roundId": "offering:00054:2026-10-30",
      "reallocationPricing": "香港增至 15% 时：最终价格取 HKD 15.50 与调低后价格两者较低者"
    }
  },
  {
    "issuerId": "changzhou microintelligence co., ltd",
    "issuerName": "Changzhou Microintelligence Co., Ltd",
    "applicationDate": "2026-03-31",
    "applicationId": "108374",
    "kind": "offeringPostponement",
    "stockCode": "03275",
    "date": "2026-10-25",
    "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1025/2026102500001.pdf",
    "pages": [
      1,
      2,
      3
    ],
    "research": {
      "date": "2026-10-20",
      "offerShares": 37275800,
      "newShares": 37275800,
      "saleShares": 0,
      "postShares": 372757356,
      "hongKongShares": 3727600,
      "internationalShares": 33548200,
      "priceLow": 16.63,
      "priceHigh": 21.46,
      "capitalComponents": [
        [
          "全流通转换 H 股",
          335481556
        ],
        [
          "本轮新发 H 股",
          37275800
        ]
      ],
      "denominatorPages": [
        232,
        23,
        119
      ],
      "quantityPages": [
        2,
        290
      ],
      "partyPages": [
        73,
        74,
        75
      ],
      "structurePages": [
        290,
        291,
        292
      ],
      "mechanism": "机制 B · 无强制回拨",
      "sponsors": [
        {
          "name": "Orient Capital (Hong Kong) Limited",
          "shortName": "东方融资（香港）",
          "roles": []
        }
      ],
      "cmis": [
        {
          "name": "Orient Securities (Hong Kong) Limited",
          "shortName": "东方证券（香港）",
          "roles": [
            "保荐人整体协调人（Sponsor-OC）",
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "BOCI Asia Limited",
          "shortName": "中银国际亚洲",
          "roles": [
            "整体协调人",
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "Futu Securities International (Hong Kong) Limited",
          "shortName": "富途证券国际（香港）",
          "roles": [
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "China Industrial Securities International Capital Limited",
          "shortName": "兴证国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "CMBC Securities Company Limited",
          "shortName": "民银证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "First Shanghai Securities Limited",
          "shortName": "第一上海证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Huafu International Securities Limited",
          "shortName": "华福国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "ICBC International Securities Limited",
          "shortName": "工银国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Shanxi Securities International Limited",
          "shortName": "山证国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "SPDB International Capital Limited",
          "shortName": "浦银国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Tiger Brokers (HK) Global Limited",
          "shortName": "老虎证券（香港）环球",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Yuet Sheung International Securities Limited",
          "shortName": "粤商国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        }
      ],
      "cornerstoneStatus": "disclosed",
      "cornerstoneScenarios": [
        {
          "price": 21.46,
          "shares": 731300
        },
        {
          "price": 16.63,
          "shares": 943700
        }
      ],
      "cornerstonePages": [
        275,
        276,
        277,
        278,
        412
      ],
      "cornerstones": [
        {
          "name": "Elbe Rhein Investment Limited",
          "shortName": "易北莱茵投资",
          "type": "私人投资及资产管理公司",
          "pdfPages": [
            278
          ],
          "capacity": "公司直接签约认购",
          "id": "elbe",
          "commitmentCurrency": "USD",
          "commitmentAmount": 2000000,
          "feesIncluded": false,
          "formerName": "Migao Corporation Limited (米高集团有限公司)"
        }
      ],
      "announcementWording": "包括当时市况在内的多项因素",
      "market": {
        "date": "2026-10-23",
        "hsiClose": 23093.37,
        "changePercent": 0.692,
        "turnoverHkd": 249783590343,
        "sourceLabel": "港交所日报",
        "sourceUrl": "https://www.hkex.com.hk/chi/stat/smstat/dayquot/d261023c.htm",
        "listedLast7Days": 0,
        "listingReportUrl": "https://www2.hkexnews.hk/-/media/HKEXnews/Homepage/New-Listings/New-Listing-Information/New-Listing-Report/Main/NLR2026_Eng.xlsx"
      },
      "prospectusUrl": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000029.pdf",
      "prospectusSha256": "0b2da8fb140c1a13a630e3e99eb157feb7a8096a1434f306c6f3423690f69434",
      "ocSources": [
        {
          "url": "https://www1.hkexnews.hk/app/sehk/2026/108374/documents/sehk26033100372.pdf",
          "date": "2026-03-31",
          "sha256": "33c1a8a2df59c9ef7c8a0e30f2825320409256aa3f8c5321f8f2f5e2f224248f",
          "publishedDate": "31/03/2026"
        }
      ],
      "cornerstoneCommitmentTotal": {
        "currency": "USD",
        "amount": 2000000,
        "label": "计划认购额",
        "equivalentHkd": 15700000
      },
      "cornerstoneGroups": [
        {
          "id": "elbe",
          "name": "易北莱茵投资",
          "memberIds": [
            "elbe"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "私人投资公司全资股东"
            },
            {
              "dimension": "认购",
              "label": "透过易北莱茵投资签约"
            },
            {
              "dimension": "特征",
              "label": "科技及智能制造投资"
            }
          ],
          "pdfPages": [
            277,
            278,
            412
          ],
          "displayName": "Jonas Liu",
          "displayRole": "全资持有人",
          "ownership": "全资持有易北莱茵投资",
          "profile": "微亿基石签约方 Elbe Rhein 的全资持有人；载体从事科技及智能制造投资"
        }
      ],
      "cornerstoneFunding": {
        "label": "认购资金（招股书列示）",
        "description": "自身资金、股东资金或所管理资产；未细分本单来源",
        "pdfPages": [
          276
        ]
      },
      "plannedMarketCap": {
        "priceHkd": 19.05,
        "method": "postSharesTimesProspectusPrice",
        "priceBasis": "中位价 HKD 19.05",
        "pdfPages": [
          23,
          275
        ],
        "decimals": 2,
        "amountHkd": 7101027631.8,
        "overAllotmentExercised": false
      },
      "displayName": "常州微亿智造",
      "roundId": "offering:03275:2026-10-20"
    }
  },
  {
    "issuerId": "jiangsu slender west lake cultural tourism co. ltd",
    "issuerName": "Jiangsu Slender West Lake Cultural Tourism Co. Ltd",
    "applicationDate": "2026-03-30",
    "applicationId": "108373",
    "kind": "offeringPostponement",
    "stockCode": "06157",
    "date": "2026-10-20",
    "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000564.pdf",
    "pages": [
      1,
      2,
      3
    ],
    "research": {
      "date": "2026-10-14",
      "offerShares": 44760000,
      "newShares": 44760000,
      "saleShares": 0,
      "postShares": 179025816,
      "hongKongShares": 4476000,
      "internationalShares": 40284000,
      "priceLow": 3.92,
      "priceHigh": 5.07,
      "capitalComponents": [
        [
          "原内资股",
          134265816
        ],
        [
          "本轮新发 H 股",
          44760000
        ]
      ],
      "denominatorPages": [
        215,
        18,
        97
      ],
      "quantityPages": [
        2,
        288
      ],
      "partyPages": [
        62,
        63
      ],
      "structurePages": [
        288,
        289,
        290
      ],
      "mechanism": "机制 B · 无强制回拨",
      "sponsors": [
        {
          "name": "China Everbright Capital Limited",
          "shortName": "中国光大融资",
          "roles": []
        }
      ],
      "cmis": [
        {
          "name": "China Everbright Securities (HK) Limited",
          "shortName": "中国光大证券（香港）",
          "roles": [
            "独家整体协调人",
            "独家全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "Bluestone Securities (HK) CO., Limited",
          "shortName": "Bluestone Securities (HK)",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Caitong International Securities Company Limited",
          "shortName": "财通国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "China Industrial Securities International Capital Limited",
          "shortName": "兴证国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "China Renaissance Securities (Hong Kong) Limited",
          "shortName": "华兴证券（香港）",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "CMB International Capital Limited",
          "shortName": "招银国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "CMBC Securities Company Limited",
          "shortName": "民银证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "ICBC International Securities Limited",
          "shortName": "工银国际证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "South China Securities Limited",
          "shortName": "南华证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "SPDB International Capital Limited",
          "shortName": "浦银国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Sunfund Securities Limited",
          "shortName": "Sunfund Securities",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Zheshang International Financial Holdings Co., Limited",
          "shortName": "浙商国际金融控股",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        }
      ],
      "cornerstoneStatus": "not_disclosed",
      "cornerstoneScenarios": [],
      "cornerstonePages": [
        440
      ],
      "cornerstones": [],
      "announcementWording": "包括当时市况在内的多项因素",
      "market": {
        "date": "2026-10-20",
        "hsiClose": 23867.74,
        "changePercent": -1.319,
        "turnoverHkd": 190454582738,
        "sourceLabel": "港交所日报",
        "sourceUrl": "https://www.hkex.com.hk/chi/stat/smstat/dayquot/d261020c.htm",
        "listedLast7Days": 1,
        "listingReportUrl": "https://www2.hkexnews.hk/-/media/HKEXnews/Homepage/New-Listings/New-Listing-Information/New-Listing-Report/Main/NLR2026_Eng.xlsx"
      },
      "prospectusUrl": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1014/2026101400023.pdf",
      "prospectusSha256": "cc25588930d424e1d7b221547d07aa1dd15ed7417637dcbfc861e899bf8d3131",
      "ocSources": [
        {
          "url": "https://www1.hkexnews.hk/app/sehk/2026/108373/documents/sehk26100700094.pdf",
          "date": "2026-10-07",
          "sha256": "80ab64b67e2f6106fe08366c4c19c9251b31d59931a2bbb55644d0a6d4bb6a99",
          "publishedDate": "07/10/2026"
        },
        {
          "url": "https://www1.hkexnews.hk/app/sehk/2026/108373/documents/sehk26033100112.pdf",
          "date": "2026-03-30",
          "sha256": "17288d3b48172ee9a19d49c91f22f90f78afecfd9638efc8d664874a049d5895",
          "publishedDate": "31/03/2026"
        }
      ],
      "cornerstoneGroups": [],
      "plannedMarketCap": {
        "priceHkd": 4.5,
        "method": "postSharesTimesProspectusPrice",
        "priceBasis": "中位价 HKD 4.50",
        "pdfPages": [
          18,
          97,
          215
        ],
        "decimals": 2,
        "amountHkd": 805616172.0,
        "overAllotmentExercised": false
      },
      "displayName": "瘦西湖文旅",
      "roundId": "offering:06157:2026-10-14",
      "preIpo": {
        "kind": "equity",
        "label": "1 名股权投资者",
        "role": "上市前股权投资",
        "roundDate": "2026-10-14",
        "scenarioPriceHkd": 4.5,
        "costCurrency": "RMB",
        "hkdPerCostUnit": 1.155268022181146,
        "fxLabel": "HKD 1 = RMB 0.86560",
        "basis": "中位价 HKD 4.50 · 绿鞋前 · 不计税费及期间股息",
        "postShares": 179025816,
        "sourcePages": [
          23,
          60,
          93,
          95,
          96,
          98,
          215
        ],
        "investors": [
          {
            "displayName": "大运河（扬州）文旅基金",
            "legalName": "Jiangsu Grand Canal (Yangzhou) Cultural Tourism Development Fund (Limited Partnership)",
            "legalNameZh": "江苏省大运河（扬州）文化旅游发展基金（有限合伙）",
            "role": "上市前股权投资",
            "profile": "2019年设立的投资基金；出资人包括江苏省及扬州国资投资机构",
            "sourcePages": [
              23,
              93,
              95,
              96,
              98,
              215
            ],
            "investmentDate": "2023-03-17",
            "fullyPaidDate": "2023-06-01",
            "originalShares": 2797045,
            "currentShares": 13425816,
            "preOfferTotalShares": 134265816,
            "postOfferTotalShares": 179025816,
            "costCurrency": "RMB",
            "cost": 28557829.45,
            "adjustedCostPerShare": "2.127083333333333333333333333",
            "scenarioPriceHkd": "4.5",
            "rmbPerHkd": "0.8656",
            "id": "grand-canal-yangzhou",
            "holdingLabel": "发售前持股（资本化后）",
            "displayRole": "投资基金",
            "shares": 13425816,
            "preShares": 134265816
          }
        ],
        "roundId": "offering:06157:2026-10-14"
      }
    }
  },
  {
    "issuerId": "shenzhen forms syntron information co., ltd.",
    "issuerName": "Shenzhen Forms Syntron Information Co., Ltd.",
    "applicationDate": "2026-07-05",
    "applicationId": "108727",
    "kind": "offeringPostponement",
    "stockCode": "06700",
    "date": "2026-09-17",
    "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0917/2026091701579.pdf",
    "pages": [
      1,
      2,
      3
    ],
    "research": {
      "date": "2026-09-14",
      "offerShares": 58961100,
      "newShares": 58961100,
      "saleShares": 0,
      "postShares": 589610375,
      "hongKongShares": 5896200,
      "internationalShares": 53064900,
      "priceLow": null,
      "priceHigh": 16.0,
      "capitalComponents": [
        [
          "原 A 股",
          530649275
        ],
        [
          "本轮新发 H 股",
          58961100
        ]
      ],
      "denominatorPages": [
        221,
        27,
        406
      ],
      "quantityPages": [
        2,
        288
      ],
      "partyPages": [
        85
      ],
      "structurePages": [
        288,
        289,
        290
      ],
      "mechanism": "机制 B · 无强制回拨",
      "sponsors": [
        {
          "name": "CMB International Capital Limited",
          "shortName": "招银国际融资",
          "roles": []
        },
        {
          "name": "Guosen Securities (HK) Capital Company Limited",
          "shortName": "国信证券（香港）融资",
          "roles": []
        }
      ],
      "cmis": [
        {
          "name": "CMB International Capital Limited",
          "shortName": "招银国际融资",
          "roles": [
            "保荐人整体协调人（Sponsor-OC）",
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "Guosen Securities (HK) Capital Company Limited",
          "shortName": "国信证券（香港）融资",
          "roles": [
            "保荐人整体协调人（Sponsor-OC）",
            "联席全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "Victory Securities Company Limited",
          "shortName": "胜利证券",
          "roles": [
            "联席账簿管理人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Emperio Securities And Assets Management Limited",
          "shortName": "Emperio Securities and Assets Management",
          "roles": [
            "联席账簿管理人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Futu Securities International (Hong Kong) Limited",
          "shortName": "富途证券国际（香港）",
          "roles": [
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Get Nice Securities Limited",
          "shortName": "结好证券",
          "roles": [
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Harmonia Capital Limited",
          "shortName": "Harmonia Capital",
          "roles": [
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Innovax Securities Limited",
          "shortName": "建泉证券",
          "roles": [
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        }
      ],
      "cornerstoneStatus": "disclosed",
      "cornerstoneScenarios": [
        {
          "price": 16.0,
          "shares": 7431200
        }
      ],
      "cornerstonePages": [
        216,
        217,
        218,
        219,
        465
      ],
      "cornerstones": [
        {
          "name": "Mr. Cheng Chi Heng",
          "shortName": "郑志恒",
          "type": "个人投资者",
          "pdfPages": [
            218
          ],
          "id": "cheng",
          "commitmentCurrency": "HKD",
          "commitmentAmount": 40000000,
          "capacity": "个人直接认购",
          "feesIncluded": true
        },
        {
          "name": "Successful Lotus Limited",
          "shortName": "Successful Lotus",
          "type": "私人投资控股公司",
          "pdfPages": [
            218
          ],
          "capacity": "李家杰全资持有的投资控股公司",
          "id": "successful-lotus",
          "commitmentCurrency": "HKD",
          "commitmentAmount": 39600000,
          "feesIncluded": false
        },
        {
          "name": "Thalassa Capital Dynamics SPC (acting for and on behalf of Thalassa Horizon SP)",
          "shortName": "Thalassa Capital / Thalassa Horizon SP",
          "type": "股权投资载体",
          "pdfPages": [
            218,
            219
          ],
          "manager": "Seascape Synergy Group Limited",
          "id": "thalassa",
          "commitmentCurrency": "HKD",
          "commitmentAmount": 30000000,
          "capacity": "通过 Thalassa Horizon SP 认购",
          "feesIncluded": true
        },
        {
          "name": "Yeebo Alpha Limited",
          "shortName": "Yeebo Alpha",
          "type": "产业集团投资载体",
          "pdfPages": [
            219
          ],
          "capacity": "亿都（国际控股）有限公司全资投资子公司",
          "id": "yeebo-alpha",
          "commitmentCurrency": "HKD",
          "commitmentAmount": 10000000,
          "feesIncluded": false
        }
      ],
      "announcementWording": "包括当时市况在内的多项因素",
      "market": {
        "date": "2026-09-17",
        "hsiClose": 24604.29,
        "changePercent": -0.44,
        "turnoverHkd": 185586000000,
        "sourceLabel": "华富财经",
        "sourceUrl": "https://quamnet.com/post/fkXPwq8pgktJkQOyqH1mk",
        "listedLast7Days": 0,
        "listingReportUrl": "https://www2.hkexnews.hk/-/media/HKEXnews/Homepage/New-Listings/New-Listing-Information/New-Listing-Report/Main/NLR2026_Eng.xlsx"
      },
      "prospectusUrl": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400005.pdf",
      "prospectusSha256": "af4d588ed2bcaf260f947aa695818b30e8c332b0051f0fb01ec39eef0f145251",
      "ocSources": [
        {
          "url": "https://www1.hkexnews.hk/app/sehk/2026/108727/documents/sehk26070500184.pdf",
          "date": "2026-07-05",
          "sha256": "1c9eb68bcc8f399e3ebc354b3225af7f125fddf919bdf1e7dfb4c765f4f4abab",
          "publishedDate": "05/07/2026"
        }
      ],
      "cornerstoneCommitmentTotal": {
        "currency": "HKD",
        "amount": 119600000,
        "label": "计划认购额"
      },
      "cornerstoneGroups": [
        {
          "id": "cheng",
          "name": "郑志恒",
          "memberIds": [
            "cheng"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "个人投资者"
            },
            {
              "dimension": "认购",
              "label": "个人直接认购"
            },
            {
              "dimension": "特征",
              "label": "周大福珠宝副主席兼执行董事"
            }
          ],
          "pdfPages": [
            217,
            218,
            465
          ],
          "displayName": "郑志恒",
          "displayRole": "直接签约",
          "profile": "周大福珠宝（01929）副主席兼执行董事（招股书当期）"
        },
        {
          "id": "successful-lotus",
          "name": "Successful Lotus",
          "memberIds": [
            "successful-lotus"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "个人投资者"
            },
            {
              "dimension": "认购",
              "label": "透过全资投资控股公司签约"
            },
            {
              "dimension": "特征",
              "label": "恒基地产主席兼董事总经理"
            }
          ],
          "pdfPages": [
            217,
            218,
            465
          ],
          "displayName": "李家杰",
          "displayRole": "全资持有人",
          "ownership": "全资持有 Successful Lotus",
          "profile": "恒基兆业地产（00012）主席兼董事总经理，创办人李兆基之子",
          "profileSources": [
            {
              "label": "恒基 · 李家杰职务",
              "url": "https://www.hld.com/tc/about-the-group/our-leadership/dr-lee-ka-kit"
            },
            {
              "label": "恒基 · 创办人资料",
              "url": "https://www.hld.com/en/about-the-group/our-leadership/dr-lee-shau-kee?is_preload=1"
            }
          ]
        },
        {
          "id": "thalassa",
          "name": "Thalassa Capital",
          "memberIds": [
            "thalassa"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "外部投资管理人"
            },
            {
              "dimension": "认购",
              "label": "管理 Thalassa Horizon SP 账户"
            },
            {
              "dimension": "特征",
              "label": "开曼 SPC · 独立投资组合"
            }
          ],
          "pdfPages": [
            217,
            218,
            219,
            465
          ],
          "displayName": "Seascape Synergy",
          "displayRole": "管理人",
          "profile": "Thalassa Horizon SP 的外部管理人"
        },
        {
          "id": "yeebo-alpha",
          "name": "Yeebo Alpha",
          "memberIds": [
            "yeebo-alpha"
          ],
          "tags": [
            {
              "dimension": "身份",
              "label": "香港上市产业集团"
            },
            {
              "dimension": "认购",
              "label": "透过全资投资子公司签约"
            },
            {
              "dimension": "特征",
              "label": "显示器件及 AI 算力"
            }
          ],
          "pdfPages": [
            217,
            219,
            465
          ],
          "displayName": "亿都（00259）",
          "displayRole": "母公司",
          "ownership": "全资持有 Yeebo Alpha",
          "profile": "香港上市产业集团；显示器件及 AI 算力业务"
        }
      ],
      "cornerstoneFunding": {
        "label": "认购资金（招股书列示）",
        "description": "自身资金、股东资金或受托资产；未逐名细分",
        "pdfPages": [
          216
        ]
      },
      "plannedMarketCap": {
        "priceHkd": 16.0,
        "method": "disclosedAPlusH",
        "amountHkd": 15612030000,
        "priceBasis": "A+H · H 股最高价 HKD 16.00 情景",
        "pdfPages": [
          27
        ],
        "decimals": 2,
        "aShares": 530649275,
        "aReferencePriceRmb": 23.9,
        "hShares": 58961100,
        "hShareMarketCapHkd": 943380000,
        "overAllotmentExercised": false
      },
      "displayName": "四方精创",
      "roundId": "offering:06700:2026-09-14"
    }
  },
  {
    "issuerId": "ekh limited",
    "issuerName": "EKH Limited",
    "applicationDate": "2026-04-01",
    "applicationId": "108390",
    "kind": "offeringNotProceeding",
    "stockCode": "02523",
    "date": "2026-07-08",
    "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070801370.pdf",
    "pages": [
      1,
      2,
      3
    ],
    "research": {
      "date": "2026-06-30",
      "offerShares": 51600000,
      "newShares": 51600000,
      "saleShares": 0,
      "postShares": 438578285,
      "hongKongShares": 5160000,
      "internationalShares": 46440000,
      "priceLow": 2.2,
      "priceHigh": 2.68,
      "capitalComponents": [
        [
          "已发行普通股",
          285940889
        ],
        [
          "上市前可转债转换",
          80620476
        ],
        [
          "上市前股份奖励",
          20416920
        ],
        [
          "本轮新发股份",
          51600000
        ]
      ],
      "denominatorPages": [
        295,
        28,
        166
      ],
      "quantityPages": [
        2,
        370
      ],
      "partyPages": [
        93,
        94
      ],
      "structurePages": [
        370,
        371,
        372
      ],
      "mechanism": "可酌情重分配至 15%",
      "sponsors": [
        {
          "name": "Quam Capital Limited",
          "shortName": "华富建业企业融资",
          "roles": []
        },
        {
          "name": "Alliance Capital Partners Limited",
          "shortName": "同人融资",
          "roles": []
        }
      ],
      "cmis": [
        {
          "name": "Quam Securities Limited",
          "shortName": "华富建业证券",
          "roles": [
            "保荐人整体协调人（Sponsor-OC）",
            "独家全球协调人",
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": true
        },
        {
          "name": "CEB International Capital Corporation Limited",
          "shortName": "光银国际资本",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "CMB International Capital Limited",
          "shortName": "招银国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Eddid Securities and Futures Limited",
          "shortName": "艾德证券期货",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Grand China Securities Limited",
          "shortName": "大中华证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "Orient Securities (Hong Kong) Limited",
          "shortName": "东方证券（香港）",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "SBI E2-Capital Securities Limited",
          "shortName": "SBI E2-Capital Securities",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "SPDB International Capital Limited",
          "shortName": "浦银国际融资",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        },
        {
          "name": "uSmart Securities Limited",
          "shortName": "盈立证券",
          "roles": [
            "联席账簿管理人",
            "联席牵头经办人"
          ],
          "overallCoordinator": false
        }
      ],
      "cornerstoneStatus": "not_disclosed",
      "cornerstoneScenarios": [],
      "cornerstonePages": [
        586,
        587
      ],
      "cornerstones": [],
      "publicSubscription": "香港公开发售获超额认购",
      "market": {
        "date": "2026-07-08",
        "hsiClose": 24199.46,
        "changePercent": 2.99,
        "turnoverHkd": 375835000000,
        "sourceLabel": "新华社",
        "sourceUrl": "https://www.xinhuanet.com/20260708/2afddbbd1ea040eba7ecf7e6a798da86/c.html",
        "listedLast7Days": 6,
        "listingReportUrl": "https://www2.hkexnews.hk/-/media/HKEXnews/Homepage/New-Listings/New-Listing-Information/New-Listing-Report/Main/NLR2026_Eng.xlsx"
      },
      "prospectusUrl": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000027.pdf",
      "prospectusSha256": "10cff38ca9c60fdabfe841e03ecea2a05ede66206f94732961ec6709b63017bb",
      "ocSources": [
        {
          "url": "https://www1.hkexnews.hk/app/sehk/2026/108390/documents/sehk26040100606.pdf",
          "date": "2026-03-31",
          "sha256": "96382b718db76c824879ed6b0ce4422167107131f0c487b854d211711a262c1c",
          "publishedDate": "01/04/2026"
        }
      ],
      "cornerstoneGroups": [],
      "plannedMarketCap": {
        "priceHkd": 2.44,
        "method": "disclosedTotal",
        "amountHkd": 1070100000,
        "priceBasis": "中位价 HKD 2.44",
        "pdfPages": [
          166
        ],
        "decimals": 1,
        "overAllotmentExercised": false
      },
      "displayName": "永康控股 EKH",
      "roundId": "offering:02523:2026-06-30",
      "preIpo": {
        "kind": "convertible",
        "label": "7 名可转债投资者",
        "role": "上市前可转债",
        "roundDate": "2026-06-30",
        "scenarioPriceHkd": 2.44,
        "costCurrency": "SGD",
        "hkdPerCostUnit": 6.06,
        "fxLabel": "SGD 1 = HKD 6.06",
        "basis": "成功上市前自动转股 · 中位价 HKD 2.44 · 绿鞋前 · 不计票息及税费",
        "postShares": 438578285,
        "totalPrincipal": 15000000,
        "totalConversionShares": 80620476,
        "interestAnnualPercent": 3,
        "sourcePages": [
          91,
          160,
          161,
          162,
          164,
          165,
          166,
          295
        ],
        "investors": [
          {
            "id": "samudera-shipping",
            "displayName": "Samudera Shipping（SGX S56）",
            "displayRole": "上市航运企业",
            "profile": "新加坡上市航运企业，经营集装箱及散货油轮运输",
            "legalName": "Samudera Shipping Line Ltd",
            "cost": 7300000.0,
            "shares": 39235298,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-30",
            "sourcePages": [
              160,
              161,
              162,
              164
            ]
          },
          {
            "id": "aai",
            "displayName": "Barbara KWOK Sze Hang",
            "displayRole": "全资持有人",
            "profile": "AAI 全资持有人；载体经营电脑设施管理及商品批发",
            "legalName": "AAI Pte. Ltd.",
            "cost": 2000000.0,
            "shares": 10749397,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-09",
            "sourcePages": [
              160,
              161,
              162,
              164
            ]
          },
          {
            "id": "stranda-venture",
            "displayName": "Ng Siew Yong／Shaline Gnanalingam",
            "displayRole": "共同全资持有人",
            "profile": "共同全资持有 Stranda Venture，属附生存者权利的共同持有安排",
            "legalName": "Stranda Venture Incorporated",
            "cost": 2000000.0,
            "shares": 10749397,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-09",
            "sourcePages": [
              160,
              161,
              162,
              164
            ]
          },
          {
            "id": "hpc-investment",
            "displayName": "HPC Holdings（01742）",
            "displayRole": "全资母公司",
            "profile": "香港上市公司；透过全资投资子公司 HPC Investment 持有可转债",
            "legalName": "HPC Investment Limited",
            "cost": 1500000.0,
            "shares": 8062048,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-09",
            "sourcePages": [
              160,
              161,
              162,
              164
            ]
          },
          {
            "id": "hb-equity",
            "displayName": "Ho Bee Capital",
            "displayRole": "持有 87%",
            "profile": "持有 HB Equity Partners 87%；该公司为其投资机构",
            "legalName": "HB Equity Partners Pte. Ltd.",
            "cost": 1000000.0,
            "shares": 5374698,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-09",
            "sourcePages": [
              160,
              161,
              162,
              165
            ]
          },
          {
            "id": "trans-coastal",
            "displayName": "LIM Sin Sang",
            "displayRole": "全资持有人",
            "profile": "Trans-Coastal Lines 全资持有人；载体从事航运及货运代理",
            "legalName": "Trans-Coastal Lines (S) Pte Ltd",
            "cost": 800000.0,
            "shares": 4299759,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-09",
            "sourcePages": [
              160,
              161,
              162,
              165
            ]
          },
          {
            "id": "tan-wee-hong",
            "displayName": "TAN Wee Hong",
            "displayRole": "集团高级管理层",
            "profile": "永康东南亚区域总经理，属于集团高级管理层",
            "legalName": "TAN Wee Hong",
            "cost": 400000.0,
            "shares": 2149879,
            "currentEquityShares": null,
            "fullyPaidDate": "2025-12-09",
            "sourcePages": [
              160,
              161,
              162,
              165
            ]
          }
        ],
        "roundId": "offering:02523:2026-06-30"
      },
      "reallocationPricing": "香港增至 15% 时：最终价格 HKD 2.20"
    }
  }
];

const offeringNoticeMemo = new WeakMap();
function currentOfferingNotice(record) {
  if (!record || typeof record !== "object") return null;
  if (offeringNoticeMemo.has(record)) return offeringNoticeMemo.get(record);
  const computed = computeCurrentOfferingNotice(record);
  offeringNoticeMemo.set(record, computed);
  return computed;
}

function computeCurrentOfferingNotice(record) {
  if (record.issuerListingDecision) return null;
  if (record.hkexListingDate || record.practicalStage === "listed" ||
      /^(listed|withdrawn|rejected|returned)$/i.test(record.hkexPublicStatus || "") ||
      /^(listed|withdrawn|rejected|returned)$/.test(record.hkexApplicationStatusGroup || "")) return null;
  const notice = offeringNoticeEvidence.find(item => item.issuerId === record.id && item.issuerName === record.issuerName);
  if (!notice || record.currentA1Date !== notice.applicationDate || notice.applicationDate > notice.date) return null;
  const applications = record.hkexPublishedApplications || [];
  const documents = applications.flatMap(item => item.documents || []);
  if (!applications.some(item => item.applicationId === notice.applicationId &&
      (item.documents || []).some(doc => /Application Proof/i.test(doc.label || "") && doc.date === notice.applicationDate))) return null;
  if (record.hkexProspectusDate > notice.date || documents.some(doc =>
      (/Application Proof/i.test(doc.label || "") && doc.date > notice.applicationDate) ||
      (/PHIP|Prospectus|Allotment|招股|配发|配發|重启|重啟|Relaunch|Resumption/i.test(doc.label || "") && doc.date > notice.date))) return null;
  const links = record.sourceLinks || [];
  const expectedLabel = notice.kind === "offeringNotProceeding"
    ? "本次发售及上市未进行 / This offering and listing did not proceed"
    : "延迟发售及上市 / Offering and listing postponed";
  if (!links.some(link => link.url === `${notice.url}#page=${notice.pages[0]}` &&
      (link.originalLabel || link.label) === `${notice.date} ${expectedLabel}`)) return null;
  // A later dated offering/allotment announcement supersedes this notice even
  // before the listing feed has caught up. Undated or unrelated links do not.
  if (links.some(link => {
    const url = String(link.url || "").split("#")[0];
    const match = url.match(/^https:\/\/www1?\.hkexnews\.hk\/listedco\/listconews\/sehk\/(\d{4})\/(\d{2})(\d{2})\/\d+\.pdf$/);
    return match && `${match[1]}-${match[2]}-${match[3]}` > notice.date &&
      /Prospectus|Allotment|招股|配发|配發|重启|重啟|Relaunch|Resumption|withdraw|撤回/i.test(link.originalLabel || link.label || "");
  })) return null;
  return notice;
}

function offeringNoticeLabels(notice) {
  return notice.kind === "offeringNotProceeding"
    ? ["本轮发售不进行", "This offering not proceeding", "本轮发售不进行"]
    : ["发售及上市延期", "Offering and listing postponed", "发售搁置"];
}

function offeringSearchText(record) {
  const notice = currentOfferingNotice(record);
  if (!notice) return "";
  const facts = notice.research || {};
  const institutions = [...(facts.sponsors || []), ...(facts.cmis || []), ...(facts.cornerstones || [])];
  return ["发售搁置 暂停 paused", ...offeringNoticeLabels(notice), notice.date, notice.stockCode,
    ...institutions.flatMap(item => [item.name, item.shortName, item.type, item.manager, item.capacity, item.formerName, ...(item.roles || [])]),
    ...(facts.cornerstoneGroups || []).flatMap(group => [group.name, group.displayName, group.displayRole, group.ownership, group.profile, ...group.tags.map(tag => tag.label), group.ranking?.metric, group.ranking?.asOf]),
    facts.displayName, facts.preIpo?.role, ...(facts.preIpo?.investors || []).flatMap(item => [item.displayName,item.legalName,item.legalNameZh,item.profile,item.displayRole])].filter(Boolean).join(" ");
}

function renderOfferingBadge(record) {
  const notice = currentOfferingNotice(record);
  if (!notice) return "";
  const labels = offeringNoticeLabels(notice);
  return `<button type="button" class="offering-badge" data-offering-id="${escapeHtml(record.id)}" title="${escapeHtml(labels[1])} · ${notice.date}">${labels[2]} ↗</button>`;
}


function offeringNumber(value, decimals = 0) {
  return Number(value).toLocaleString("en-US", {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
}

function offeringPrice(facts) {
  const high = offeringNumber(facts.priceHigh, 2);
  return facts.priceLow === null ? `最高 HKD ${high}` : `HKD ${offeringNumber(facts.priceLow, 2)}–${high}`;
}

function offeringGross(facts) {
  const high = offeringNumber(facts.offerShares * facts.priceHigh / 1000000, 1);
  return facts.priceLow === null ? `最高 HKD ${high} 百万` : `HKD ${offeringNumber(facts.offerShares * facts.priceLow / 1000000, 1)}–${high} 百万`;
}

function offeringCornerstoneRatio(facts) {
  const scenarios = facts.cornerstoneScenarios || [];
  if (!scenarios.length) return "";
  const rates = scenarios.map(item => item.shares / facts.offerShares * 100).sort((a,b) => a-b);
  return rates.length > 1
    ? `${offeringNumber(rates[0], 2)}%–${offeringNumber(rates.at(-1), 2)}%（指示价区间）`
    : `${offeringNumber(rates[0], 2)}%（按 HKD ${offeringNumber(scenarios[0].price, 2)}、股数计算）`;
}

let sponsorLookupMemo = null;
function sponsorLookupMaps() {
  const roster = eligibleFeeRoster();
  if (sponsorLookupMemo && sponsorLookupMemo.roster === roster) return sponsorLookupMemo.maps;
  const byName = new Map();
  const byId = new Map();
  for (const row of roster) {
    for (const inst of row.institutions || []) {
      if (!inst.sponsorId) continue;
      if (!byId.has(inst.sponsorId)) byId.set(inst.sponsorId, inst.displayName || sponsorShortName(inst.legalName));
      for (const candidate of [inst.legalName, inst.displayName, sponsorShortName(inst.legalName)]) {
        const key = String(candidate || "").trim().toLowerCase();
        if (key && !byName.has(key)) byName.set(key, inst.sponsorId);
      }
    }
  }
  const maps = { byName, byId };
  sponsorLookupMemo = { roster, maps };
  return maps;
}

function sponsorIdForName(name) {
  const raw = String(name || "").trim();
  if (!raw) return "";
  const { byName } = sponsorLookupMaps();
  return byName.get(raw.toLowerCase()) || byName.get(sponsorShortName(raw).toLowerCase()) || "";
}

function sponsorDisplayById(sponsorId) {
  if (!sponsorId) return "";
  return sponsorLookupMaps().byId.get(sponsorId) || sponsorId;
}

function renderSponsorJumpChip(label, sponsorId, fullTitle = "") {
  const title = fullTitle || label;
  if (sponsorId) {
    return `<button type="button" class="sponsor-jump-link" data-global-firm="${escapeHtml(sponsorId)}" title="${escapeHtml(title)} · 查看保荐人龙虎榜">${escapeHtml(label)}</button>`;
  }
  return `<span title="${escapeHtml(title)}">${escapeHtml(label)}</span>`;
}

let txRecordIndexCache = null;

function ensureTxRecordIndex() {
  const cases = state.transactionData?.cases || [];
  const key = `${cases.length}|${cases[0]?.id || ""}|${cases.at(-1)?.id || ""}`;
  if (
    txRecordIndexCache &&
    txRecordIndexCache.txData === state.transactionData &&
    txRecordIndexCache.trackerData === state.data &&
    txRecordIndexCache.rosterData === state.feeRosterData &&
    txRecordIndexCache.key === key
  ) {
    return txRecordIndexCache;
  }
  const byRecordId = new Map();
  const byCaseId = new Map();
  for (const c of cases) {
    byCaseId.set(c.id, c);
    const { records } = resolveTransactionIssuerLinks(c);
    for (const r of records) {
      if (!r?.id) continue;
      if (!byRecordId.has(r.id)) byRecordId.set(r.id, []);
      const arr = byRecordId.get(r.id);
      if (!arr.includes(c)) arr.push(c);
    }
  }
  txRecordIndexCache = {
    txData: state.transactionData,
    trackerData: state.data,
    rosterData: state.feeRosterData,
    key,
    byRecordId,
    byCaseId,
  };
  return txRecordIndexCache;
}

function txsForRecord(record) {
  if (!record?.id) return [];
  const idx = ensureTxRecordIndex();
  const base = idx.byRecordId.get(record.id) || [];
  const explicitIds = [
    ...(Array.isArray(record.transactionCaseIds) ? record.transactionCaseIds : []),
    ...(Array.isArray(record.transactionIds) ? record.transactionIds : []),
    ...(Array.isArray(record.relatedTransactionIds) ? record.relatedTransactionIds : []),
    ...(Array.isArray(record.relatedTransactions) ? record.relatedTransactions.map(x => typeof x === "string" ? x : x?.caseId || x?.id) : [])
  ].filter(Boolean);
  if (!explicitIds.length) return base;
  const out = [...base];
  for (const id of explicitIds) {
    const c = idx.byCaseId.get(id);
    if (c && !out.includes(c)) out.push(c);
  }
  return out;
}
function txForRecord(record) {
  return txsForRecord(record)[0] || null;
}

function renderOfferingOrganizations(items, withRoles = false) {
  return `<ul class="offering-organizations">${items.map(item => {
    const spId = withRoles ? "" : sponsorIdForName(item.name) || sponsorIdForName(item.shortName);
    const nameHtml = spId
      ? `<button type="button" class="offering-org-name sponsor-jump-link" data-global-firm="${escapeHtml(spId)}" title="${escapeHtml(item.name)} · 查看保荐人龙虎榜">${escapeHtml(item.shortName)} ↗</button>`
      : `<span class="offering-org-name">${escapeHtml(item.shortName)}</span>`;
    return `<li>${nameHtml}<span class="offering-legal-name">${escapeHtml(item.name)}</span>${withRoles ? `<span class="offering-org-role">${escapeHtml(item.roles.join(" / "))}</span>` : ""}</li>`;
  }).join("")}</ul>`;
}

function offeringCornerstoneGroups(facts) {
  const byId = new Map((facts.cornerstones || []).map(item => [item.id, item]));
  const seen = new Set();
  return (facts.cornerstoneGroups || []).map(group => {
    const members = group.memberIds.map(id => byId.get(id)).filter(item => {
      if (!item) return false;
      const key = item.name.trim().toLowerCase().replace(/\s+/g, " ");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return {...group, members, amount: members.reduce((sum, item) => sum + item.commitmentAmount, 0)};
  }).filter(group => group.members.length);
}

function renderOfferingCornerstones(facts) {
  const groups = offeringCornerstoneGroups(facts);
  const heading = '<h3>基石投资者 <span>Cornerstone investors</span></h3>';
  if (!groups.length) return `${heading}<p class="offering-undisclosed">招股书未披露基石名单</p>`;
  const total = facts.cornerstoneCommitmentTotal;
  const amount = (currency, value) => `${escapeHtml(currency)} ${offeringNumber(value)}`;
  const signatories = groups.reduce((sum, group) => sum + group.members.length, 0);
  const totalAmount = groups.reduce((sum, group) => sum + group.amount, 0);
  return `${heading}<div class="offering-cornerstone-summary"><span>${groups.length} 组</span><span>${signatories} 名法律签约方</span><strong>${escapeHtml(total.label)} ${amount(total.currency, totalAmount)}</strong>${total.basis ? `<span>${escapeHtml(total.basis)}</span>` : ""}${total.equivalentHkd ? `<span>约 HKD ${offeringNumber(total.equivalentHkd)}</span>` : ""}</div>
    ${facts.cornerstoneFunding ? `<p class="offering-cornerstone-detail">${escapeHtml(facts.cornerstoneFunding.label)}：${escapeHtml(facts.cornerstoneFunding.description)}</p>` : ""}
    <ul class="offering-cornerstone-groups">${groups.map(group => {
      const one = group.members.length === 1 ? group.members[0] : null;
      const rank = group.ranking;
      const profileId = `cs:${group.id}`;
      return `<li data-cornerstone-group="${escapeHtml(group.id)}"><div class="offering-cornerstone-name"><button type="button" class="cs-inline-jump" data-open-cornerstone="${escapeHtml(profileId)}" title="查看 ${escapeHtml(group.displayName || group.name)} 基石投资人画像"><strong>${escapeHtml(group.displayName || group.name)}${group.displayRole ? ` · ${escapeHtml(group.displayRole)}` : ""}</strong><small>画像 →</small></button><span>${amount(group.members[0].commitmentCurrency, group.amount)}${one?.feesIncluded ? ' <span class="offering-fee-basis">含费用</span>' : ""}</span></div>
        ${group.profile ? `<p class="offering-cornerstone-profile">${escapeHtml(group.profile)}</p>` : ""}
        ${one ? `<p class="offering-cornerstone-legal" data-cornerstone-signatory="${escapeHtml(one.id)}">拟认购签约方：${escapeHtml(one.name)}</p>` : ""}
        <ul class="offering-cornerstone-tags">${group.tags.filter(tag => !group.profile || tag.dimension !== "特征").map(tag => `<li><span>${escapeHtml(tag.dimension)}</span>${escapeHtml(tag.label)}</li>`).join("")}</ul>
        ${group.ownership ? `<p class="offering-cornerstone-detail">持有：${escapeHtml(group.ownership)}</p>` : ""}
        ${one?.manager ? `<p class="offering-cornerstone-detail">管理人：${escapeHtml(one.manager)}</p>` : ""}
        ${rank ? `<p class="offering-cornerstone-rank">${escapeHtml(rank.metric)} ${escapeHtml(rank.currency)} ${offeringNumber(rank.amountHundredMillion, 2)} 亿元 · 行业第 ${rank.rank}<span>${escapeHtml(rank.asOf)} · ${escapeHtml(rank.dataProvider)}</span></p>` : ""}
        ${group.members.length > 1 ? `<details class="offering-disclosure"><summary>法律签约方与原额 · ${group.members.length} 名</summary><ul class="offering-cornerstone-members">${group.members.map(item => `<li data-cornerstone-signatory="${escapeHtml(item.id)}"><div><strong>${escapeHtml(item.name)}</strong><span>${amount(item.commitmentCurrency, item.commitmentAmount)}</span></div><p>${escapeHtml(item.type)} · ${escapeHtml(item.capacity)}</p></li>`).join("")}</ul></details>` : ""}
      </li>`;
    }).join("")}</ul>`;
}


function renderOfferingRange(low, high, minimum, maximum, label, axisLabels = []) {
  const span = Math.max(0.000001, maximum - minimum);
  const pct = value => (2 + Math.max(0, Math.min(1, (value - minimum) / span)) * 96).toFixed(2) + "%";
  const pointOnly = low === null;
  const marks = pointOnly
    ? `<circle class="offering-range-point" cx="${pct(high)}" cy="12" r="5"/>`
    : `<line class="offering-range-span" x1="${pct(low)}" x2="${pct(high)}" y1="12" y2="12"/><circle class="offering-range-point" cx="${pct(low)}" cy="12" r="4.5"/><circle class="offering-range-point" cx="${pct(high)}" cy="12" r="4.5"/>`;
  return `<div class="offering-range" data-range-kind="${pointOnly ? "ceiling" : "range"}" data-axis-min="${minimum}" data-axis-max="${maximum}" data-range-low="${pointOnly ? "" : low}" data-range-high="${high}"><svg role="img" aria-label="${escapeHtml(label)}"><line class="offering-range-axis" x1="2%" x2="98%" y1="12" y2="12"/>${axisLabels.length ? ["2%","50%","98%"].map(tick => `<line class="offering-range-tick" x1="${tick}" x2="${tick}" y1="7" y2="17"/>`).join("") : ""}${marks}</svg>${axisLabels.length ? `<div class="offering-axis-labels" aria-hidden="true">${axisLabels.map(text => `<span>${escapeHtml(text)}</span>`).join("")}</div>` : ""}</div>`;
}

function renderOfferingPriceRange(facts) {
  if (facts.priceLow === null) return `<div class="offering-price-point" role="img" aria-label="${escapeHtml(offeringPrice(facts))}"><i></i><strong>${offeringPrice(facts)}</strong></div>`;
  return `<div class="offering-price-chart"><strong>${offeringPrice(facts)}</strong>${renderOfferingRange(facts.priceLow,facts.priceHigh,facts.priceLow,facts.priceHigh,offeringPrice(facts))}</div>`;
}

function renderOfferingAllocation(facts) {
  const hk = facts.hongKongShares / facts.offerShares * 100;
  const international = facts.internationalShares / facts.offerShares * 100;
  return `<div class="offering-allocation"><h3>初始分配</h3><div class="offering-allocation-bar" role="img" aria-label="香港 ${offeringNumber(hk,2)}%，国际 ${offeringNumber(international,2)}%"><span class="offering-allocation-hk" style="width:${hk}%"></span><span class="offering-allocation-international" style="width:${international}%"></span></div><div class="offering-allocation-labels"><span><i class="offering-key-hk"></i>香港 ${offeringNumber(hk,2)}%<small>${offeringNumber(facts.hongKongShares)} 股</small></span><span><i class="offering-key-international"></i>国际 ${offeringNumber(international,2)}%<small>${offeringNumber(facts.internationalShares)} 股</small></span></div></div>`;
}

function offeringPreIpoScenario(profile, investor) {
  const costHkd = investor.cost * profile.hkdPerCostUnit;
  const valueHkd = investor.shares * profile.scenarioPriceHkd;
  return {costHkd, valueHkd, gainHkd: valueHkd - costHkd,
    returnPercent: (valueHkd / costHkd - 1) * 100,
    postPercent: investor.shares / profile.postShares * 100,
    prePercent: investor.preShares ? investor.shares / investor.preShares * 100 : null,
    adjustedCostPerShare: investor.cost / investor.shares};
}

function renderOfferingPreIpo(facts, defaultOpen = false) {
  const p = facts.preIpo;
  if (!p) return "";
  const n = offeringNumber, convertible = p.kind === "convertible";
  const row = (label,value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const money = value => `HKD ${n(value,2)}`;
  const cnHkd = value => Math.abs(value) >= 1e8 ? `HKD ${n(value / 1e8, 3).replace(/0+$/, "").replace(/\.$/, "")}亿` : `HKD ${n(value / 1e4, 0)}万`;
  const total = convertible ? offeringPreIpoScenario(p,{cost:p.totalPrincipal,shares:p.totalConversionShares}) : null;
  const scenarios = (p.investors || []).map(inv => offeringPreIpoScenario(p, inv));
  const sumCost = total ? total.costHkd : scenarios.reduce((s, x) => s + x.costHkd, 0);
  const sumVal = total ? total.valueHkd : scenarios.reduce((s, x) => s + x.valueHkd, 0);
  const sumGain = sumVal - sumCost;
  const sumPost = total ? total.postPercent : scenarios.reduce((s, x) => s + x.postPercent, 0);
  const mult = sumCost > 0 ? sumVal / sumCost : 0;
  const costPct = sumVal > 0 ? Math.min(92, Math.max(8, sumCost / sumVal * 100)) : 50;
  const gainPct = Math.max(0, 100 - costPct);
  const visualBar = sumCost > 0 && sumVal > 0 ? `<div class="preipo-visual-card"><div class="preipo-visual-head"><span>投入成本 <strong>${cnHkd(sumCost)}</strong> → 情景市值 <strong>${cnHkd(sumVal)}</strong></span><strong class="preipo-gain-badge col-num">账面 ${n(mult, 2)}x · 浮盈 +${cnHkd(sumGain)} (+${n((mult - 1) * 100, 1)}%)</strong></div><div class="preipo-bar-track" role="img" aria-label="投入成本占比 ${n(costPct,1)}%，情景毛浮盈占比 ${n(gainPct,1)}%"><span class="preipo-bar-cost" style="width:${costPct.toFixed(1)}%"></span><span class="preipo-bar-gain" style="width:${gainPct.toFixed(1)}%"></span></div><div class="preipo-bar-legend"><span><i class="is-cost"></i>投入成本 ${n(costPct, 1)}%</span><span><i class="is-gain"></i>情景浮盈 ${n(gainPct, 1)}%</span><span>绿鞋前合计持股 ${n(sumPost, 2)}%</span></div></div>` : "";
  return `<details class="offering-section offering-preipo" id="paused-preipo" data-offer-round="${escapeHtml(p.roundId)}"${defaultOpen ? " open" : ""}><summary><strong>上市前投资者</strong><span>${escapeHtml(p.label)} · 账面 ${n(mult, 2)}x</span></summary><div class="offering-section-body"><p class="offering-scenario-basis">${escapeHtml(p.basis)}<br>${escapeHtml(p.fxLabel)}</p>
    ${visualBar}
    ${convertible ? `<dl class="offering-preipo-total">${row("已付可转债本金",`SGD ${n(p.totalPrincipal)} · 2025-12`)}${row("拟转换股份",`${n(p.totalConversionShares)} 股 · ${n(total.postPercent,2)}%`)}${row("票面年利率",`${n(p.interestAnnualPercent)}%`)}${row("情景毛账面盈亏",`${money(total.gainHkd)} · +${n(total.returnPercent,2)}%`)}</dl>` : ""}
    <div class="offering-preipo-investors">${p.investors.map(investor => {
      const s = offeringPreIpoScenario(p,investor);
      const invMult = s.costHkd > 0 ? s.valueHkd / s.costHkd : 0;
      const invCostW = s.valueHkd > 0 ? Math.min(92, Math.max(8, s.costHkd / s.valueHkd * 100)) : 50;
      return `<details class="offering-investor" data-preipo-investor="${escapeHtml(investor.id)}"><summary><span><strong>${escapeHtml(investor.displayName)}</strong><span class="offering-investor-role">${escapeHtml(investor.displayRole)}</span></span><span>${escapeHtml(p.costCurrency)} ${n(investor.cost,convertible ? 0 : 2)}<span class="offering-investor-role">${convertible ? "本金" : "投资成本"} · 持股 ${n(s.postPercent,2)}% · ${n(invMult,2)}x</span></span></summary><div class="offering-investor-body"><p class="offering-cornerstone-profile">${escapeHtml(investor.profile)}</p><p class="offering-cornerstone-legal">${escapeHtml(investor.legalNameZh || investor.legalName)}${investor.legalNameZh ? `<br>${escapeHtml(investor.legalName)}` : ""}</p><div class="preipo-bar-track is-mini" aria-hidden="true"><span class="preipo-bar-cost" style="width:${invCostW.toFixed(1)}%"></span><span class="preipo-bar-gain" style="width:${Math.max(0, 100 - invCostW).toFixed(1)}%"></span></div><dl class="offering-preipo-grid">
        ${row("投资角色",escapeHtml(p.role))}${row("款项付清",investor.fullyPaidDate)}
        ${convertible ? row("发售前工具","可转债") : row("发售前持股",`${n(investor.shares)} 股 · ${n(s.prePercent,2)}%`)}
        ${row(convertible ? "成功上市拟转换" : "拟上市后持股",`${n(investor.shares)} 股 · ${n(s.postPercent,2)}%`)}
        ${row(convertible ? "每股转换本金" : "资本化后每股成本",`${escapeHtml(p.costCurrency)} ${n(s.adjustedCostPerShare,6)}`)}
        ${row("情景港元成本",money(s.costHkd))}${row("情景持股市值",money(s.valueHkd))}${row("情景毛账面盈亏",`${money(s.gainHkd)} · +${n(s.returnPercent,2)}%`)}
      </dl></div></details>`;
    }).join("")}</div></div></details>`;
}

function renderOfferingResearch(facts, notice, options = {}) {
  const n = offeringNumber;
  const openAttr = options.openPrimary ? " open" : "";
  const row = (label,value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const groups = offeringCornerstoneGroups(facts);
  const ocs = facts.cmis.filter(item => item.overallCoordinator);
  const rates = (facts.cornerstoneScenarios || []).map(item => item.shares / facts.offerShares * 100).sort((a,b) => a-b);
  return `<div class="offering-detail-sections">
    <details class="offering-section" id="paused-structure"${openAttr}><summary><strong>发售结构与承销团</strong><span>${n(facts.offerShares)} 股 · ${facts.saleShares ? "含旧股" : "全部新股"} · ${ocs.length} OC / ${facts.cmis.length} CMI</span></summary><div class="offering-section-body">
      <div class="offering-research-columns"><section><h3>招股价格</h3>${renderOfferingPriceRange(facts)}<dl class="offering-facts">
        ${facts.priceAdjustmentLow ? row("最低可调招股价",`HKD ${n(facts.priceAdjustmentLow,2)}`) : ""}
        ${row("计划发售总额",offeringGross(facts))}
        ${row("计划上市市值（绿鞋前）",`HKD ${n(facts.plannedMarketCap.amountHkd / 1000000,1)} 百万 · ${escapeHtml(facts.plannedMarketCap.priceBasis)}`)}
        ${row("发售后总股本",`${n(facts.postShares)} 股`)}
        ${facts.saleShares ? row("新股 / 旧股",`${n(facts.newShares)} / ${n(facts.saleShares)} 股`) : ""}
      </dl><details class="offering-disclosure"><summary>股本构成</summary><dl class="offering-facts">${facts.capitalComponents.map(([label,shares])=>row(escapeHtml(label),`${n(shares)} 股`)).join("")}</dl></details></section>
      <section>${renderOfferingAllocation(facts)}<dl class="offering-facts">${row("分配机制",escapeHtml(facts.mechanism))}${facts.reallocationPricing ? row("重分配价格条件",escapeHtml(facts.reallocationPricing)) : ""}</dl></section></div>
      <div class="offering-research-columns offering-parties"><section><h3>保荐人 <span>Sponsors</span></h3>${renderOfferingOrganizations(facts.sponsors)}</section><section><h3>整体协调人 <span>OC · ${ocs.length} 家</span></h3>${renderOfferingOrganizations(ocs)}<details class="offering-disclosure"><summary>CMI 名单与角色（${facts.cmis.length} 家，含 OC）</summary>${renderOfferingOrganizations(facts.cmis,true)}</details></section></div>
    </div></details>
    <details class="offering-section" id="paused-cornerstones"${openAttr}><summary><strong>认购与基石</strong><span>${facts.publicSubscription ? escapeHtml(facts.publicSubscription) : groups.length ? `${groups.length} 组基石` : "基石披露"}</span></summary><div class="offering-section-body">
      ${facts.publicSubscription ? `<p class="offering-subscription">${escapeHtml(facts.publicSubscription)}</p>` : ""}
      ${rates.length ? `<div class="offering-cornerstone-ratio"><h3>基石占发售股份</h3><strong>${offeringCornerstoneRatio(facts)}</strong>${renderOfferingRange(rates.length > 1 ? rates[0] : null,rates.at(-1),0,100,`基石占发售股份 ${offeringCornerstoneRatio(facts)}`,["0%","50%","100%"] )}</div>` : ""}
      <div class="offering-cornerstones">${renderOfferingCornerstones(facts)}</div>
    </div></details>
    ${renderOfferingPreIpo(facts, Boolean(options.openPrimary))}
    ${renderOfferingFee(eligibleOfferingFees().find(fee => fee.roundId === facts.roundId), Boolean(options.openPrimary))}
  </div>`;
}

let recordsByIdMemo = { data: null, map: new Map() };
function getRecordsByIdMap() {
  const recs = state.data?.records || [];
  if (recordsByIdMemo.data === recs) return recordsByIdMemo.map;
  const map = new Map();
  for (const r of recs) map.set(r.id, r);
  recordsByIdMemo = { data: recs, map };
  return map;
}

let eligibleFeesMemo = { feeData: null, data: null, rows: [] };
function eligibleOfferingFees() {
  if (state.feeData?.schemaVersion !== 1) return [];
  if (eligibleFeesMemo.feeData === state.feeData && eligibleFeesMemo.data === state.data) return eligibleFeesMemo.rows;
  const recMap = getRecordsByIdMap();
  const rows = (state.feeData.offers || []).filter(fee => {
    const record = recMap.get(fee.issuerId);
    if (!record || fee.roundId !== `offering:${fee.stockCode}:${fee.prospectusDate}`) return false;
    if (fee.kind === "paused_terms") {
      const notice = currentOfferingNotice(record);
      return notice?.stockCode === fee.stockCode && notice.research?.roundId === fee.roundId;
    }
    return fee.kind === "priced_estimate" && record.hkexListingStockCode === fee.stockCode &&
      record.hkexListingDate === fee.listingDate && record.hkexProspectusDate === fee.prospectusDate;
  });
  eligibleFeesMemo = { feeData: state.feeData, data: state.data, rows };
  return rows;
}

function offeringFeeForRecord(record) {
  return eligibleOfferingFees().find(fee => fee.issuerId === record.id) || null;
}

function feePercent(bps) { return `${offeringNumber(bps / 100,2)}%`; }
function feeSources(sources) {
  return (sources || []).map(s => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">PDF p.${s.page}</a>`).join(" · ");
}
function feeRateBar(fee) {
  return `<div class="fee-rate-track" role="img" aria-label="约定佣金 ${feePercent(fee.fixedBps)}，额外酌情上限 ${feePercent(fee.discretionaryCapBps)}，合计最高 ${feePercent(fee.upperBps)}" data-fixed-bps="${fee.fixedBps}" data-cap-bps="${fee.upperBps}"><span class="fee-rate-fixed" style="width:${fee.fixedBps / 450 * 100}%"></span><span class="fee-rate-discretionary" style="width:${fee.discretionaryCapBps / 450 * 100}%"></span></div>`;
}
function renderFeeContract(terms) {
  if (!terms) return "";
  const sponsor = terms.sponsorFee;
  return `<div class="fee-contract"><span>约定佣金 <strong>${feePercent(terms.fixedBps)}</strong></span><span>额外酌情上限 <strong>${feePercent(terms.discretionaryCapBps)}</strong></span>${sponsor ? `<span>约定保荐费 <strong>${escapeHtml(sponsor.unit)} ${offeringNumber(Number(sponsor.value))}</strong></span>` : ""}<span class="fee-source">${feeSources(terms.sources)}${sponsor ? ` · ${feeSources(sponsor.sources)}` : ""}</span></div>`;
}
function renderOfferingFee(fee, defaultOpen = false) {
  if (!fee) return "";
  const terms = fee.kind === "paused_terms", sponsor = fee.sponsorFee;
  const row = (label,value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  return `<details class="offering-section fee-disclosure" id="paused-fees" data-fee-round="${escapeHtml(fee.roundId)}"${defaultOpen ? " open" : ""}><summary><strong>发行费用条款</strong><span>${terms ? `约定佣金 ${feePercent(fee.fixedBps)}${fee.discretionaryCapBps ? ` · 合计最高 ${feePercent(fee.upperBps)}` : ""}` : `估计开支 HKD ${offeringNumber(Number(fee.estimatedExpensesHkd) / 1000000,2)} 百万`}</span></summary><div class="offering-section-body">
    <p class="fee-basis">${terms ? "本轮招股条款 · 以发售总额计" : "最终定价 · 绿鞋前 · HKD 百万"}</p>
    ${terms ? `${feeRateBar(fee)}<dl class="fee-detail-grid">${row("约定承销佣金",feePercent(fee.fixedBps))}${row("额外酌情奖励费",fee.discretionaryCapBps ? `最高 ${feePercent(fee.discretionaryCapBps)}` : "不拟支付")}${row("合计上限",feePercent(fee.upperBps))}${sponsor ? row("约定保荐费",`${sponsor.approximate ? "约 " : ""}${escapeHtml(sponsor.unit)} ${offeringNumber(Number(sponsor.value))}${sponsor.scope === "per_sponsor" ? " / 每名保荐人" : ""}<span class="fee-source">${feeSources(sponsor.sources)}</span>`) : ""}</dl>` : `<dl class="fee-detail-grid">${row("发售总额",offeringNumber(Number(fee.grossHkd)/1000000,2))}${row("估计上市开支",offeringNumber(Number(fee.estimatedExpensesHkd)/1000000,2))}${row("估计所得净额",offeringNumber(Number(fee.netHkd)/1000000,2))}${row("估计开支 / 发售总额",feePercent(fee.estimatedExpenseBps))}</dl>`}
    <div class="fee-source">${feeSources(fee.sources)}</div>${renderFeeContract(fee.contractTerms)}
  </div></details>`;
}
function renderIssuerFees(record) {
  const fee = offeringFeeForRecord(record);
  const terms = renderListingFeeTerms(record);
  return fee ? renderOfferingFee(fee) : terms;
}

// Live HKEX Global Offerings (招股中 / 待挂牌) & Post-Pause Relaunch Comparative Analytics
const RELAUNCH_COMPARISONS = {
  "03275": {
    code: "03275",
    name: "常州微亿智造",
    issuerId: "changzhou microintelligence co., ltd",
    priorRoundId: "offering:03275:2026-10-20",
    liveRoundId: "offering:03275:2026-11-23",
    gapDays: 29,
    postShares: 372757356,
    offerShares: 37275800,
    ruleFloorMcapYi: 40.00,
    ruleFloorPrice: 10.73,
    round1: {
      label: "首轮招股（已延期退股款）",
      prospectusDate: "2026-10-20",
      endNote: "10-25 宣布延期并全额退款",
      priceLow: 16.63,
      priceMid: 19.05,
      priceHigh: 21.46,
      mcapLowYi: 61.99,
      mcapMidYi: 71.01,
      mcapHighYi: 79.99,
      grossLowM: 619.9,
      grossHighM: 799.9,
      netMidM: 641.5,
      expensesM: 68.6,
      entryFee: 2167.64,
      cornerstoneSummary: "易北莱茵投资 US$200万（HK$1,570万）",
      cornerstoneRatio: "占发售 1.96%–2.53%",
      syndicateCount: 12,
      prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000030_c.pdf",
      postponeUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1025/2026102500002_c.pdf"
    },
    round2: {
      label: "重启招股（正在公开建档）",
      prospectusDate: "2026-11-23",
      windowNote: "11-23 至 12-01 招股 · 12-02 定价 · 12-04 挂牌",
      priceFloor: 10.87,
      priceLow: 12.07,
      priceMid: 13.88,
      priceHigh: 15.69,
      mcapFloorYi: 40.52,
      mcapLowYi: 44.99,
      mcapMidYi: 51.74,
      mcapHighYi: 58.49,
      grossFloorM: 405.2,
      grossLowM: 449.9,
      grossHighM: 584.9,
      netMidM: 452.7,
      netFloorM: 345.0,
      expensesM: 64.7,
      entryFee: 1584.82,
      cornerstoneSummary: "取消基石配售（HK$0 · 整章移除）",
      cornerstoneRatio: "100% 市场化机构建档与公开发售",
      syndicateCount: 16,
      addedSyndicate: ["招银国际", "光银国际", "平安证券(香港)", "软库中华"],
      prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112300008_c.pdf",
      noticeUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112300004_c.pdf"
    },
    marketSeries: [
      { d: "10-20", hsi: 23867.74, hstech: 4045.91, tag: "首轮启动" },
      { d: "10-22", hsi: 22934.68, hstech: 3793.93, tag: "" },
      { d: "10-23", hsi: 23093.37, hstech: 3871.66, tag: "首轮截飞/延期" },
      { d: "10-30", hsi: 23294.42, hstech: 3754.90, tag: "" },
      { d: "11-05", hsi: 24796.98, hstech: 4154.29, tag: "反弹高点" },
      { d: "11-12", hsi: 24008.55, hstech: 3931.93, tag: "" },
      { d: "11-18", hsi: 23294.75, hstech: 3736.33, tag: "" },
      { d: "11-20", hsi: 22410.80, hstech: 3511.14, tag: "重启前收市" },
      { d: "11-23", hsi: 22075.85, hstech: 3420.37, tag: "重启招股日" }
    ]
  }
};

function bookbuildingTiming(row, nowMs = Date.now()) {
  const value = row?.publicOfferClosesAt;
  if (typeof value !== "string" || !/T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return row;
  const deadline = Date.parse(value);
  if (!Number.isFinite(deadline) || nowMs < deadline) return row;
  return {...row, publicOfferClosed:true, statusLabel:"认购已截止",
    subStatusLabel:"待发售价及配发结果" + (row.expectedListingDate ? " · 预计 " + row.expectedListingDate.slice(5) + " 挂牌" : "")};
}
let liveBookMemo = { roster: null, data: null, fees: null, minuteBucket: -1, rows: [], byIssuer: new Map() };
function liveBookbuildingOffers(nowMs) {
  const explicitNow = typeof nowMs === "number";
  const ts = explicitNow ? nowMs : Date.now();
  const bucket = Math.floor(ts / 60000);
  if (!explicitNow && liveBookMemo.roster === state.feeRosterData && liveBookMemo.data === state.data && liveBookMemo.fees === state.feeData && liveBookMemo.minuteBucket === bucket) {
    return liveBookMemo.rows;
  }
  const listedCodes = new Set(eligibleFeeRoster().filter(r => r.route === "listed_offering").map(r => r.code));
  const roster = state.feeRosterData;
  if (roster?.schemaVersion !== 3 || !Array.isArray(roster.bookbuilding)) return [];
  const issuers = getRecordsByIdMap();
  // An accepted final round retires all same-stock bookbuilding rows, never the separately archived paused round.
  const rows = roster.bookbuilding.filter(r => r.route === "bookbuilding" && r.stage === "bookbuilding"
    && r.id === r.roundId && r.id === `offering:${r.code}:${r.prospectusDate}`
    && issuers.has(r.issuerId) && !listedCodes.has(r.code)).map(r => bookbuildingTiming(r, ts));
  if (!explicitNow) {
    const byIssuer = new Map();
    for (const b of rows) if (b.issuerId && !byIssuer.has(b.issuerId)) byIssuer.set(b.issuerId, b);
    liveBookMemo = { roster: state.feeRosterData, data: state.data, fees: state.feeData, minuteBucket: bucket, rows, byIssuer };
  }
  return rows;
}
function liveBookbuildingByIssuerMap() {
  liveBookbuildingOffers();
  return liveBookMemo.byIssuer;
}

function findAnyOfferingRound(roundId) {
  return eligibleFeeRoster().find(r => r.id === roundId) || liveBookbuildingOffers().find(r => r.id === roundId) || null;
}

function renderRelaunchComparisonPanel(codeOrRoundId = "03275", opts = {}) {
  const code = String(codeOrRoundId || "").replace(/^offering:/, "").split(":")[0];
  const d = RELAUNCH_COMPARISONS[code];
  if (!d) return "";
  const r1 = d.round1, r2 = d.round2;
  const lowCutPct = ((r2.priceLow / r1.priceLow - 1) * 100).toFixed(1);
  const highCutPct = ((r2.priceHigh / r1.priceHigh - 1) * 100).toFixed(1);
  const floorCutPct = ((r2.priceFloor / r1.priceLow - 1) * 100).toFixed(1);
  const hsiChgPct = ((d.marketSeries[7].hsi / d.marketSeries[0].hsi - 1) * 100).toFixed(1);
  const techChgPct = ((d.marketSeries[7].hstech / d.marketSeries[0].hstech - 1) * 100).toFixed(1);

  // Chart 1: Offer Price & Post-IPO Market Cap Reset Barbell SVG (HK$9.5 to HK$23.0)
  const W1 = 560, H1 = 188, pL = 22, pR = 22, minP = 9.5, maxP = 23.0;
  const xP = p => pL + ((p - minP) / (maxP - minP)) * (W1 - pL - pR);
  const ruleX = xP(d.ruleFloorPrice).toFixed(1);
  const r1x1 = xP(r1.priceLow).toFixed(1), r1x2 = xP(r1.priceHigh).toFixed(1), r1xm = xP(r1.priceMid).toFixed(1);
  const r2xf = xP(r2.priceFloor).toFixed(1), r2x1 = xP(r2.priceLow).toFixed(1), r2x2 = xP(r2.priceHigh).toFixed(1), r2xm = xP(r2.priceMid).toFixed(1);
  const priceSvg = `<svg class="relaunch-svg relaunch-price-svg" viewBox="0 0 ${W1} ${H1}" role="img" aria-label="${escapeHtml(d.name)} 搁置首轮与重启招股定价及总市值对比标尺">
    <line x1="${pL}" x2="${W1 - pR}" y1="158" y2="158" class="rl-axis" />
    ${[10, 12, 14, 16, 18, 20, 22].map(v => `<line x1="${xP(v).toFixed(1)}" x2="${xP(v).toFixed(1)}" y1="28" y2="158" class="rl-grid" /><text x="${xP(v).toFixed(1)}" y="174" text-anchor="middle" class="rl-tick">HK$${v}</text>`).join("")}
    <line x1="${ruleX}" x2="${ruleX}" y1="16" y2="158" class="rl-rule-line" />
    <text x="${(Number(ruleX) + 4).toFixed(1)}" y="25" class="rl-rule-lbl">主板8.05(3) 40亿市值底线 (HK$10.73)</text>
    <text x="${pL}" y="46" class="rl-row-tag is-muted">首轮 10-20（已搁置）</text>
    <rect x="${r1x1}" y="52" width="${(Number(r1x2) - Number(r1x1)).toFixed(1)}" height="15" rx="4" class="rl-bar-r1" />
    <circle cx="${r1xm}" cy="59.5" r="3.5" class="rl-mid-r1" />
    <text x="${r1x1}" y="46" text-anchor="middle" class="rl-val is-muted">16.63 (62.0亿)</text>
    <text x="${r1x2}" y="46" text-anchor="middle" class="rl-val is-muted">21.46 (80.0亿)</text>
    <path d="M ${r1x1} 69 L ${r2x1} 104" class="rl-delta-connector" />
    <path d="M ${r1x2} 69 L ${r2x2} 104" class="rl-delta-connector" />
    <text x="${((Number(r1x1) + Number(r2x1)) / 2 - 6).toFixed(1)}" y="88" text-anchor="end" class="rl-delta-pill">${lowCutPct}%</text>
    <text x="${((Number(r1x2) + Number(r2x2)) / 2 + 8).toFixed(1)}" y="88" text-anchor="start" class="rl-delta-pill">${highCutPct}%</text>
    <text x="${W1 - pR}" y="116" text-anchor="end" class="rl-row-tag is-live">11-23 重启招股</text>
    <rect x="${r2xf}" y="106" width="${(Number(r2x1) - Number(r2xf)).toFixed(1)}" height="17" rx="3" class="rl-bar-floor" />
    <rect x="${r2x1}" y="106" width="${(Number(r2x2) - Number(r2x1)).toFixed(1)}" height="17" rx="4" class="rl-bar-r2" />
    <circle cx="${r2xm}" cy="114.5" r="3.8" class="rl-mid-r2" />
    <text x="${(Number(r2x2) + 6).toFixed(1)}" y="118" text-anchor="start" class="rl-val is-live">12.07–15.69 (45.0–58.5亿)</text>
    <text x="${r2xf}" y="142" text-anchor="start" class="rl-val is-floor">新增 -10% 下调底价 10.87 (市值 40.5亿 · ${floorCutPct}%)</text>
  </svg>`;

  // Chart 2: 29-Day Market Backdrop Sparkline (Normalized 10-20 = 100, plus valuation reset reference)
  const W2 = 520, H2 = 188, mL = 38, mR = 26, mT = 26, mB = 34;
  const pts = d.marketSeries;
  const xM = i => mL + (i / (pts.length - 1)) * (W2 - mL - mR);
  const yIdx = pct => mT + ((6 - pct) / 44) * (H2 - mT - mB); // +6% to -38%
  const hsiPoly = pts.map((p, i) => `${xM(i).toFixed(1)},${yIdx((p.hsi / pts[0].hsi - 1) * 100).toFixed(1)}`).join(" ");
  const techPoly = pts.map((p, i) => `${xM(i).toFixed(1)},${yIdx((p.hstech / pts[0].hstech - 1) * 100).toFixed(1)}`).join(" ");
  const cutY = yIdx(-27.1).toFixed(1);
  const floorY = yIdx(-34.6).toFixed(1);
  const marketSvg = `<svg class="relaunch-svg relaunch-market-svg" viewBox="0 0 ${W2} ${H2}" role="img" aria-label="10月20日首轮招股至11月23日重启期间恒指与恒科指走势对比定价折让幅度">
    ${[0, -10, -20, -30].map(v => `<line x1="${mL}" x2="${W2 - mR}" y1="${yIdx(v).toFixed(1)}" y2="${yIdx(v).toFixed(1)}" class="${v === 0 ? "rl-zero-line" : "rl-grid"}" /><text x="${mL - 5}" y="${(yIdx(v) + 3.5).toFixed(1)}" text-anchor="end" class="rl-tick">${v === 0 ? "基准0%" : v + "%"}</text>`).join("")}
    <line x1="${xM(2).toFixed(1)}" x2="${xM(2).toFixed(1)}" y1="${mT}" y2="${H2 - mB}" class="rl-event-line" />
    <text x="${(xM(2) + 4).toFixed(1)}" y="${mT + 9}" class="rl-event-lbl">10-25 延期退款</text>
    <polyline points="${hsiPoly}" fill="none" class="rl-line-hsi" />
    <polyline points="${techPoly}" fill="none" class="rl-line-tech" />
    <line x1="${xM(6).toFixed(1)}" x2="${xM(8).toFixed(1)}" y1="${cutY}" y2="${cutY}" class="rl-cut-ref" />
    <circle cx="${xM(8).toFixed(1)}" cy="${cutY}" r="4.5" class="rl-mid-r2" />
    <circle cx="${xM(8).toFixed(1)}" cy="${floorY}" r="3.8" class="rl-dot-floor" />
    <text x="${(xM(8) - 8).toFixed(1)}" y="${(Number(cutY) - 6).toFixed(1)}" text-anchor="end" class="rl-val is-live">中位调价 -27.1%（约为科指跌幅2倍）</text>
    <text x="${(xM(8) - 8).toFixed(1)}" y="${(Number(floorY) + 3.5).toFixed(1)}" text-anchor="end" class="rl-val is-floor">下调权底价 -34.6%</text>
    <text x="${(xM(8) - 2).toFixed(1)}" y="${(yIdx(Number(hsiChgPct)) - 8).toFixed(1)}" text-anchor="end" class="rl-series-lbl is-hsi">恒指 ${hsiChgPct}%</text>
    <text x="${(xM(8) - 2).toFixed(1)}" y="${(yIdx(Number(techChgPct)) + 14).toFixed(1)}" text-anchor="end" class="rl-series-lbl is-tech">恒科 ${techChgPct}%</text>
    ${[0, 2, 4, 7, 8].map(i => `<text x="${xM(i).toFixed(1)}" y="${H2 - 14}" text-anchor="${i === 0 ? "start" : i === 8 ? "end" : "middle"}" class="rl-tick">${pts[i].d}</text>`).join("")}
  </svg>`;

  const jumpBtns = opts.context === "fees"
    ? `<a class="action-link-btn" href="${escapeHtml(p0DossierUrl(d.liveRoundId))}" data-round-id="${escapeHtml(d.liveRoundId)}">打开 03275 重启招股档案 →</a><a class="text-button" href="${escapeHtml(p0DossierUrl(d.priorRoundId))}" data-round-id="${escapeHtml(d.priorRoundId)}">首轮搁置留档</a>`
    : opts.context === "paused"
      ? `<button type="button" class="action-link-btn" data-jump-relaunch="${escapeHtml(d.liveRoundId)}">前往「招股中」专席 →</button><a class="text-button" href="${escapeHtml(p0DossierUrl(d.liveRoundId))}" data-round-id="${escapeHtml(d.liveRoundId)}">重启档案 ↗</a>`
      : "";

  return `<section class="relaunch-panel${opts.compact ? " is-compact" : ""}" aria-label="${escapeHtml(d.name)} 搁置后重启招股全景对比剖析">
    <header class="relaunch-head">
      <div>
        <div class="relaunch-kicker-row">
          <span class="relaunch-badge">搁置后重启招股 · 前后轮次全景对比</span>
          <span class="relaunch-meta">相隔 ${d.gapDays} 天（10-25 延期 → 11-23 重启） · 独家保荐：东方融资</span>
        </div>
        <h3>${escapeHtml(d.name)} <span class="mono-code">${d.code}.HK</span> — 招股区间下调约 27% 重启发售条款对比</h3>
      </div>
      <div class="relaunch-head-links">
        ${jumpBtns}
        <details class="relaunch-doc-fold"><summary>公告原件</summary><div class="relaunch-doc-menu"><a href="${escapeHtml(r1.prospectusUrl)}" target="_blank" rel="noopener noreferrer">首轮招股书 (10-20) ↗</a><a href="${escapeHtml(r1.postponeUrl)}" target="_blank" rel="noopener noreferrer">延期公告 (10-25) ↗</a><a href="${escapeHtml(r2.prospectusUrl)}" target="_blank" rel="noopener noreferrer">重启招股书 (11-23) ↗</a></div></details>
      </div>
    </header>
    <div class="relaunch-charts-grid">
      <div class="relaunch-chart-box">
        <div class="relaunch-chart-title"><strong>① 定价与总市值对照</strong><span>新增 10% 发售价下调机制，最低价对应总市值 HK$40.52 亿（主板第 8.05(3) 条门槛 HK$40 亿）</span></div>
        ${priceSvg}
      </div>
      <div class="relaunch-chart-box">
        <div class="relaunch-chart-title"><strong>② 期间指数变动与招股价调整幅度（10-20 = 基准）</strong><span>重启前恒指 ${hsiChgPct}%、恒科指 ${techChgPct}%</span></div>
        ${marketSvg}
      </div>
    </div>
    <div class="relaunch-pillars-grid">
      <article class="relaunch-pillar">
        <span class="rp-label">定价机制与每手入场费</span>
        <strong class="rp-main col-num">HK$16.63–21.46 → HK$12.07–15.69 <em class="is-down">(${lowCutPct}% ~ ${highCutPct}%)</em></strong>
        <p>发售股数维持 <b>3,727.58万股</b>（公开10%/国际90%，机制B）；新增 <b>-10% 下调权至 HK$10.87</b>（对应市值 40.52亿港元，主板第 8.05(3) 条市值门槛 40 亿港元）。每手100股入场费由 HK$2,167.64 调至 <b>HK$1,584.82（-26.9%）</b>。</p>
      </article>
      <article class="relaunch-pillar">
        <span class="rp-label">基石投资者条款变更</span>
        <strong class="rp-main">易北莱茵 HK$1,570万 (2.2%) → <em>未设基石 (0%)</em></strong>
        <p>首轮披露单一基石易北莱茵（US$200万，占发售股份 1.96%–2.53%）；11-23 重启版招股书<b>未设基石投资者</b>，全部发售股份按市场化配售及公开发售分配。</p>
      </article>
      <article class="relaunch-pillar">
        <span class="rp-label">期间市况与招股日程</span>
        <strong class="rp-main col-num">恒指 23,868 → 22,411 <em class="is-down">(${hsiChgPct}%)</em> · 恒科 <em class="is-down">${techChgPct}%</em></strong>
        <p>首轮招股期（10-20~10-23）期间恒生科技指数变动 -6.2%，公司于 10-25 公告延期并退回申请款；相隔 29 天后以修订价格区间及 10% 下调机制重启招股（12-01 截止认购、预计 12-04 挂牌）。</p>
      </article>
      <article class="relaunch-pillar">
        <span class="rp-label">承销银团扩容、费率与募投</span>
        <strong class="rp-main">银团 12 家 → <em>16 家 (+4家)</em> · 费率 2.5%+1.5% 不变</strong>
        <p>东方融资保荐费维持 <b>RMB 500万</b>，承销费率维持 <b>2.50%固定+1.50%酌情</b>；新增 <b>${escapeHtml(r2.addedSyndicate.join("、"))}</b> 4 家账簿管理人强化分销；中位净募资由 6.42亿调至 <b>4.53亿港元</b>，五大投向（工业VLA研发 60.3% 等）按原比例缩放。</p>
      </article>
    </div>
  </section>`;
}

// Shared round-level fee facts. Contract maxima and expense estimates stay separate.
const FEE_ROSTER_PAGE_SIZE = 18;
let eligibleRosterMemo = { feeRosterData: null, data: null, feeData: null, rows: [] };
function eligibleFeeRoster() {
  if (state.feeRosterData?.schemaVersion !== 3) return [];
  if (eligibleRosterMemo.feeRosterData === state.feeRosterData && eligibleRosterMemo.data === state.data && eligibleRosterMemo.feeData === state.feeData) {
    return eligibleRosterMemo.rows;
  }
  const records = getRecordsByIdMap();
  const exact = new Set(eligibleOfferingFees().map(f => f.roundId));
  const rows = [...state.feeRosterData.rows, ...state.feeRosterData.paused].filter(row => {
    const r = records.get(row.issuerId);
    if (!r) return false;
    if (row.route === "paused_offer") return exact.has(row.id);
    if (r.hkexListingDate !== row.listingDate || r.hkexListingStockCode !== row.code) return false;
    return row.route !== "listed_offering" || row.id === `offering:${row.code}:${r.hkexProspectusDate}`;
  });
  eligibleRosterMemo = { feeRosterData: state.feeRosterData, data: state.data, feeData: state.feeData, rows };
  return rows;
}
function feeInstMatches(item, inst) {
 return Boolean(inst && inst !== "all" && item && (item.sponsorId === inst || item.legalEntityId === inst));
}
function feeSponsorRoleForRow(row, inst = "all") {
 const items = Array.isArray(row?.institutions) ? row.institutions : [];
 if (!items.length) return "none";
 if (inst && inst !== "all") {
  const idx = items.findIndex(i => feeInstMatches(i, inst));
  if (idx < 0) return "none";
  return items.length === 1 ? "sole" : idx === 0 ? "joint_lead" : "joint_co";
 }
 return items.length === 1 ? "sole" : "joint";
}
function feeMatchesSponsorRole(row, inst = "all", role = "all") {
 if (!role || role === "all") return true;
 const rRole = feeSponsorRoleForRow(row, inst);
 if (inst && inst !== "all") {
  if (role === "lead_all") return rRole === "sole" || rRole === "joint_lead";
  if (role === "joint") return rRole === "joint_lead" || rRole === "joint_co";
  return rRole === role;
 }
 if (role === "sole") return rRole === "sole";
 if (role === "joint" || role === "joint_lead" || role === "joint_co") return rRole === "joint";
 if (role === "lead_all") return rRole !== "none";
 return true;
}
function feeSponsorRoleLabel(role) {
 return ({
  all: "全部角色",
  sole: "独家保荐",
  joint_lead: "牵头联席",
  joint_co: "非牵头联席",
  joint: "联席保荐",
  lead_all: "独家及牵头"
 })[role] || role;
}
function feeInstitutionLabel(inst, all = eligibleFeeRoster()) {
 if (!inst || inst === "all") return "";
 const hit = all.flatMap(r => r.institutions || []).find(i => feeInstMatches(i, inst));
 return hit?.displayName || "";
}
// Fixed comparison rates; preserve issuer-disclosed native amounts and transaction FX.
const USD_HKD_PEG = 7.80;
const FEE_FX_TO_HKD = Object.freeze({ HKD: 1, USD: USD_HKD_PEG, CNY: 1.08, RMB: 1.08 });
function p0DealSponsorFeeHkd(row) {
 if (!row) return { hkd: null, raw: null, confirmed: false };
 const sp = p0EffectiveSponsorFee(row);
 if (!sp || sp.value == null || !Number.isFinite(Number(sp.value)) || Number(sp.value) < 0) {
  return { hkd: null, raw: null, confirmed: false };
 }
 const fx = FEE_FX_TO_HKD[sp.currency] || null;
 if (!fx) return { hkd: null, raw: sp, confirmed: false };
 const instLen = Array.isArray(row.institutions) ? row.institutions.length : 0;
 let mult = null;
 if (!sp.fallback) {
  if (["sole_sponsor", "joint_aggregate", "engagement"].includes(sp.scope)) mult = 1;
  else if (sp.scope === "per_sponsor" && Number.isInteger(sp.perSponsorCount) && sp.perSponsorCount >= 1) mult = sp.perSponsorCount;
 } else if (instLen === 1) {
  mult = 1;
 }
 if (mult === null) return { hkd: null, raw: sp, confirmed: false };
 return { hkd: Number(sp.value) * mult * fx, raw: sp, confirmed: !sp.fallback };
}
function p0DealCommissionAmounts(row, basis = state.shoeBasis || "offered") {
 const sponsorCount = Math.max(1, Array.isArray(row?.institutions) ? row.institutions.length : 1);
 const spInfo = p0DealSponsorFeeHkd(row);
 if (!row) return { gross: null, fixedComm: null, extraComm: null, upperComm: null, spHkd: null, spRaw: null, totalEconHkd: null, perSponsorCommHkd: null, perSponsorEconHkd: null, sponsorCount: 1 };
 if (row.route === "paused_offer" || row.route === "bookbuilding") {
  const g = row.gross?.highHkd != null ? Number(row.gross.highHkd) : null;
  if (!Number.isFinite(g) || g <= 0) return { gross: null, fixedComm: null, extraComm: null, upperComm: null, spHkd: spInfo.hkd, spRaw: spInfo.raw, totalEconHkd: null, perSponsorCommHkd: null, perSponsorEconHkd: null, sponsorCount };
  const fixedComm = typeof row.fixedBps === "number" && Number.isFinite(row.fixedBps) ? g * (row.fixedBps / 10000) : null;
  const extraComm = typeof row.maximumExtraBps === "number" && Number.isFinite(row.maximumExtraBps) ? g * (row.maximumExtraBps / 10000) : null;
  const upperComm = typeof row.upperBps === "number" && Number.isFinite(row.upperBps) ? g * (row.upperBps / 10000) : null;
  const totalEconHkd = fixedComm !== null ? fixedComm + (spInfo.hkd || 0) : null;
  return { gross: g, fixedComm, extraComm, upperComm, spHkd: spInfo.hkd, spRaw: spInfo.raw, totalEconHkd, perSponsorCommHkd: fixedComm !== null ? fixedComm / sponsorCount : null, perSponsorEconHkd: totalEconHkd !== null ? totalEconHkd / sponsorCount : null, sponsorCount };
 }
 const gross = p0FeeAmount(row, basis);
 if (gross === null || !Number.isFinite(gross) || gross <= 0) {
  return { gross: null, fixedComm: null, extraComm: null, upperComm: null, spHkd: spInfo.hkd, spRaw: spInfo.raw, totalEconHkd: null, perSponsorCommHkd: null, perSponsorEconHkd: null, sponsorCount };
 }
 const phase = row[basis] || {};
 const estVal = phase.estimate?.value != null ? Number(phase.estimate.value) : NaN;
 const rateVal = phase.rate?.value != null ? Number(phase.rate.value) : NaN;
 const fixedComm = Number.isFinite(estVal)
  ? estVal
  : Number.isFinite(rateVal)
   ? gross * rateVal
   : typeof row.fixedBps === "number" && Number.isFinite(row.fixedBps)
    ? gross * (row.fixedBps / 10000)
    : null;
 const extraComm = typeof row.maximumExtraBps === "number" && Number.isFinite(row.maximumExtraBps)
  ? gross * (row.maximumExtraBps / 10000)
  : null;
 const upperComm = typeof row.upperBps === "number" && Number.isFinite(row.upperBps)
  ? (fixedComm !== null && extraComm !== null ? fixedComm + extraComm : gross * (row.upperBps / 10000))
  : null;
 const totalEconHkd = fixedComm !== null ? fixedComm + (spInfo.hkd || 0) : null;
 return {
  gross,
  fixedComm,
  extraComm,
  upperComm,
  spHkd: spInfo.hkd,
  spRaw: spInfo.raw,
  totalEconHkd,
  perSponsorCommHkd: fixedComm !== null ? fixedComm / sponsorCount : null,
  perSponsorEconHkd: totalEconHkd !== null ? totalEconHkd / sponsorCount : null,
  sponsorCount
 };
}
function p0EffectiveCommissionStats(rows, basis = state.shoeBasis || "offered") {
 let totalGross = 0, grossN = 0;
 let fixedComm = 0, fixedGross = 0, fixedN = 0;
 let extraComm = 0, extraGross = 0, extraN = 0;
 let upperComm = 0, upperGross = 0, upperN = 0;
 for (const r of rows || []) {
  const a = p0DealCommissionAmounts(r, basis);
  if (a.gross !== null) {
   totalGross += a.gross;
   grossN += 1;
   if (a.fixedComm !== null) { fixedComm += a.fixedComm; fixedGross += a.gross; fixedN += 1; }
   if (a.extraComm !== null) { extraComm += a.extraComm; extraGross += a.gross; extraN += 1; }
   if (a.upperComm !== null) { upperComm += a.upperComm; upperGross += a.gross; upperN += 1; }
  }
 }
 return {
  totalGross,
  grossN,
  fixedComm,
  fixedGross,
  fixedN,
  effectiveFixedBps: fixedGross > 0 ? (fixedComm / fixedGross) * 10000 : null,
  medianFixedBps: median((rows || []).map(r => r?.fixedBps).filter(Number.isFinite)),
  extraComm,
  extraGross,
  extraN,
  effectiveExtraBps: extraGross > 0 ? (extraComm / extraGross) * 10000 : null,
  upperComm,
  upperGross,
  upperN,
  effectiveUpperBps: upperGross > 0 ? (upperComm / upperGross) * 10000 : null
 };
}
function feeRosterCriteria() {
 return {phase:state.feePhase,query:state.feeQuery,industry:state.feeIndustry,institution:state.feeInstitution,sponsorRole:state.feeSponsorRole,econMetric:state.feeEconMetric,econSplit:state.feeEconSplit,currency:state.feeCurrency,dateFrom:state.feeDateFrom,dateTo:state.feeDateTo,sort:state.feeSort,dir:state.feeSortDir,shoeBasis:state.shoeBasis,sizeBand:state.sizeBand,min:state.feeMin,max:state.feeMax,type:state.feeType};
}

function feeRosterSearchText(r){const record=state.data?.records.find(x=>x.id===r.issuerId);const notice=r.route==='paused_offer'&&record?currentOfferingNotice(record):null;const aCode=record?.aShareCode?`${record.aShareCode} ${record.aShareCode}.SZ ${record.aShareCode}.SH`:'';return normalizeSearchText([r.code,aCode,r.name,r.nameEn,r.issuerId,...r.aliases,...r.industryTags,...r.institutions.flatMap(i=>[i.legalName,i.displayName,i.sponsorId]),notice?'搁置 '+r.statusLabel+' '+getRecordText(record):''].join(' '));}

function filterFeeRoster(rows,c={}) {
 const phase=c.phase||'listed',q=normalizeSearchText(c.query||''),range=p0SizeRange(c),basis=c.shoeBasis||'offered',split=c.econSplit||state.feeEconSplit||'total';
 const sourceRows=phase==='bookbuilding'?(rows.some(r=>r.route==='bookbuilding')?rows:liveBookbuildingOffers()):rows;
 const isPlannedRoute=r=>r.route==='paused_offer'||r.route==='bookbuilding';
 const out=sourceRows.filter(r=>{
  const amount=p0FeeAmount(r,basis);
  return (phase==='all'||(phase==='bookbuilding'?r.route==='bookbuilding':phase==='paused'?r.route==='paused_offer':phase==='other'?['transfer','introduction'].includes(r.route):r.route==='listed_offering'))&&
   (!q||feeRosterSearchText(r).includes(q))&&(!c.basis||c.basis==='all'||r.gross?.basis===c.basis)&&(!c.industry||c.industry==='all'||r.industryTags.includes(c.industry))&&
   (!c.institution||c.institution==='all'||r.institutions.some(i=>feeInstMatches(i,c.institution)))&&
   feeMatchesSponsorRole(r,c.institution||'all',c.sponsorRole||'all')&&
   (!c.currency||c.currency==='all'||r.currencies.includes(c.currency))&&(!c.type||c.type==='all'||r.issuerType===c.type||(c.type==='a_h'&&r.isAH))&&
   (!c.dateFrom||r.date>=c.dateFrom)&&(!c.dateTo||r.date<=c.dateTo)&&
   (range.every(v=>v===null)||(isPlannedRoute(r)?((range[0]===null||r.gross.highHkd>=range[0])&&(range[1]===null||r.gross.lowHkd!==null&&r.gross.lowHkd<=range[1])):(amount!==null&&(range[0]===null||amount>=range[0])&&(range[1]===null||amount<=range[1]))));
 });
 const direction=c.dir==='asc'?1:-1;
 const mcapOf=r=>{if(Number.isFinite(Number(r.marketCapHkdBn)))return Number(r.marketCapHkdBn);if(Number.isFinite(Number(r.plannedMcapHighBn)))return Number(r.plannedMcapHighBn);const rec=state.data?.records?.find(x=>x.id===r.issuerId);return rec?.listingMarketCapSampleEligible&&Number.isFinite(Number(rec.listingMarketCapHkdBn))?Number(rec.listingMarketCapHkdBn):null;};
 const value=r=>{
  if(c.sort==='gross')return isPlannedRoute(r)?(r.gross?.highHkd==null?null:Number(r.gross.highHkd)):p0FeeAmount(r,basis);
  if(c.sort==='totalEcon'){const a=p0DealCommissionAmounts(r,basis);return split==='per_sponsor'?a.perSponsorEconHkd:a.totalEconHkd;}
  if(c.sort==='estComm'){const a=p0DealCommissionAmounts(r,basis);return split==='per_sponsor'?a.perSponsorCommHkd:a.fixedComm;}
  if(c.sort==='fixed')return r.fixedBps??null;
  if(c.sort==='extra')return r.maximumExtraBps??null;
  if(c.sort==='upper')return r.upperBps??null;
  if(c.sort==='sponsorFee')return p0DealSponsorFeeHkd(r).hkd;
  if(c.sort==='mcap')return mcapOf(r);
  return r.route==='paused_offer'?r.noticeDate:r.date;
 };
 return out.sort((a,b)=>{const av=value(a),bv=value(b);if(av===null&&bv!==null)return 1;if(bv===null&&av!==null)return-1;if(av!==null&&bv!==null&&av!==bv)return(typeof av==='number'?av-bv:String(av).localeCompare(String(bv)))*direction;return a.code.localeCompare(b.code);});
}

function feeCoverageLabel() {
  const all=eligibleFeeRoster(),live=liveBookbuildingOffers();
  return all.length ? `${all.filter(r=>r.stage === "listed").length} 宗上市${live.length?` · ${live.length} 宗招股中`:""} · ${all.filter(r=>r.stage === "paused").length} 宗搁置` : "发行费用";
}
function feeRosterUrl(row, section = "fees") {
  const p=new URLSearchParams(window.location.search);
  p.set("view","dossiers");p.set("dossierId",row.id);p.set("dossierSection",section);p.delete("dossierQuery");
  return `${window.location.pathname}?${p}`;
}
function feeRosterMillion(value) {return offeringNumber(Number(value)/1000000,1);}

function feeRosterGross(row) {
 if(row.route==='paused_offer'||row.route==='bookbuilding'){const g=row.gross;return `${g.lowHkd==null?'最高 ':feeRosterMillion(g.lowHkd)+'–'}${feeRosterMillion(g.highHkd)}`;}
 const n=p0FeeAmount(row,state.shoeBasis);return n===null?(row.route==='listed_offering'?p0ActualLabel(row):'—'):feeRosterMillion(n);
}

function feeRosterRate(value) { return value == null ? "—" : feePercent(value); }
function feeRosterSource(url, label) {
  return url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>` : "";
}
function feeRosterSourceLabel(url,label) {
  return `${label}${url?.match(/#page=(\d+)$/)?.[1] ? ` p.${url.match(/#page=(\d+)$/)[1]}` : ""}`;
}
function feeRosterOptions(items,current,all) {
  return `<option value="all">${all}</option>`+items.map(([value,label])=>`<option value="${escapeHtml(value)}"${current === value ? " selected" : ""}>${escapeHtml(label)}</option>`).join("");
}
function renderFeeRosterControls(all) {
 const root=document.getElementById('feeControls'),open=root.querySelector('details')?.open;
 const bookRows=liveBookbuildingOffers();
 const counts={listed:all.filter(r=>r.route==='listed_offering').length,bookbuilding:bookRows.length,paused:all.filter(r=>r.route==='paused_offer').length,other:all.filter(r=>['transfer','introduction'].includes(r.route)).length};
 const combinedForMeta=[...all,...bookRows];
 const industries=[...new Set(combinedForMeta.flatMap(r=>r.industryTags))].sort().map(x=>[x,x]);
 const phasePool=state.feePhase==='bookbuilding'?bookRows:all.filter(r=>state.feePhase==='paused'?r.route==='paused_offer':state.feePhase==='other'?['transfer','introduction'].includes(r.route):r.route==='listed_offering');
 const firmByKey=new Map();
 for(const r of combinedForMeta){
  for(const i of (r.institutions||[])){
   const key=i.sponsorId||i.legalEntityId;
   if(!key)continue;
   if(!firmByKey.has(key))firmByKey.set(key,{key,sponsorId:i.sponsorId||'',displayName:i.displayName,legalEntityIds:new Set(),phaseCount:0,totalCount:0});
   const entry=firmByKey.get(key);
   if(i.legalEntityId)entry.legalEntityIds.add(i.legalEntityId);
   entry.totalCount+=1;
  }
 }
 for(const r of phasePool){
  for(const i of (r.institutions||[])){
   const key=i.sponsorId||i.legalEntityId;
   if(key&&firmByKey.has(key))firmByKey.get(key).phaseCount+=1;
  }
 }
 const sortedFirms=[...firmByKey.values()].sort((a,b)=>b.phaseCount-a.phaseCount||b.totalCount-a.totalCount||a.displayName.localeCompare(b.displayName,'zh-Hans-CN'));
 const firms=sortedFirms.map(f=>[f.key,`${f.displayName}（${f.phaseCount}）`]);
 let activeFirmEntry=firmByKey.get(state.feeInstitution)||null;
 if(state.feeInstitution!=='all'&&!activeFirmEntry){
  activeFirmEntry=sortedFirms.find(f=>f.legalEntityIds.has(state.feeInstitution))||null;
  if(activeFirmEntry)firms.unshift([state.feeInstitution,`${activeFirmEntry.displayName}（指定主体）`]);
 }
 const activeInstLabel=activeFirmEntry?.displayName||'';
 const activeSponsorId=activeFirmEntry?.sponsorId||'';
 const activePhaseFirmCount=sortedFirms.filter(f=>f.phaseCount>0).length||sortedFirms.length;
 const roleBaseCriteria={...feeRosterCriteria(),sponsorRole:'all'};
 const roleBaseRows=filterFeeRoster(all,roleBaseCriteria);
 const roleTabs=[
  ['all','全部'],
  ['sole','独家保荐'],
  ['joint_lead','牵头联席'],
  ['joint_co','非牵头联席']
 ].map(([k,lbl])=>{
  const cnt=k==='all'?roleBaseRows.length:filterFeeRoster(roleBaseRows,{...roleBaseCriteria,sponsorRole:k}).length;
  const active=state.feeSponsorRole===k;
  const zero=cnt===0&&!active;
  const tip=k==='joint_lead'?'联席保荐项目 · 招股书封面首位列明（牵头）':k==='joint_co'?'联席保荐项目 · 非首位参团联席保荐人':k==='sole'?'独家保荐项目（单一保荐机构）':'全部保荐角色';
  return `<button type="button" data-fee-role="${k}" class="${zero?'is-zero':''}" aria-pressed="${active}" title="${tip}">${lbl}<span>${cnt}</span></button>`;
 }).join('');
 const quickFirmIds=['cicc','citic','huatai','gtja','ms','gs'];
 const quickFirmsHtml=state.feeInstitution==='all'&&state.feePhase==='listed'
  ? `<div class="fee-quick-firms" role="group" aria-label="头部保荐机构速选">${quickFirmIds.map(id=>firmByKey.get(id)).filter(f=>f&&f.phaseCount>0).map(f=>`<button type="button" class="fee-quick-firm-chip" data-fee-inst-quick="${escapeHtml(f.key)}">${escapeHtml(f.displayName)} <em>${f.phaseCount}</em></button>`).join('')}</div>`
  : '';
 const activeInstActions=activeInstLabel
  ? `<div class="fee-inst-active-actions">${activeSponsorId?`<button type="button" class="sponsor-jump-link" data-global-firm="${escapeHtml(activeSponsorId)}">龙虎榜档案 ↗</button>`:''}<button type="button" class="fee-inst-clear" data-clear-filter="feeInstitution" data-filter-view="fees" aria-label="清除保荐机构筛选" title="清除保荐机构筛选">清除机构 ×</button></div>`
  : '';
 const sponsorBarHtml=state.feePhase!=='other'
  ? `<div class="fee-sponsor-bar"><div class="fee-sponsor-bar-left"><label class="fee-inst-picker${activeInstLabel?' is-active':''}"><span>保荐机构</span><select data-fee-state="feeInstitution" aria-label="按保荐机构筛选">${feeRosterOptions(firms,state.feeInstitution,`全部机构（${activePhaseFirmCount}家）`)}</select></label>${activeInstActions}${quickFirmsHtml}</div><div class="fee-role-tabs" role="group" aria-label="保荐角色筛选">${roleTabs}</div></div>`
  : '';
 const select=(name,label,items,current)=>`<label>${label}<select data-fee-state="${name}">${feeRosterOptions(items,current,'全部')}</select></label>`;
 const pendingActualCount=state.feePhase==='listed'&&state.shoeBasis==='actual'?all.filter(r=>r.route==='listed_offering'&&!r.actual?.gross).length:0;
 const pendingActualHint=pendingActualCount>0?`<span class="basis-stabilising-hint">（注：东山精密 02384 等 ${pendingActualCount} 宗稳价期刚届满或待刊发绿鞋结果，切回「绿鞋前最终额」可看全量）</span>`:'';
 const liveBannerHtml=state.feePhase==='listed'&&bookRows.length>0
  ? `<div class="fee-live-banner" role="region" aria-label="当前招股与待挂牌新股"><span class="fee-live-dot"></span><strong>招股与待挂牌 · ${bookRows.length} 宗</strong><div class="fee-live-items">${bookRows.map(b=>`<button type="button" class="fee-live-chip${b.isRelaunch?' is-relaunch':''}" data-fee-phase="bookbuilding"><b>${escapeHtml(b.code)} ${escapeHtml(b.name)}</b><span>${escapeHtml(b.isRelaunch&&!b.publicOfferClosed?'搁置后降价~27%重启 · '+b.bookWindow+'招股':b.subStatusLabel)}</span></button>`).join('')}</div><button type="button" class="action-link-btn" data-fee-phase="bookbuilding">招股中与重启对比剖析 →</button></div>`
  : '';
 const phaseTabs=[['listed','已定价发售'],...(counts.bookbuilding>0||state.feePhase==='bookbuilding'?[['bookbuilding','招股中']]:[]),['paused','搁置发售'],['other','转板与介绍']];
 root.innerHTML=`<div class="fee-roster-toolbar"><div class="fee-phase-tabs" role="group" aria-label="发售类别">${phaseTabs.map(([k,l])=>`<button type="button" data-fee-phase="${k}" aria-pressed="${state.feePhase===k}">${l}<span>${counts[k]}</span></button>`).join('')}</div><button type="button" class="action-link-btn fee-paused-workbench-link" data-jump-view="pausedOfferings">发售搁置专题工作台 →</button></div>
 ${liveBannerHtml}
 ${sponsorBarHtml}
 <div class="fee-basis-row">${state.feePhase==='listed'?`<div class="segmented-inline" role="group" aria-label="募资口径"><button type="button" data-shoe-basis="offered" aria-pressed="${state.shoeBasis==='offered'}">绿鞋前最终额</button><button type="button" data-shoe-basis="actual" aria-pressed="${state.shoeBasis==='actual'}">绿鞋后实际额</button></div>${pendingActualHint}`:state.feePhase==='bookbuilding'?'<span class="basis-pill-note is-live">正在招股 / 待配发挂牌 · 招股价区间毛额（绿鞋前）</span>':state.feePhase==='paused'?'<span class="basis-pill-note">拟定招股区间 · 绿鞋前毛额</span>':'<span class="basis-pill-note">非公开发售上市事件</span>'}${state.feePhase!=='other'?`<div class="size-band-group" role="group" aria-label="规模档位"><button type="button" data-size-band="under500" aria-pressed="${state.sizeBand==='under500'}">&lt;5 亿</button><button type="button" data-size-band="600_900" aria-pressed="${state.sizeBand==='600_900'}">6–9 亿</button><button type="button" data-size-band="over2000" aria-pressed="${state.sizeBand==='over2000'}">&gt;20 亿</button></div><label class="range-inputs-label"><span>规模 (HKD 百万)</span><input type="number" inputmode="decimal" data-fee-state="feeMin" value="${escapeHtml(state.feeMin)}" placeholder="下限" aria-label="发售规模下限"><span>–</span><input type="number" inputmode="decimal" data-fee-state="feeMax" value="${escapeHtml(state.feeMax)}" placeholder="上限" aria-label="发售规模上限"></label>`:''}<details class="fee-filters"${open?' open':''}><summary>行业、类别与日期筛选</summary><div class="fee-filter-grid">${select('feeType','发行类别',[['h_share','H股'],['a_h','A+H'],['red_chip','红筹']],state.feeType)}${select('feeIndustry','行业',industries,state.feeIndustry)}${select('feeCurrency','保荐费币种',[['HKD','HKD'],['USD','USD'],['CNY','CNY']],state.feeCurrency)}<label>起始日<input type="date" data-fee-state="feeDateFrom" value="${escapeHtml(state.feeDateFrom)}"></label><label>截止日<input type="date" data-fee-state="feeDateTo" value="${escapeHtml(state.feeDateTo)}"></label></div></details><button type="button" class="clear-button" data-fee-reset>重置</button></div>`;
}

function renderFeeInsightStrip(all, rows = null) {
 const el=document.getElementById('feeInsightStrip');if(!el)return;
 if(state.feePhase!=='listed'){el.hidden=true;el.innerHTML='';return;}
 const listed=all.filter(r=>r.route==='listed_offering');
 if(!listed.length){el.hidden=true;el.innerHTML='';return;}
 const pool=Array.isArray(rows)&&rows.length?rows:listed;
 const narrowed=pool.length<listed.length;
 const basis=state.shoeBasis||'offered';
 const effFixed=list=>{const st=p0EffectiveCommissionStats(list,basis);return st.effectiveFixedBps!==null?feePercent(st.effectiveFixedBps):'—';};
 const sumGross=list=>{const st=p0EffectiveCommissionStats(list,basis);return st.grossN?formatChineseUnitAmount(st.totalGross,'HKD'):'—';};
 const small=pool.filter(r=>{const a=p0FeeAmount(r,basis);return a!==null&&a<500e6;});
 const mid=pool.filter(r=>{const a=p0FeeAmount(r,basis);return a!==null&&a>=500e6&&a<=2000e6;});
 const large=pool.filter(r=>{const a=p0FeeAmount(r,basis);return a!==null&&a>2000e6;});
 const ah=pool.filter(r=>r.isAH),nonAh=pool.filter(r=>!r.isAH);
 const shoeConfirmed=pool.filter(r=>['full_exercised','partially_exercised','not_exercised','full','partial','exercised'].includes(r.shoe?.value));
 const shoeFull=shoeConfirmed.filter(r=>['full_exercised','full'].includes(r.shoe.value)).length;
 const shoePart=shoeConfirmed.filter(r=>['partially_exercised','partial'].includes(r.shoe.value)).length;
 const shoeDegreePending=shoeConfirmed.filter(r=>r.shoe.value==='exercised').length;
 const shoeNone=shoeConfirmed.filter(r=>r.shoe.value==='not_exercised').length;
 const shoeExRate=shoeConfirmed.length?offeringNumber((shoeFull+shoePart+shoeDegreePending)/shoeConfirmed.length*100,1)+'%':'—';
 el.hidden=false;
 el.innerHTML=`<div class="stat-cell" title="各规模档位内：所有项目固定佣金总和 ÷ 发行规模总和"><span class="stat-label">${narrowed?'当前筛选 · 规模阶梯有效佣金':'规模阶梯 · 有效固定佣金率'}</span><strong class="stat-val col-num">${effFixed(small)} <small>→</small> ${effFixed(mid)} <small>→</small> ${effFixed(large)}</strong><small class="stat-sub">&lt;5亿 (${small.length}) · 5–20亿 (${mid.length}) · &gt;20亿 (${large.length}) · Σ佣金/Σ规模</small></div>
  <div class="stat-cell" title="A+H 与非 A+H 板块各自：所有项目固定佣金总和 ÷ 发行规模总和"><span class="stat-label">${narrowed?'当前筛选 · A+H vs 非A+H 有效佣金':'A+H vs 非A+H 有效佣金率'}</span><strong class="stat-val col-num">A+H ${effFixed(ah)} · 非A+H ${effFixed(nonAh)}</strong><small class="stat-sub">总募资：A+H ${sumGross(ah)} (${ah.length}宗) · 非A+H ${sumGross(nonAh)} (${nonAh.length}宗)</small></div>
  <div class="stat-cell"><span class="stat-label">${narrowed?'当前筛选 · 绿鞋行使率':'超额配股权（绿鞋）行使率'}</span><strong class="stat-val col-num">${shoeExRate}</strong><small class="stat-sub">有绿鞋且状态已披露 ${shoeConfirmed.length} 宗：全额 ${shoeFull} · 部分 ${shoePart} · 已行使待细分 ${shoeDegreePending} · 未行使 ${shoeNone}</small></div>`;
}

// Use all whole-engagement amounts supported by issuer disclosure.
// Preserve the native currency, wording and legal sponsor scope on each case.
function p0SponsorComparisonCurrency() {
 return ['HKD','USD','CNY'].includes(state.feeCurrency)?state.feeCurrency:'HKD';
}
function p0ComparableSponsorFee(r,currency='HKD') {
 if(!r||r.route!=='listed_offering')return null;
 const sp=p0EffectiveSponsorFee(r);
 if(!sp||sp.currency!==currency)return null;
 if(sp.value===null||sp.value===undefined||String(sp.value).trim()===''||!Number.isFinite(Number(sp.value))||Number(sp.value)<0)return null;
 const source=sp.source||'',documentUrl=source.split('#')[0];
 if(!/^https:\/\//.test(source)||!(r.sources||[]).some(url=>typeof url==='string'&&url.split('#')[0]===documentUrl))return null;
 let multiplier=1;
 // An unreviewed tracker amount may already be an aggregate; count is not amount scope.
 if(sp.fallback)return null;
 if(sp.scope==='per_sponsor'){
  const count=sp.perSponsorCount;
  if(!Number.isInteger(count)||count<1)return null;
  multiplier=count;
 }else if(!['sole_sponsor','joint_aggregate','engagement'].includes(sp.scope))return null;
 const value=Number(sp.value)*multiplier;if(!Number.isFinite(value))return null;
 return {roundId:r.id,currency,value,scope:'engagement',originalScope:sp.scope,originalValue:Number(sp.value),multiplier,source};
}
function p0SponsorFeeByInstitution(row, currency, institution) {
 const total = p0ComparableSponsorFee(row, currency);
 if (!total || !institution || institution === 'all') return null;
 const sponsors = new Map();
 for (const item of row.institutions || []) {
  if (!item.legalEntityId || !item.sponsorId || (item.role && item.role !== 'sponsor')) return null;
  if (sponsors.has(item.legalEntityId) && sponsors.get(item.legalEntityId).sponsorId !== item.sponsorId) return null;
  sponsors.set(item.legalEntityId, item);
 }
 const count = sponsors.size;
 if (!count || (total.originalScope === 'sole_sponsor' && count !== 1) ||
     (total.originalScope === 'per_sponsor' && total.multiplier !== count)) return null;
 const cents = Math.round(total.value * 100);
 if (!Number.isSafeInteger(cents) || Math.abs(cents / 100 - total.value) > 1e-8) return null;
 const known = new Map();
 for (const x of row.sponsorFee?.institutionAmounts || []) {
  const amount = Number(x.value), c = Math.round(amount * 100);
  const url = (x.source || '').split('#')[0];
  if (x.value == null || String(x.value).trim() === '' || !sponsors.has(x.legalEntityId) ||
      known.has(x.legalEntityId) || x.currency !== currency || !Number.isSafeInteger(c) ||
      c < 0 || Math.abs(c / 100 - amount) > 1e-8 || !url || !(row.sources || []).includes(url)) return null;
  known.set(x.legalEntityId, c);
 }
 if (total.originalScope === 'per_sponsor' && known.size) return null;
 const remaining = cents - [...known.values()].reduce((s,v)=>s+v,0);
 const unknown = [...sponsors.keys()].filter(k=>!known.has(k)).sort();
 if (remaining < 0 || (!unknown.length && remaining !== 0)) return null;
 const shares = [];
 for (const [key,item] of sponsors) {
  if (!feeInstMatches(item,institution)) continue;
  const i=unknown.indexOf(key);
  const value=known.get(key) ?? (Math.floor(remaining / unknown.length) + (i < remaining % unknown.length ? 1 : 0));
  const basis=known.has(key)||count===1||total.originalScope==='per_sponsor'?'disclosed':known.size?'remainder_split':'equal_split';
  shares.push({value,basis});
 }
 if (!shares.length) return null;
 const basis = shares.some(x=>x.basis==='remainder_split')?'remainder_split':shares.some(x=>x.basis==='equal_split')?'equal_split':'disclosed';
 return {...total,value:shares.reduce((s,x)=>s+x.value,0)/100,allocationBasis:basis};
}
function p0SponsorFeeDisclosureCoverage(rows) {
 const deals=[...new Map(rows.filter(r=>r.route==='listed_offering').map(r=>[r.id,r])).values()];
 const disclosed=deals.filter(r=>p0ComparableSponsorFee(r,r.sponsorFee?.currency));
 return {total:deals.length,reported:disclosed.length};
}
function p0SponsorFeeBenchmark(rows,currency='HKD',institution=null) {
 const normalized=currency==='USD-equivalent';
 const shown=normalized?'USD':currency;
 const samples=[...new Map(rows.map(r=>[r.id,r])).values()].map(r=>{
  const native=normalized?r.sponsorFee?.currency:currency;
  const fee=institution?p0SponsorFeeByInstitution(r,native,institution):p0ComparableSponsorFee(r,native);
  if(!fee||!normalized)return fee;
  const rate=FEE_FX_TO_HKD[fee.currency];
  return rate ? {...fee,value:fee.value*rate/USD_HKD_PEG,currency:'USD'} : null;
 }).filter(Boolean);
 const values=samples.map(f=>f.value).sort((a,b)=>a-b),n=values.length;
 const statistic=n>=3?'median':n===2?'range':n===1?'single':'none';
 const label={median:'中位',range:'区间',single:'单笔',none:''}[statistic];
 const mid=n?(values[Math.floor((n-1)/2)]+values[Math.floor(n/2)])/2:null;
 const amount=n>=3?formatChineseUnitAmount(mid,shown):n===2?`${formatChineseUnitAmount(values[0],shown)}–${formatChineseUnitAmount(values[1],shown).replace(shown+' ','')}`:n===1?formatChineseUnitAmount(values[0],shown):'—';
 const compact=`${label?label+' ':''}${amount}`;
 return {currency:shown,scope:institution?'institution':'engagement',count:n,total:n?values.reduce((a,b)=>a+b,0):null,splitCount:samples.filter(x=>x.allocationBasis&&x.allocationBasis!=='disclosed').length,statistic,median:mid,samples,compact,text:`${compact} · n=${n}`};
}
let sharedSponsorPayloadPromise = null;
const YS_HTTP_CACHE_NAME = "yingsight-http-v1";
async function readFastSponsorCache() {
  if (typeof caches === "undefined") return null;
  try {
    const cache = await caches.open(YS_HTTP_CACHE_NAME);
    const hit = await cache.match("data/sponsor_leaderboard_demo.json");
    if (!hit || !hit.ok) return null;
    return await hit.json();
  } catch {
    return null;
  }
}
function writeFastSponsorCache(responseClone) {
  if (typeof caches === "undefined" || !responseClone) return;
  caches.open(YS_HTTP_CACHE_NAME).then(cache => cache.put("data/sponsor_leaderboard_demo.json", responseClone)).catch(() => {});
}
if (typeof window !== "undefined") {
  window.__yingsightLoadSponsorPayload = function loadSharedSponsorPayload(force = false) {
    if (!force && sharedSponsorPayloadPromise) return sharedSponsorPayloadPromise;
    if (!force && window.SPONSOR_LEADERBOARD_DEMO_DATA) {
      sharedSponsorPayloadPromise = Promise.resolve(window.SPONSOR_LEADERBOARD_DEMO_DATA);
      return sharedSponsorPayloadPromise;
    }
    const earlySponsor = !force && window.__ysEarlyJson?.["data/sponsor_leaderboard_demo.json"];
    if (earlySponsor) delete window.__ysEarlyJson["data/sponsor_leaderboard_demo.json"];
    const fetchNetwork = () => (earlySponsor || fetch("data/sponsor_leaderboard_demo.json", { cache: "no-cache" }).then(response => {
      if (!response.ok) throw new Error(`Sponsor metadata HTTP ${response.status}`);
      try { writeFastSponsorCache(response.clone()); } catch {}
      return response.json();
    }));
    if (force) {
      sharedSponsorPayloadPromise = fetchNetwork().catch(err => {
        sharedSponsorPayloadPromise = null;
        throw err;
      });
      return sharedSponsorPayloadPromise;
    }
    sharedSponsorPayloadPromise = readFastSponsorCache().then(cached => {
      const expectedSrc = state.data?.meta?.generatedAt || "";
      if (cached && Array.isArray(cached.firms) && Array.isArray(cached.projectFacts)
          && (!expectedSrc || cached.meta?.sourceGeneratedAt === expectedSrc)) {
        const prevStamp = `${cached.meta?.generatedAt || ""}|${cached.meta?.sourceGeneratedAt || ""}|${cached.projectFacts.length}`;
        const runBg = () => fetchNetwork().then(fresh => {
          const nextStamp = `${fresh?.meta?.generatedAt || ""}|${fresh?.meta?.sourceGeneratedAt || ""}|${fresh?.projectFacts?.length || 0}`;
          if (fresh && nextStamp !== prevStamp) {
            sharedSponsorPayloadPromise = Promise.resolve(fresh);
            window.dispatchEvent(new CustomEvent("yingsight:sponsor-fresh", { detail: fresh }));
          }
        }).catch(() => {});
        if (typeof requestIdleCallback === "function") requestIdleCallback(runBg, { timeout: 5000 });
        else setTimeout(runBg, 1800);
        return cached;
      }
      return fetchNetwork();
    }).catch(err => {
      sharedSponsorPayloadPromise = null;
      throw err;
    });
    return sharedSponsorPayloadPromise;
  };
}
let feeSponsorFirms=null,feeSponsorFirmsLoad=null;
function loadFeeSponsorFirms() {
 if(feeSponsorFirms||feeSponsorFirmsLoad||typeof fetch!=='function'||state.view!=='fees')return;
 const loader=typeof window!=='undefined'&&typeof window.__yingsightLoadSponsorPayload==='function'
  ? window.__yingsightLoadSponsorPayload()
  : fetch('data/sponsor_leaderboard_demo.json',{cache:'no-cache'}).then(response=>{if(!response.ok)throw new Error(`Sponsor metadata HTTP ${response.status}`);return response.json();});
 feeSponsorFirmsLoad=loader.then(payload=>{
  if(state.data?.meta?.generatedAt&&payload.meta?.sourceGeneratedAt!==state.data?.meta?.generatedAt||!Array.isArray(payload.firms))throw new Error('Sponsor metadata snapshot mismatch');
  feeSponsorFirms=payload.firms.map(f=>f.sponsorNature==='GHW参股34%'||f.sponsorId==='raw-silver-nile-global-investments-limited'?{...f,sponsorNature:'港资'}:f);
  if(state.view==='fees'){renderedViewSig.fees='';renderFeeScaleCurvePanel(eligibleFeeRoster());}
 }).catch(error=>{feeSponsorFirmsLoad=null;console.warn('Fee sponsor grouping unavailable:',error.message);});
}
function p0FeeSponsorCamps(rows,firms=feeSponsorFirms||[]) {
 const natures=new Map(firms.map(f=>[f.sponsorId,f.sponsorNature]));
 const camps=[{key:'cn',label:'全中资',rows:[]},{key:'mixed',label:'中资＋外资',rows:[]},{key:'foreign',label:'全外资',rows:[]},{key:'other',label:'港资／其他组合',rows:[]}];
 for(const row of rows){
  const values=(row.institutions||[]).map(i=>natures.get(i.sponsorId));
  const key=values.length&&values.every(v=>v==='中资')?'cn':values.length&&values.every(v=>v==='外资')?'foreign':values.includes('中资')&&values.includes('外资')&&values.every(v=>v==='中资'||v==='外资')?'mixed':'other';
  camps.find(c=>c.key===key).rows.push(row);
 }
 return camps;
}

function renderFeeBenchmarkStrip(all) {
 const el=document.getElementById('feeBenchmarkStrip');if(!el)return;
 if(state.feePhase==='other'){el.hidden=true;el.innerHTML='';return;}
 const baseCriteria={...feeRosterCriteria(),sizeBand:'all',min:'',max:''};
 if(state.feePhase==='bookbuilding'){
  const live=filterFeeRoster(all,baseCriteria);
  const lowSum=live.reduce((s,r)=>s+Number(r.gross?.lowHkd||0),0);
  const highSum=live.reduce((s,r)=>s+Number(r.gross?.highHkd||0),0);
  const relaunchN=live.filter(r=>r.isRelaunch).length;
  const plannedStats=p0EffectiveCommissionStats(live,'offered');
  el.hidden=false;
  el.innerHTML=`<div class="stat-cell"><span class="stat-label">正在招股 / 待挂牌新股</span><strong class="stat-val col-num">${live.length} 宗</strong><small class="stat-sub">${relaunchN?`含搁置调价重启 ${relaunchN} 宗（03275 微亿智造）`:'已刊发全球发售招股章程'}</small></div>
   <div class="stat-cell"><span class="stat-label">合计拟募资区间（绿鞋前）</span><strong class="stat-val col-num">HKD ${offeringNumber(lowSum/1e8,2)}–${offeringNumber(highSum/1e8,2)}亿</strong><small class="stat-sub">按招股章程指导价区间计算</small></div>
   <div class="stat-cell"><span class="stat-label">约定有效承销费率</span><strong class="stat-val col-num">固定 ${plannedStats.effectiveFixedBps===null?'—':feePercent(plannedStats.effectiveFixedBps)} · 上限 ${plannedStats.effectiveUpperBps===null?'—':feePercent(plannedStats.effectiveUpperBps)}</strong><small class="stat-sub">按拟募资上限加权 · 固定 ${plannedStats.fixedN}/${live.length} 宗 · 上限 ${plannedStats.upperN}/${live.length} 宗</small></div>`;
  return;
 }
 if(state.feePhase==='paused'){
  const paused=filterFeeRoster(all,baseCriteria);
  const pst=p0EffectiveCommissionStats(paused,'offered');
  el.hidden=false;
  el.innerHTML=`<div class="stat-cell"><span class="stat-label">搁置发售轮次</span><strong class="stat-val col-num">${paused.length} 宗</strong><small class="stat-sub">延期发售或本轮不进行 · 招股条款与基石档案</small></div>
   <div class="stat-cell"><span class="stat-label">约定有效固定佣金率</span><strong class="stat-val col-num">${pst.effectiveFixedBps!==null?feePercent(pst.effectiveFixedBps):'—'}</strong><small class="stat-sub">有效合计上限 ${pst.effectiveUpperBps!==null?feePercent(pst.effectiveUpperBps):'—'} · 按拟募上限加权</small></div>
   <button type="button" class="stat-cell is-clickable" data-jump-view="pausedOfferings"><span class="stat-label">专题对比工作台</span><strong class="stat-val">5 宗并排拆解 →</strong><small class="stat-sub">机制 B 占比 · 基石名单 · 承销团矩阵</small></button>`;
  return;
 }
 const pool=filterFeeRoster(all,baseCriteria),basis=state.shoeBasis||'offered';
 const tiers=[
  {key:'all',label:'全部已定价',filter:()=>true},
  {key:'under500',label:'<5 亿港元',filter:r=>{const a=p0FeeAmount(r,basis);return a!==null&&a<=500e6;}},
  {key:'600_900',label:'6–9 亿港元',filter:r=>{const a=p0FeeAmount(r,basis);return a!==null&&a>=600e6&&a<=900e6;}},
  {key:'over2000',label:'>20 亿港元',filter:r=>{const a=p0FeeAmount(r,basis);return a!==null&&a>=2000e6;}}
 ];
 el.hidden=false;
 el.innerHTML=tiers.map(t=>{
  const subset=pool.filter(t.filter);
  const st=p0EffectiveCommissionStats(subset,basis);
  const sponsorBenchmark=p0SponsorFeeBenchmark(subset,'USD-equivalent',state.feeInstitution==='all'?null:state.feeInstitution);
  const feeCoverage = state.feeInstitution==='all' ? p0SponsorFeeDisclosureCoverage(subset) : null;
  const coverageText = feeCoverage?.total && feeCoverage.reported!==feeCoverage.total ? ` · 已披露 ${feeCoverage.reported}/${feeCoverage.total} 宗` : '';
  const active=(t.key==='all'&&state.sizeBand==='all'&&!state.feeMin&&!state.feeMax)||(t.key!=='all'&&state.sizeBand===t.key&&!state.feeMin&&!state.feeMax);
  const subVolume=st.fixedN?`佣金 ${formatChineseUnitAmount(st.fixedComm,'HKD')} / 发售额 ${formatChineseUnitAmount(st.fixedGross,'HKD')}`:(st.grossN?`发售总额 ${formatChineseUnitAmount(st.totalGross,'HKD')}`:'—');
  return `<button type="button" class="stat-cell is-clickable fee-tier-card${active?' is-active':''}" data-fee-tier="${t.key}" aria-pressed="${active}" title="有效佣金率 = 该档位所有项目佣金总和 ÷ 发行规模总和"><span class="stat-label">${t.label} <em>${subset.length} 宗</em></span><strong class="stat-val col-num">${st.effectiveFixedBps!==null?feePercent(st.effectiveFixedBps):'—'} <small>有效固定 · 上限 ${st.effectiveUpperBps!==null?feePercent(st.effectiveUpperBps):'—'}</small></strong><small class="stat-sub">${escapeHtml(subVolume)}${st.fixedN!==subset.length?` · 固定佣金 ${st.fixedN}/${subset.length} 宗`:''}${escapeHtml(coverageText)} · ${sponsorBenchmark.scope==='institution'?'归属':'整单'}保荐费（折合 USD） ${escapeHtml(sponsorBenchmark.text)}</small></button>`;
 }).join('');
}

let feeCurveExpanded = null;
let lastFeeCurvePts = [];
const FEE_CURVE_STAGE = { W: 620, H: 228 };

function renderFeeScaleCurvePanel(all, rows = null) {
 const panel = document.getElementById("feeScaleCurvePanel");
 if (!panel) return;
 if (panel.innerHTML && typeof panel.open === "boolean") feeCurveExpanded = panel.open;
 if (state.feePhase !== "listed") {
  panel.hidden = true;
  panel.innerHTML = "";
  lastFeeCurvePts = [];
  return;
 }
 loadFeeSponsorFirms();
 const currency = 'USD-equivalent';
 const basis = state.shoeBasis || "offered";
 const listed = all.filter(r => r.route === "listed_offering");
 const activeRows = Array.isArray(rows) ? rows : filterFeeRoster(all, feeRosterCriteria());
 const matchedIds = new Set(activeRows.map(r => r.id));
 const hasInstFilter = state.feeInstitution !== "all";
 const hasActiveFilter = Boolean(
  hasInstFilter ||
  state.feeSponsorRole !== "all" ||
  state.sizeBand !== "all" ||
  state.feeMin !== "" ||
  state.feeMax !== "" ||
  state.feeIndustry !== "all" ||
  state.feeCurrency !== "all" ||
  state.feeType !== "all" ||
  String(state.feeQuery || "").trim() !== "" ||
  state.feeDateFrom !== "" ||
  state.feeDateTo !== ""
 );
 const activeInstName = hasInstFilter ? feeInstitutionLabel(state.feeInstitution, all) : "";
 const W = FEE_CURVE_STAGE.W, H = FEE_CURVE_STAGE.H, padL = 44, padR = 16, padT = 18, padB = 34;
 const minLog = Math.log10(80), maxLog = Math.log10(60000);
 const rawPts = listed.map(r => {
  const {gross,fixedComm} = p0DealCommissionAmounts(r, basis);
  if (!Number.isFinite(gross) || gross <= 0 || !Number.isFinite(fixedComm)) return null;
  const matched = matchedIds.has(r.id);
  const instRole = hasInstFilter ? feeSponsorRoleForRow(r, state.feeInstitution) : (r.institutions.length === 1 ? "sole" : "joint");
  return { r, grossM: gross / 1e6, gross, fixedPct: fixedComm / gross * 100, matched, instRole };
 }).filter(Boolean);
 if (!rawPts.length) {
  panel.hidden = true;
  panel.innerHTML = "";
  lastFeeCurvePts = [];
  return;
 }
 const maxPct = Math.max(4.2, Math.min(6, Math.ceil(Math.max(...rawPts.map(p => p.fixedPct)) * 2) / 2));
 const xOf = m => padL + (Math.min(maxLog, Math.max(minLog, Math.log10(m))) - minLog) / (maxLog - minLog) * (W - padL - padR);
 const yOf = pct => padT + (1 - Math.min(maxPct, Math.max(0, pct)) / maxPct) * (H - padT - padB);
 const pts = rawPts.map(p => ({ ...p, cx: xOf(p.grossM), cy: yOf(p.fixedPct) }));
 lastFeeCurvePts = pts;
 const xTicks = [[100, "1亿"], [300, "3亿"], [1000, "10亿"], [3000, "30亿"], [10000, "100亿"], [50000, "500亿"]];
 const yTicks = [0, 1, 2, 3, 4].filter(t => t <= maxPct + 0.01);
 const bandDefs = [
  { mid: 280, list: pts.filter(p => p.grossM < 500) },
  { mid: 720, list: pts.filter(p => p.grossM >= 500 && p.grossM < 1000) },
  { mid: 1600, list: pts.filter(p => p.grossM >= 1000 && p.grossM < 2500) },
  { mid: 6500, list: pts.filter(p => p.grossM >= 2500) }
 ];
 const bandEffPct = list => {
  const st = p0EffectiveCommissionStats(list.map(p => p.r), basis);
  return st.effectiveFixedBps !== null ? st.effectiveFixedBps / 100 : null;
 };
 const trendPts = bandDefs.filter(b => b.list.length >= 3).map(b => {
  const ep = bandEffPct(b.list);
  return ep !== null ? `${xOf(b.mid).toFixed(1)},${yOf(ep).toFixed(1)}` : "";
 }).filter(Boolean);
 const gridSvg = yTicks.map(t => `<line class="fee-curve-grid" x1="${padL}" x2="${W - padR}" y1="${yOf(t).toFixed(1)}" y2="${yOf(t).toFixed(1)}" /><text class="fee-curve-axis-label" x="${padL - 7}" y="${(yOf(t) + 3.5).toFixed(1)}" text-anchor="end">${t}%</text>`).join("")
  + xTicks.map(([v, label]) => `<line class="fee-curve-grid is-x" x1="${xOf(v).toFixed(1)}" x2="${xOf(v).toFixed(1)}" y1="${padT}" y2="${H - padB}" /><text class="fee-curve-axis-label" x="${xOf(v).toFixed(1)}" y="${H - 12}" text-anchor="middle">${label}</text>`).join("");
 const trendSvg = trendPts.length >= 2 ? `<polyline class="fee-curve-trend${hasActiveFilter ? " is-backdrop" : ""}" points="${trendPts.join(" ")}" fill="none" />` : "";

 const litPts = hasActiveFilter ? pts.filter(p => p.matched) : pts;
 const dimPts = hasActiveFilter ? pts.filter(p => !p.matched) : [];

 const buildDotAria = p => {
  const roleNote = hasInstFilter && p.instRole !== "none"
   ? ` · ${activeInstName}：${feeSponsorRoleLabel(p.instRole)}`
   : ` · ${p.r.institutions.length === 1 ? "独家保荐" : `联席保荐(${p.r.institutions[0]?.displayName || ""}牵头)`}`;
  return `${p.r.name} (${p.r.code}.HK)${roleNote} · 募资 ${formatChineseUnitAmount(p.gross, "HKD")} · 固定佣金 ${feePercent(p.fixedPct*100)}`;
 };

 let dotsSvg = "";
 let subGuideSvg = "";
 if (!hasActiveFilter) {
  dotsSvg = pts.map(p => {
   const cx = p.cx.toFixed(1), cy = p.cy.toFixed(1);
   return `<circle class="fee-curve-dot ${p.r.isAH ? "is-ah" : "is-nonah"}" cx="${cx}" cy="${cy}" r="4.3" data-fee-dot-round="${escapeHtml(p.r.id)}" tabindex="0" role="button" aria-label="${escapeHtml(buildDotAria(p))}"></circle>`;
  }).join("");
 } else {
  const backdropSvg = dimPts.map(p => {
   const cx = p.cx.toFixed(1), cy = p.cy.toFixed(1);
   return `<circle class="fee-curve-dot is-dimmed ${p.r.isAH ? "is-ah" : "is-nonah"}" cx="${cx}" cy="${cy}" r="3.3" data-fee-dot-round="${escapeHtml(p.r.id)}" tabindex="-1" aria-label="${escapeHtml(buildDotAria(p))}"></circle>`;
  }).join("");
  const litEff = p0EffectiveCommissionStats(activeRows, basis);
  if (litPts.length >= 1 && litEff.effectiveFixedBps !== null) {
   const effPct = litEff.effectiveFixedBps / 100;
   const my = yOf(effPct);
   const lblY = my > padT + 15 ? (my - 5).toFixed(1) : (my + 12).toFixed(1);
   subGuideSvg = `<g class="fee-curve-sub-guide" pointer-events="none"><line class="fee-curve-sub-median" x1="${padL}" x2="${W - padR}" y1="${my.toFixed(1)}" y2="${my.toFixed(1)}" /><text class="fee-curve-sub-label" x="${W - padR - 2}" y="${lblY}" text-anchor="end">有效佣金率 ${effPct.toFixed(2)}%</text></g>`;
  }
  const activeSvg = litPts.map(p => {
   const cx = p.cx.toFixed(1), cy = p.cy.toFixed(1);
   const roleCls = hasInstFilter
    ? (p.instRole === "sole" ? "is-role-sole" : p.instRole === "joint_lead" ? "is-role-lead" : "is-role-co")
    : (p.r.isAH ? "is-ah" : "is-nonah");
   return `<g class="fee-dot-lit-group"><circle class="fee-curve-halo ${roleCls}" cx="${cx}" cy="${cy}" r="8.4" pointer-events="none" /><circle class="fee-curve-dot is-highlighted ${roleCls}" cx="${cx}" cy="${cy}" r="5.5" data-fee-dot-round="${escapeHtml(p.r.id)}" tabindex="0" role="button" aria-label="${escapeHtml(buildDotAria(p))}"></circle></g>`;
  }).join("");
  dotsSvg = `<g class="fee-dots-backdrop">${backdropSvg}</g>${subGuideSvg}<g class="fee-dots-active">${activeSvg}</g>`;
 }

 let legendHtml = "";
 if (!hasActiveFilter) {
  const ahCount = pts.filter(p => p.r.isAH).length;
  const nonAhCount = pts.length - ahCount;
  legendHtml = `<span><i class="is-ah"></i>A+H (${ahCount})</span>
   <span><i class="is-nonah"></i>H股 / 红筹 (${nonAhCount})</span>
   <span><i class="is-trend"></i>分档有效佣金率</span>`;
 } else if (hasInstFilter) {
  const litSole = litPts.filter(p => p.instRole === "sole").length;
  const litLead = litPts.filter(p => p.instRole === "joint_lead").length;
  const litCo = litPts.filter(p => p.instRole === "joint_co").length;
  legendHtml = `<span><i class="is-role-sole"></i>独家保荐 (${litSole})</span>
   <span><i class="is-role-lead"></i>牵头联席 (${litLead})</span>
   <span><i class="is-role-co"></i>非牵头联席 (${litCo})</span>
   <span><i class="is-dimmed-dot"></i>其他市场样本 (${dimPts.length})</span>
   <span><i class="is-trend is-dashed"></i>市场分档基准</span>`;
 } else {
  const litAh = litPts.filter(p => p.r.isAH).length;
  const litNonAh = litPts.length - litAh;
  legendHtml = `<span><i class="is-ah"></i>命中 A+H (${litAh})</span>
   <span><i class="is-nonah"></i>命中 H股/红筹 (${litNonAh})</span>
   <span><i class="is-dimmed-dot"></i>其他市场样本 (${dimPts.length})</span>
   <span><i class="is-trend is-dashed"></i>市场分档基准</span>`;
 }

 const renderBreakdownRow = (label, subset, opts = {}) => {
  const { roleKey = "", campKey = "", dotCls = "" } = opts;
  const st = p0EffectiveCommissionStats(subset, basis);
  const effFix = st.effectiveFixedBps;
  const barW = effFix != null ? Math.min(100, Math.max(8, effFix / 320 * 100)) : 0;
  const sponsorBenchmark = p0SponsorFeeBenchmark(subset, currency, roleKey ? state.feeInstitution : null);
  const isRoleActive = Boolean(roleKey && state.feeSponsorRole === roleKey);
  const rowAttrs = [
   campKey ? `data-fee-camp="${escapeHtml(campKey)}"` : "",
   roleKey ? `data-fee-role="${escapeHtml(roleKey)}" tabindex="0" role="button" aria-pressed="${isRoleActive}"` : "",
   `class="fee-camp-row${roleKey ? " is-clickable" : ""}${isRoleActive ? " is-active" : ""}${roleKey && !subset.length ? " is-zero" : ""}"`
  ].filter(Boolean).join(" ");
  return `<tr ${rowAttrs}>
   <th scope="row"><div class="fee-camp-row-title">${dotCls ? `<i class="fee-camp-dot ${dotCls}"></i>` : ""}<strong>${escapeHtml(label)}</strong></div><small>${subset.length} 宗 · 总募资 ${st.grossN ? formatChineseUnitAmount(st.totalGross, "HKD") : "—"}</small></th>
   <td class="col-num"><div class="fee-camp-bar-cell"><strong>${effFix != null ? feePercent(effFix) : "—"}</strong>${st.fixedN ? `<small class="fee-camp-comm-sub">佣金 ${escapeHtml(formatChineseUnitAmount(st.fixedComm, "HKD"))}</small>` : ""}<span class="fee-camp-bar" aria-hidden="true"><i class="${dotCls}" style="width:${barW.toFixed(1)}%"></i></span></div></td>
   <td class="col-num"><span class="fee-camp-sp">${escapeHtml(sponsorBenchmark.compact)}</span><small class="fee-camp-sample">${sponsorBenchmark.count} / ${subset.length} 宗</small></td>
  </tr>`;
 };

 let rightPanelTitle = "";
 let rightHeadCol = "";
 let campTbodyHtml = "";
 if (hasInstFilter) {
  const instBaseCriteria = { ...feeRosterCriteria(), sponsorRole: "all" };
  const instPool = filterFeeRoster(all, instBaseCriteria);
  const soleRows = instPool.filter(r => feeSponsorRoleForRow(r, state.feeInstitution) === "sole");
  const leadRows = instPool.filter(r => feeSponsorRoleForRow(r, state.feeInstitution) === "joint_lead");
  const coRows = instPool.filter(r => feeSponsorRoleForRow(r, state.feeInstitution) === "joint_co");
  rightPanelTitle = `${activeInstName || "已选机构"} · 保荐角色 · 折合 USD`;
  rightHeadCol = "机构角色 / 总募资";
  campTbodyHtml = [
   renderBreakdownRow("独家保荐", soleRows, { roleKey: "sole", dotCls: "is-role-sole" }),
   renderBreakdownRow("牵头联席（首位）", leadRows, { roleKey: "joint_lead", dotCls: "is-role-lead" }),
   renderBreakdownRow("非牵头联席", coRows, { roleKey: "joint_co", dotCls: "is-role-co" }),
   renderBreakdownRow("该机构合计", instPool, { roleKey: "all" })
  ].join("");
 } else {
  const camps = p0FeeSponsorCamps(activeRows.filter(r => r.route === 'listed_offering'));
  rightPanelTitle = `保荐阵营 · 折合 USD`;
  rightHeadCol = "保荐阵营 / 总募资";
  campTbodyHtml = feeSponsorFirms
   ? camps.map(c => renderBreakdownRow(c.label, c.rows, { campKey: c.key })).join("")
   : '<tr><td colspan="3">机构分类待载入</td></tr>';
 }

 const filterSummaryTags = [];
 if (activeInstName) filterSummaryTags.push(activeInstName);
 if (state.feeSponsorRole !== "all") filterSummaryTags.push(feeSponsorRoleLabel(state.feeSponsorRole));
 if (state.sizeBand !== "all") filterSummaryTags.push(({ under500: "<5亿", "600_900": "6–9亿", over2000: ">20亿" })[state.sizeBand] || state.sizeBand);
 if (state.feeType !== "all") filterSummaryTags.push(({ h_share: "H股", a_h: "A+H", red_chip: "红筹" })[state.feeType] || state.feeType);
 if (state.feeIndustry !== "all") filterSummaryTags.push(state.feeIndustry);
 if (String(state.feeQuery || "").trim()) filterSummaryTags.push(`“${String(state.feeQuery).trim()}”`);
 const unplottedMatched = Math.max(0, activeRows.length - litPts.length);
 const summaryMeta = hasActiveFilter
  ? `点亮 ${litPts.length} / ${pts.length} 宗散点${filterSummaryTags.length ? `（${escapeHtml(filterSummaryTags.join(" · "))}）` : ""}${unplottedMatched ? ` · 另 ${unplottedMatched} 宗未纳入固定费率比较` : ""}`
  : `固定佣金散点 ${pts.length} / ${listed.length} 宗${unplottedMatched ? ` · 另 ${unplottedMatched} 宗未纳入固定费率比较` : ''}`;

 const isOpen = feeCurveExpanded ?? (hasActiveFilter || !window.matchMedia?.("(max-width: 767px)").matches);
 panel.hidden = false;
 panel.open = Boolean(isOpen);
 panel.classList.toggle("is-filtered", hasActiveFilter);
 panel.innerHTML = `<summary><span>${hasInstFilter ? `2026 新股规模—费率分布 · ${escapeHtml(activeInstName)} 高亮对照` : "2026 新股规模—费率实证分布与有效佣金率对照"}</span><small class="col-num">${summaryMeta}</small></summary>
  <div class="fee-curve-body">
   <div class="fee-curve-chart-wrap" id="feeCurveChartWrap">
    <div class="fee-curve-legend">${legendHtml}</div>
    <svg class="fee-curve-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2026 港股新股发行规模与固定承销佣金率散点分布">${gridSvg}${trendSvg}${dotsSvg}</svg>
    <div class="fee-dot-popover" id="feeDotPopover" role="tooltip" hidden></div>
   </div>
   <div class="fee-camp-panel">
    <h4>${escapeHtml(rightPanelTitle)}</h4>
    <table class="fee-camp-table">
     <thead><tr><th scope="col">${escapeHtml(rightHeadCol)}</th><th scope="col" class="col-num">有效佣金率 (Σ佣/Σ募)</th><th scope="col" class="col-num">${hasInstFilter?'归属':'整单'}保荐费</th></tr></thead>
     <tbody>${campTbodyHtml}</tbody>
    </table>
   </div>
  </div>`;
}

function showFeeDotPopover(dotEl, pinned = false) {
 const pop = document.getElementById("feeDotPopover");
 const wrap = document.getElementById("feeCurveChartWrap");
 const svg = wrap?.querySelector?.(".fee-curve-svg");
 if (!pop || !wrap || !svg || !dotEl) return;
 const roundId = dotEl.dataset?.feeDotRound || dotEl.getAttribute?.("data-fee-dot-round");
 const pt = lastFeeCurvePts.find(p => p.r.id === roundId);
 if (!pt) return;
 const r = pt.r;
 const basis = state.shoeBasis || "offered";
 const dc = p0DealCommissionAmounts(r, basis);
 const sp = p0EffectiveSponsorFee(r);
 const typeLabel = r.isAH ? "A+H" : r.issuerType === "h_share" ? "H股" : "红筹/其他";
 const instHtml = (r.institutions || []).map((inst, idx) => {
  const roleTxt = r.institutions.length === 1 ? "独家" : idx === 0 ? "牵头" : "联席";
  const isAct = feeInstMatches(inst, state.feeInstitution);
  return `<span class="fdp-inst${isAct ? " is-active" : ""}">${escapeHtml(inst.displayName)}<em>${roleTxt}</em></span>`;
 }).join("");
 const coLocated = lastFeeCurvePts.filter(o => o.r.id !== r.id && Math.hypot(o.cx - pt.cx, o.cy - pt.cy) < 5.5);
 const overlapNote = coLocated.length
  ? `<div class="fdp-overlap">同坐标邻近：${coLocated.slice(0, 3).map(o => `${escapeHtml(o.r.name)} (${o.r.code})`).join(" · ")}${coLocated.length > 3 ? ` 等${coLocated.length}宗` : ""}</div>`
  : "";
 const spText = sp && sp.value != null ? formatChineseUnitAmount(sp.value, sp.currency, Boolean(sp.approximate)) : "未单列";
 const econTotalStr = dc.totalEconHkd !== null ? formatChineseUnitAmount(dc.totalEconHkd, "HKD") : "—";
 const econPerStr = dc.perSponsorEconHkd !== null && dc.sponsorCount > 1 ? ` · 平分 ${formatChineseUnitAmount(dc.perSponsorEconHkd, "HKD")}/家` : "";
 pop.classList.toggle("is-pinned", Boolean(pinned));
 pop.dataset.pinnedRound = pinned ? r.id : "";
 pop.innerHTML = `<div class="fdp-head"><div><strong>${escapeHtml(r.name)}</strong> <span class="mono-code">${r.code}.HK</span></div><span class="fdp-badge">${typeLabel} · ${r.listingDate || r.date}</span></div>
  <div class="fdp-sponsors">${instHtml}</div>
  <dl class="fdp-grid">
   <div><dt>发行规模</dt><dd class="col-num">${escapeHtml(formatChineseUnitAmount(pt.gross, "HKD"))}</dd></div>
   <div><dt>固定佣金</dt><dd class="col-num"><strong>${feePercent(pt.fixedPct*100)}</strong>${dc.fixedComm !== null ? ` <em>(${escapeHtml(formatChineseUnitAmount(dc.fixedComm, "HKD"))})</em>` : ""}</dd></div>
   <div><dt>项目总经济</dt><dd class="col-num">${escapeHtml(econTotalStr)}${escapeHtml(econPerStr)}</dd></div>
   <div><dt>上限 / 保荐费</dt><dd class="col-num">${r.upperBps != null ? feePercent(r.upperBps) : "—"} · ${escapeHtml(spText)}</dd></div>
  </dl>
  ${overlapNote}
  ${pinned ? `<button type="button" class="fdp-open-btn" data-round-id="${escapeHtml(r.id)}">查看新股完整档案 →</button>` : `<div class="fdp-foot">点击圆点直达新股档案 →</div>`}`;
 pop.hidden = false;

 const wrapRect = wrap.getBoundingClientRect?.();
 const svgRect = svg.getBoundingClientRect?.();
 if (wrapRect && svgRect && svgRect.width > 0 && svgRect.height > 0) {
  const pxX = (svgRect.left - wrapRect.left) + (pt.cx / FEE_CURVE_STAGE.W) * svgRect.width;
  const pxY = (svgRect.top - wrapRect.top) + (pt.cy / FEE_CURVE_STAGE.H) * svgRect.height;
  const popW = Math.min(296, Math.max(224, wrapRect.width - 16));
  pop.style.width = `${popW}px`;
  const popH = pop.offsetHeight || 176;
  const placeLeft = pt.cx > FEE_CURVE_STAGE.W * 0.54;
  let left = placeLeft ? pxX - popW - 12 : pxX + 12;
  left = Math.max(6, Math.min(wrapRect.width - popW - 6, left));
  let top = pxY > wrapRect.height * 0.58 ? pxY - popH - 8 : pxY - 36;
  top = Math.max(6, Math.min(Math.max(6, wrapRect.height - popH - 6), top));
  pop.style.left = `${left.toFixed(0)}px`;
  pop.style.top = `${top.toFixed(0)}px`;
 }
}

function hideFeeDotPopover(force = false) {
 const pop = document.getElementById("feeDotPopover");
 if (!pop) return;
 if (!force && pop.classList.contains("is-pinned")) return;
 pop.hidden = true;
 pop.classList.remove("is-pinned");
}

function renderFeeDealRankLane(all, rows) {
 const lane = document.getElementById("feeDealRankLane");
 if (!lane) return;
 if (state.feePhase !== "listed" || !rows.length) {
  lane.hidden = true;
  lane.innerHTML = "";
  return;
 }
 const basis = state.shoeBasis || "offered";
 const metric = state.feeEconMetric === "estComm" ? "estComm" : "totalEcon";
 const split = state.feeEconSplit === "per_sponsor" ? "per_sponsor" : "total";
 const scored = rows.map(r => {
  const dc = p0DealCommissionAmounts(r, basis);
  const val = metric === "estComm"
   ? (split === "per_sponsor" ? dc.perSponsorCommHkd : dc.fixedComm)
   : (split === "per_sponsor" ? dc.perSponsorEconHkd : dc.totalEconHkd);
  return val !== null && Number.isFinite(val) && val > 0 ? { r, dc, val } : null;
 }).filter(Boolean).sort((a, b) => b.val - a.val || a.r.code.localeCompare(b.r.code));

 if (!scored.length) {
  lane.hidden = true;
  lane.innerHTML = "";
  return;
 }
 const top5 = scored.slice(0, 5);
 const maxVal = top5[0].val || 1;
 const activeInstName = state.feeInstitution !== "all" ? feeInstitutionLabel(state.feeInstitution, all) : "";
 const laneTitle = activeInstName
  ? `${activeInstName}${state.feeSponsorRole !== "all" ? ` · ${feeSponsorRoleLabel(state.feeSponsorRole)}` : ""} · 最赚钱项目 Top ${top5.length}`
  : `项目创收榜 · 最赚钱 IPO Top ${top5.length}`;
 const tableSynced = state.feeSort === metric;

 const cardsHtml = top5.map((item, idx) => {
  const { r, dc, val } = item;
  const pct = Math.max(10, Math.min(100, (val / maxVal) * 100));
  const valStr = `${formatChineseUnitAmount(val, "HKD")}${split === "per_sponsor" ? "/家" : ""}`;
  const spSub = dc.spHkd !== null
   ? `保荐费 ${formatChineseUnitAmount(dc.spHkd, "HKD")}`
   : (dc.spRaw && dc.spRaw.value != null
      ? `保荐费 ${formatChineseUnitAmount(dc.spRaw.value, dc.spRaw.currency, Boolean(dc.spRaw.approximate))}（单/总待核）`
      : (r.feeStates?.sponsor === "undisclosed" ? "未单列保荐费" : "保荐费待核"));
  const subStr = split === "per_sponsor"
   ? (dc.sponsorCount === 1 ? `独家独享 · 估佣 ${formatChineseUnitAmount(dc.fixedComm, "HKD")}` : `整单 ${formatChineseUnitAmount(metric === "estComm" ? dc.fixedComm : dc.totalEconHkd, "HKD")} ÷ ${dc.sponsorCount}家`)
   : (metric === "totalEcon" ? `估佣 ${formatChineseUnitAmount(dc.fixedComm, "HKD")} · ${spSub}` : `募资 ${formatChineseUnitAmount(dc.gross, "HKD")} × ${feePercent(r.fixedBps)}`);
  const spTip = dc.spHkd === null && dc.spRaw && dc.spRaw.value != null
   ? `（招股书已披露保荐费 ${formatChineseUnitAmount(dc.spRaw.value, dc.spRaw.currency, Boolean(dc.spRaw.approximate))}，因联席合计 vs 每家单列口径待核，暂未叠入上方总经济）`
   : "";
  const roleBadge = dc.sponsorCount === 1
   ? `<span class="fel-split-tag is-sole">独家</span>`
   : `<span class="fel-split-tag">${dc.sponsorCount}家联席</span>`;
  return `<button type="button" class="fel-card" data-round-id="${escapeHtml(r.id)}" title="点击查看 ${escapeHtml(r.name)} (${r.code}.HK) 发行档案${escapeHtml(spTip)}">
   <div class="fel-card-top"><span class="fel-rank">#${idx + 1}</span><span class="fel-name">${escapeHtml(r.name)}</span><span class="mono-code">${r.code}</span>${roleBadge}</div>
   <div class="fel-card-val col-num"><strong>${escapeHtml(valStr)}</strong></div>
   <span class="fel-bar" aria-hidden="true"><i style="width:${pct.toFixed(1)}%"></i></span>
   <small class="fel-sub col-num">${escapeHtml(subStr)}</small>
  </button>`;
 }).join("");

 lane.hidden = false;
 lane.innerHTML = `<div class="fel-head">
   <div class="fel-title-group">
    <h4>${escapeHtml(laneTitle)}</h4>
    <span>总经济 = 固定估佣 + 已核实整单保荐费（USD 按 7.80 折算；单/总待核者列示原币）</span>
   </div>
   <div class="fel-controls">
    <div class="segmented-inline" role="group" aria-label="创收口径">
     <button type="button" data-fee-econ-metric="totalEcon" aria-pressed="${metric === "totalEcon"}">总经济</button>
     <button type="button" data-fee-econ-metric="estComm" aria-pressed="${metric === "estComm"}">固定估佣</button>
    </div>
    <div class="segmented-inline" role="group" aria-label="分配口径">
     <button type="button" data-fee-econ-split="total" aria-pressed="${split === "total"}">整单总计</button>
     <button type="button" data-fee-econ-split="per_sponsor" aria-pressed="${split === "per_sponsor"}">保荐人平分</button>
    </div>
    <button type="button" class="fel-sort-sync${tableSynced ? " is-active" : ""}" data-fee-apply-econ-sort aria-pressed="${tableSynced}">${tableSynced ? "列表已按此排序 ↓" : "列表按此排序 ↓"}</button>
   </div>
  </div>
  <div class="fel-grid">${cardsHtml}</div>`;
}

function listingDebutClose(record, round) {
 const date=round?.listingDate, code=round?.code;
 if(!record || round?.route!=="listed_offering" || record.id!==round.issuerId ||
    !/^\d{5}$/.test(code||"") || record.hkexListingStockCode!==code ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date||"") || record.hkexListingDate!==date ||
    (round.prospectusDate && record.hkexProspectusDate!==round.prospectusDate) ||
    round.offered?.currency!=="HKD")return null;
 const validPrice=v=>/^(?:\d+)(?:\.\d+)?$/.test(String(v??"")) && Number.isFinite(Number(v)) && Number(v)>0;
 const priced=q=>q?.priceDate===date && q?.priceCurrency==="HKD" && validPrice(q.price);
 const kinds=new Set(["official_close","unadjusted_vendor_close"]);
 const https=url=>typeof url==="string" && /^https:\/\//i.test(url);
 const direct=record.hkListingSessionClose;
 if(priced(direct)&&kinds.has(direct.priceKind)&&https(direct.sourceUrl))return direct;
 const provenance=record.listingMarketCapProvenance;
 if(provenance?.status!=="verified" || provenance?.policy!=="ah_components_ex_treasury" || provenance?.anchorDate!==date)return null;
 const legs=Array.isArray(provenance.components)?provenance.components.filter(c=>c?.class==="H"&&c.securityCode===code):[];
 if(legs.length!==1)return null;
 const leg=legs[0], evidence=leg.priceEvidence, facts=evidence?.facts;
 if(leg.priceStatus!=="verified" || !priced(leg) || !kinds.has(leg.priceKind) || !https(evidence?.sourceUrl) ||
    facts?.class!=="H" || facts.securityCode!==code || facts.priceDate!==date || facts.priceCurrency!=="HKD" ||
    facts.priceKind!==leg.priceKind || !validPrice(facts.price) || Number(facts.price)!==Number(leg.price))return null;
 return {price:leg.price,priceDate:leg.priceDate,priceCurrency:leg.priceCurrency,priceKind:leg.priceKind,sourceUrl:evidence.sourceUrl};
}

function renderFeeRosterRow(r) {
 const n=p0FeeAmount(r,state.shoeBasis),sponsor=p0SponsorFeeHtml(r,false);
 const isPaused=state.feePhase==='paused',isBook=state.feePhase==='bookbuilding'||r.route==='bookbuilding',isNonOffer=r.route==='transfer'||r.route==='introduction';
 const rec=state.data?.records?.find(x=>x.id===r.issuerId);
 const instCount=(r.institutions||[]).length;
 const names=(r.institutions||[]).map((i,idx)=>{
  const matched=feeInstMatches(i,state.feeInstitution);
  const chip=renderSponsorJumpChip(i.displayName,i.sponsorId,i.legalName);
  const roleTag=instCount===1
   ? `<span class="fee-role-tag is-sole${matched?' is-active':''}">独家</span>`
   : idx===0
    ? `<span class="fee-role-tag is-lead${matched?' is-active':''}">牵头</span>`
    : matched
     ? `<span class="fee-role-tag is-co is-active">非牵头</span>`
     : '';
  return matched?`<span class="fee-inst-match">${chip}${roleTag}</span>`:`${chip}${roleTag}`;
 }).join(' · ');
 const url=p0DossierUrl(r.id);
 const typeLabel=r.isAH?`A+H${rec?.aShareCode?` (${rec.aShareCode})`:''}`:r.issuerType==='h_share'?'H股':r.route==='transfer'?'GEM转主板':r.route==='introduction'?'介绍上市':'红筹/其他';
 const rateCell=k=>isNonOffer?'<span class="data-missing">不适用</span>':p0FeeRate(r,k);
 const spCell=r.route==='transfer'?'<span class="data-missing">不适用</span>':sponsor;
 const mcapBn=Number.isFinite(Number(r.marketCapHkdBn))?Number(r.marketCapHkdBn):(rec?.listingMarketCapSampleEligible&&Number.isFinite(Number(rec.listingMarketCapHkdBn))?Number(rec.listingMarketCapHkdBn):null);
 const closeQ=listingDebutClose(rec,r),offerPrice=Number(r.offered?.price?.value);
 let closeHint='';
 if(closeQ&&Number.isFinite(Number(closeQ.price))&&Number.isFinite(offerPrice)&&offerPrice>0){
  const rawChg=(Number(closeQ.price)/offerPrice-1)*100,chg=Math.abs(rawChg)<0.05?0:rawChg;
  closeHint=`<small class="debut-chg ${chg>0?'is-up':chg<0?'is-down':''}" title="首日收盘 HK$${escapeHtml(closeQ.price)} (${escapeHtml(closeQ.priceDate||'')})">首日 ${chg>0?'+':''}${offeringNumber(chg,1)}%</small>`;
 }
 const mcapTd=isPaused
  ? ''
  : isBook
   ? `<td class="col-num fee-mcap" data-label="拟上市总市值">${Number.isFinite(r.plannedMcapLowBn)&&Number.isFinite(r.plannedMcapHighBn)?`<span>HKD ${(r.plannedMcapLowBn*10).toFixed(1)}–${(r.plannedMcapHighBn*10).toFixed(1)}亿</span>${r.plannedMcapFloorBn?`<small class="relaunch-floor-note">下调底价 ${(r.plannedMcapFloorBn*10).toFixed(1)}亿</small>`:''}`:'<span class="data-missing">—</span>'}</td>`
   : `<td class="col-num fee-mcap" data-label="上市总市值">${mcapBn!==null?`<span title="HKD ${offeringNumber(mcapBn*1e9,0)}">HKD ${rmbYiFormatter.format(mcapBn*10)}亿</span>${closeHint}`:'<span class="data-missing">—</span>'}</td>`;
 let econTd='';
 if(isBook){
  econTd=`<td class="col-num fee-econ-col" data-label="招股价区间"><strong>HK$${escapeHtml(r.priceRangeText||'—')}</strong><small>${r.downwardFloorPrice?`可下调至 HK$${r.downwardFloorPrice}`:`每手${r.lotShares||100}股 · HK$${offeringNumber(r.entryFeeHkd||0,0)}`}</small></td>`;
 }else if(!isPaused){
  if(isNonOffer){
   econTd='<td class="col-num fee-econ-col" data-label="总经济 / 估佣"><span class="data-missing">不适用</span></td>';
  }else{
   const dc=p0DealCommissionAmounts(r,state.shoeBasis);
   const showEstOnly=state.feeSort==='estComm'||state.feeEconMetric==='estComm';
   const perMode=state.feeEconSplit==='per_sponsor';
   const mainVal=showEstOnly?(perMode?dc.perSponsorCommHkd:dc.fixedComm):(perMode?dc.perSponsorEconHkd:dc.totalEconHkd);
   if(mainVal===null){
    econTd=`<td class="col-num fee-econ-col" data-label="总经济 / 估佣">${p0Missing(r.feeStates?.fixed)}</td>`;
   }else{
    const mainTxt=`${formatChineseUnitAmount(mainVal,'HKD')}${perMode?'/家':''}`;
    const subTxt=perMode
     ?(dc.sponsorCount===1?'独家独享':`整单 ${formatChineseUnitAmount(showEstOnly?dc.fixedComm:dc.totalEconHkd,'HKD')} ÷ ${dc.sponsorCount}`)
     :(showEstOnly?(dc.sponsorCount>1?`平分 ${formatChineseUnitAmount(dc.perSponsorCommHkd,'HKD')}/家`:'独家保荐'):`估佣 ${formatChineseUnitAmount(dc.fixedComm,'HKD')}${dc.sponsorCount>1?` · 平分 ${formatChineseUnitAmount(dc.perSponsorEconHkd,'HKD')}`:''}`);
    econTd=`<td class="col-num fee-econ-col" data-label="总经济 / 估佣"><strong>${escapeHtml(mainTxt)}</strong><small>${escapeHtml(subTxt)}</small></td>`;
   }
  }
 }
 const relaunchInfo=RELAUNCH_COMPARISONS[r.code];
 const pausedRelaunchBadge=r.route==='paused_offer'&&relaunchInfo
  ? `<button type="button" class="relaunch-jump-pill" data-jump-relaunch="${escapeHtml(relaunchInfo.liveRoundId)}">已于 11-23 调价重启招股 ↗</button>`
  : '';
 const subDate=isBook
  ? `<span class="bookbuilding-state-tag${r.isRelaunch?' is-relaunch':''}">${escapeHtml(r.statusLabel)}</span><small>${escapeHtml(r.subStatusLabel||'')}</small>`
  : r.route==='paused_offer'
   ? `<span class="paused-state-tag">${escapeHtml(r.statusLabel)}</span>${pausedRelaunchBadge}`
   : `<small>${p0ShoeLabel(r)}</small>`;
 return `<tr data-fee-round="${escapeHtml(r.id)}" tabindex="0" class="fee-clickable-row${state.feeRoundId===r.id?' is-selected':''}"><th scope="row"><div class="fee-company-choice"><a class="fee-company" href="${escapeHtml(url)}" data-round-id="${escapeHtml(r.id)}">${escapeHtml(r.name)}</a>${p0FeeCompareButton(r)}</div><small class="fee-roster-meta"><span class="mono-code">${r.code}</span> · ${typeLabel}${names?' · ':''}<span class="institution-label">${names}</span></small></th><td class="fee-date" data-label="${isBook?'招股日 / 进度':r.route==='paused_offer'?'公告日':'挂牌日'}"><span class="date-val">${r.noticeDate||r.date}</span>${subDate}</td><td class="col-num fee-gross" data-label="${isBook||r.route==='paused_offer'?'计划发售 (HKD百万)':'规模 (HKD百万)'}" title="${n===null?'':`HKD ${offeringNumber(n,2)}`}">${isNonOffer?'<span class="data-missing">无公开发售</span>':`<span>${feeRosterGross(r)}</span>`}</td>${econTd}<td class="col-num" data-label="固定佣金">${rateCell('fixed')}</td><td class="col-num" data-label="酌情上限">${rateCell('extra')}</td><td class="col-num fee-upper" data-label="合计上限">${rateCell('upper')}</td><td class="col-num fee-sponsor-amount" data-label="保荐费">${spCell}</td>${mcapTd}</tr>`;
}

function renderFeeRosterSelection(row) {
  const root=document.getElementById("feeSelection");
  if (!row) {root.innerHTML="";return;}
  const exact=eligibleOfferingFees().find(f=>f.roundId===row.id);
  const d=eligibleOfferingDossiers().find(d=>d.roundId===row.id);
  const sp=p0EffectiveSponsorFee(row);
  const links=new Map();
  for (const [url,label] of [[row.gross?.source,"规模"],[row.commissionSource,"佣金"],[row.discretionarySource,"酌情费"],[sp?.source,"保荐费"]]) {
    if (url) links.set(url,links.has(url)?links.get(url)+" / "+label:label);
  }
  const sources=[...links].map(([url,label])=>feeRosterSource(url,feeRosterSourceLabel(url,label))).join(" · ") || row.sources.map((url,i)=>feeRosterSource(url,`原件 ${i+1}`)).join(" · ");
  const facts=`<dl class="fee-selection-facts"><div><dt>${row.route === "paused_offer" ? "计划发售总额" : row.gross?.basis === "offered" ? "基础发售总额" : "最终发售总额"} · 百万港元</dt><dd>${feeRosterGross(row)}</dd></div><div><dt>保荐机构</dt><dd>${row.institutions.map(i=>escapeHtml(i.legalName)).join("<br>") || "—"}</dd></div></dl>`;
  const rates=`<dl class="fee-detail-grid"><div><dt>固定承销佣金</dt><dd>${feeRosterRate(row.fixedBps)}</dd></div><div><dt>额外酌情上限</dt><dd>${feeRosterRate(row.maximumExtraBps)}</dd></div><div><dt>合计上限</dt><dd>${feeRosterRate(row.upperBps)}</dd></div>${sp?`<div><dt>${sp.scope === "joint_aggregate" ? "联席保荐费 · 合计" : "约定保荐费"}</dt><dd>${escapeHtml(sp.currency)} ${offeringNumber(Number(sp.value))}</dd></div>`:""}</dl>`;
  let body=exact ? renderOfferingFee(exact).replace('<details class=', '<details open class=') : rates;
  if (row.route !== "listed_offering" && row.route !== "paused_offer") body="";
  root.innerHTML=`<article class="fee-selection" tabindex="-1"><header><div><p>${row.code} · ${row.date}</p><h2>${escapeHtml(row.name)}</h2></div><button type="button" class="text-button" data-fee-close aria-label="关闭发行费用详情">收起</button></header>${facts}${body}<div class="fee-selection-sources">${sources}</div><footer>${d?`<a href="${escapeHtml(feeRosterUrl(row))}" data-fee-dossier="${escapeHtml(row.id)}">发行人档案 ↗</a>`:`<button type="button" class="text-button" data-fee-issuer="${escapeHtml(row.issuerId)}">发行人详情 ↗</button>`}</footer></article>`;
}
function renderFeeComparison() {
 const root=document.getElementById('feeComparison');if(!root)return;
 renderedViewSig.fees=computeViewSig("fees");
 const all=eligibleFeeRoster(),rows=filterFeeRoster(all,feeRosterCriteria());const pages=Math.max(1,Math.ceil(rows.length/FEE_ROSTER_PAGE_SIZE));state.feePage=Math.max(1,Math.min(pages,Number(state.feePage)||1));
 document.getElementById('feeSearch').value=state.feeQuery;renderFeeRosterControls(all);
 renderFeeInsightStrip(all,rows);
 renderFeeBenchmarkStrip(all);
 renderFeeScaleCurvePanel(all,rows);
 renderFeeDealRankLane(all,rows);
 const isBook=state.feePhase==='bookbuilding',isPaused=state.feePhase==='paused';
 document.getElementById('feeCount').textContent=isBook?`${rows.length} 宗招股 / 待挂牌`:`${rows.length} 宗 · 上市记录至 ${state.feeRosterData?.listingCutoff||'—'}`;
 document.getElementById('feeSummary').innerHTML=state.feePhase==='other'?'':p0FeeSummary(rows);
 p0RenderFeeCompareSelection(all);
 const sortArrow=k=>state.feeSort===k?(state.feeSortDir==='desc'?' ↓':' ↑'):'';
 const econHeadHtml=`<div class="th-econ-dual"><button type="button" data-fee-sort="totalEcon" class="${state.feeSort==='totalEcon'?'is-active':''}">总经济${sortArrow('totalEcon')}</button><span class="th-sep">/</span><button type="button" data-fee-sort="estComm" class="${state.feeSort==='estComm'?'is-active':''}">估佣${sortArrow('estComm')}</button><button type="button" class="th-split-chip" data-fee-split-toggle title="切换整单总计 / 保荐人平分">${state.feeEconSplit==='per_sponsor'?'平分':'总计'}</button></div>`;
 const headers=[
  ['发行人 / 保荐机构','','',false],
  [isBook?'招股日 / 进度':isPaused?'公告日':'挂牌日','date','',false],
  [isBook||isPaused?'计划发售 (HKD 百万)':state.shoeBasis==='actual'?'实际额 (HKD 百万)':'发行规模 (HKD 百万)','gross',isBook||isPaused?'计划发售 (HKDm)':'',false],
  ...(isPaused?[]:isBook?[['招股价 / 机制','','',false]]:[[econHeadHtml,'','',true]]),
  ['固定佣金','fixed','',false],
  ['酌情上限','extra','',false],
  ['合计上限','upper','',false],
  ['保荐费 (原币)','sponsorFee','',false],
  ...(isPaused?[]:[[isBook?'拟上市市值 (HKD 亿)':'上市总市值 (HKD 亿)','mcap','',false]])
 ];
 const relaunchVizHtml=isBook?rows.filter(r=>RELAUNCH_COMPARISONS[r.code]).map(r=>renderRelaunchComparisonPanel(r.code,{context:'fees'})).join(''):'';
 const emptyTotal=isBook?liveBookbuildingOffers().length:all.filter(r=>isPaused?r.route==='paused_offer':state.feePhase==='other'?r.route!=='listed_offering'&&r.route!=='paused_offer':r.route==='listed_offering').length;
 root.innerHTML=rows.length?`<div class="fee-table-wrap"><table class="fee-roster-table"><thead><tr>${headers.map(([label,key,spec,rawHtml],i)=>`<th scope="col" class="${i>1?'col-num':''}${key==='mcap'?' col-mcap-head':''}"${spec?` data-col-spec="${spec}"`:''}>${rawHtml?label:key?`<button type="button" data-fee-sort="${key}" class="${state.feeSort===key?'is-active':''}"${(isPaused||isBook)&&key==='gross'?' aria-label="按计划发售上限排序"':''}>${label}${sortArrow(key)}</button>`:label}</th>`).join('')}</tr></thead><tbody>${rows.slice((state.feePage-1)*FEE_ROSTER_PAGE_SIZE,state.feePage*FEE_ROSTER_PAGE_SIZE).map(renderFeeRosterRow).join('')}</tbody></table></div>${relaunchVizHtml}`:p0EmptyState('fees',emptyTotal);
 document.getElementById('feePagination').innerHTML=pages>1?`<button type="button" data-fee-page="${state.feePage-1}"${state.feePage===1?' disabled':''}>上一页</button><span>${state.feePage} / ${pages}</span><button type="button" data-fee-page="${state.feePage+1}"${state.feePage===pages?' disabled':''}>下一页</button>`:'';
}

function handleFeeRosterChange(event) {
 const key=event.target.dataset.feeState;if(!['feeType','feeMin','feeMax','feeIndustry','feeInstitution','feeSponsorRole','feeCurrency','feeDateFrom','feeDateTo'].includes(key))return;
 state[key]=event.target.value;
 if(key==='feeInstitution'&&state.feeInstitution==='all'&&['joint_lead','joint_co'].includes(state.feeSponsorRole))state.feeSponsorRole='all';
 if(['feeMin','feeMax'].includes(key))state.sizeBand='all';
 state.feePage=1;renderFeeComparison();syncUrl();document.querySelector(`[data-fee-state="${key}"]`)?.focus();
}

function handleFeeRosterClick(event) {
 const dot=event.target.closest?.('[data-fee-dot-round]');
 if(dot?.dataset?.feeDotRound){
  const pop=document.getElementById('feeDotPopover');
  const isTouchUi=event.pointerType==='touch'||Boolean(window.matchMedia?.('(hover: none), (max-width: 767px)')?.matches);
  if(isTouchUi&&!(pop&&!pop.hidden&&pop.classList.contains('is-pinned')&&pop.dataset.pinnedRound===dot.dataset.feeDotRound)){
   event.preventDefault?.();
   showFeeDotPopover(dot,true);
   return;
  }
  openOfferingDossier(dot.dataset.feeDotRound);
  return;
 }
 if(!event.target.closest?.('#feeDotPopover'))hideFeeDotPopover(true);
 const roleEl=event.target.closest?.('[data-fee-role]');
 if(roleEl?.dataset?.feeRole){
  const r=roleEl.dataset.feeRole;
  state.feeSponsorRole=r==='all'?'all':(state.feeSponsorRole===r?'all':r);
  state.feePage=1;renderFeeComparison();syncUrl();
  document.querySelector(`.fee-role-tabs [data-fee-role="${state.feeSponsorRole}"]`)?.focus({preventScroll:true});
  return;
 }
 const el=event.target.closest?.('button,a,summary,select,input,label');
 if(!el){
  const card=event.target.closest?.('tr[data-fee-round],article[data-fee-compare-round]');
  const roundId=card?.dataset?.feeRound||card?.dataset?.feeCompareRound;
  if(roundId){const link=card.querySelector?.('[data-round-id]');link?.focus?.({preventScroll:true});openOfferingDossier(roundId);}
  return;
 }
 if(el.tagName==='SUMMARY'||el.tagName==='SELECT'||el.tagName==='INPUT'||el.tagName==='LABEL')return;
 if(el.dataset.globalFirm||el.dataset.jumpView||el.dataset.clearFilter)return;
 if(el.dataset.roundId){if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();openOfferingDossier(el.dataset.roundId);return;}
 if(p0HandleFeeCompareClick(el))return;
 if(el.dataset.feeEconMetric){
  state.feeEconMetric=el.dataset.feeEconMetric;
  if(state.feeSort==='totalEcon'||state.feeSort==='estComm'){state.feeSort=state.feeEconMetric;state.feeSortDir='desc';state.feePage=1;}
 }
 else if(el.dataset.feeEconSplit){
  state.feeEconSplit=el.dataset.feeEconSplit;
  if(state.feeSort==='totalEcon'||state.feeSort==='estComm')state.feePage=1;
 }
 else if(el.hasAttribute('data-fee-split-toggle')){
  state.feeEconSplit=state.feeEconSplit==='per_sponsor'?'total':'per_sponsor';
  if(state.feeSort!=='totalEcon'&&state.feeSort!=='estComm'){state.feeSort=state.feeEconMetric||'totalEcon';state.feeSortDir='desc';}
  state.feePage=1;
 }
 else if(el.hasAttribute('data-fee-apply-econ-sort')){
  state.feeSort=state.feeEconMetric||'totalEcon';
  state.feeSortDir='desc';
  state.feePage=1;
 }
 else if(el.dataset.feeInstQuick){state.feeInstitution=state.feeInstitution===el.dataset.feeInstQuick?'all':el.dataset.feeInstQuick;state.feePage=1;}
 else if(el.dataset.feePhase){state.feePhase=el.dataset.feePhase;state.feePage=1;}
 else if(el.dataset.feeTier){state.sizeBand=el.dataset.feeTier==='all'?'all':(state.sizeBand===el.dataset.feeTier?'all':el.dataset.feeTier);state.feeMin='';state.feeMax='';state.feePage=1;}
 else if(el.dataset.feeSort){
  state.feeSortDir=state.feeSort===el.dataset.feeSort&&state.feeSortDir==='desc'?'asc':'desc';
  state.feeSort=el.dataset.feeSort;
  if(el.dataset.feeSort==='totalEcon'||el.dataset.feeSort==='estComm')state.feeEconMetric=el.dataset.feeSort;
  state.feePage=1;
 }
 else if(el.dataset.shoeBasis){state.shoeBasis=el.dataset.shoeBasis;state.feePage=1;}
 else if(el.dataset.sizeBand){state.sizeBand=state.sizeBand===el.dataset.sizeBand?'all':el.dataset.sizeBand;state.feeMin='';state.feeMax='';state.feePage=1;}
 else if(el.hasAttribute('data-fee-reset')){p0Reset('fees');return;}
 else if(el.dataset.feePage){state.feePage=Number(el.dataset.feePage);}
 else return;
 const focus=el.dataset.feeInstQuick?'[data-fee-state="feeInstitution"]':el.dataset.feeSort?`[data-fee-sort="${el.dataset.feeSort}"]`:el.dataset.shoeBasis?`[data-shoe-basis="${el.dataset.shoeBasis}"]`:el.dataset.feePhase?`[data-fee-phase="${el.dataset.feePhase}"]`:el.dataset.feeTier?`[data-fee-tier="${el.dataset.feeTier}"]`:null;
 renderFeeComparison();syncUrl();if(focus)document.querySelector(focus)?.focus({preventScroll:true});
}

function isOfferingFeesReady() {
  return Boolean(state.data && state.feeData && state.feeRosterData);
}
function assertOfferingFeesReady() {
  if (!isOfferingFeesReady()) {
    throw new Error("YingSightOfferingFees is still loading; check YingSightOfferingFees.isReady() or await YingSightOfferingFees.ready() first.");
  }
}
if (typeof window !== "undefined") {
  window.YingSightOfferingFees=Object.freeze({schemaVersion:3,fxToHkd:FEE_FX_TO_HKD,
    isReady:()=>isOfferingFeesReady(),
    ready:async()=>{await Promise.all([ensureTrackerLoaded(),ensureFeesAndRosterLoaded()]);return window.YingSightOfferingFees;},
    getRows:()=>{assertOfferingFeesReady();return structuredClone(eligibleFeeRoster());},
    select:criteria=>{assertOfferingFeesReady();return structuredClone(filterFeeRoster(eligibleFeeRoster(),criteria));},
    getDisclosure:roundId=>{assertOfferingFeesReady();return structuredClone(eligibleOfferingFees().find(f=>f.roundId===roundId)||null);},
    getRound:roundId=>{assertOfferingFeesReady();return structuredClone(eligibleFeeRoster().find(r=>r.id===roundId)||null);},
    getComparableSponsorFee:(roundId,currency='HKD')=>{assertOfferingFeesReady();return structuredClone(p0ComparableSponsorFee(eligibleFeeRoster().find(r=>r.id===roundId),currency));},
    getAttributedSponsorFee:(round,institution)=>{assertOfferingFeesReady();return structuredClone(p0SponsorFeeByInstitution(round,round?.sponsorFee?.currency,institution));},
    summarizeSponsorFees:(roundIds,currency='HKD',institution=null)=>{assertOfferingFeesReady();return structuredClone(p0SponsorFeeBenchmark(eligibleFeeRoster().filter(r=>roundIds.includes(r.id)),currency,institution));}});
}

let eligibleDossiersMemo = { dossierData: null, data: null, feeData: null, feeRosterData: null, rows: [] };
function eligibleOfferingDossiers() {
  if (state.dossierData?.schemaVersion !== 1) return [];
  if (eligibleDossiersMemo.dossierData === state.dossierData && eligibleDossiersMemo.data === state.data && eligibleDossiersMemo.feeData === state.feeData && eligibleDossiersMemo.feeRosterData === state.feeRosterData) {
    return eligibleDossiersMemo.rows;
  }
  const fees = eligibleOfferingFees(), roster = eligibleFeeRoster();
  const recMap = getRecordsByIdMap();
  const feeKeys = new Set(fees.map(f => `${f.roundId}|${f.issuerId}`));
  const rosterByRound = new Map(roster.filter(r => r.route === "listed_offering").map(r => [r.id, r]));
  const rows = (state.dossierData.offers || []).filter(d => {
    const record = recMap.get(d.issuerId);
    if (!(d.roundId === `offering:${d.code}:${d.prospectusDate}` && record?.hkexListingStockCode === d.code &&
      record.hkexListingDate === d.listingDate && record.hkexProspectusDate === d.prospectusDate)) return false;
    if (d.disclosureStates) {
      const r = rosterByRound.get(d.roundId);
      return Boolean(r && r.issuerId === d.issuerId && r.listingDate === d.listingDate && r.prospectusDate === d.prospectusDate);
    }
    return feeKeys.has(`${d.roundId}|${d.issuerId}`);
  });
  eligibleDossiersMemo = { dossierData: state.dossierData, data: state.data, feeData: state.feeData, feeRosterData: state.feeRosterData, rows };
  return rows;
}

// ============================================================================
// Universal IPO 3-Ring Cap-Table & Float Overlap, Green Shoe &
// Pre-IPO / Cornerstone Return Analytics + Execution References
// ============================================================================
const IPO_SLICE_PALETTE = {
  controlling: "#0f2d52",
  coreConnected: "#475569",
  preIpoPublic: "#1d5fa7",
  cornerstone: "#b45309",
  intlExCornerstone: "#059669",
  hkPublic: "#34d399",
};

const IPO_PILOT_PROFILES = {
  "offering:00054:2026-10-30": {
    roundId: "offering:00054:2026-10-30",
    code: "00054",
    issuer: "和美药业",
    phase: "paused",
    regimeTag: "18A 生物科技 · H股全流通",
    postShares: 452056576,
    offerShares: 55210000,
    refPriceHkd: 17.30,
    refPriceLabel: "招股书采用价 HK$17.30（区间 HK$15.50–18.90 · 下调底价 HK$14.00）",
    fxHkdPerRmb: 1.09,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000029.pdf",
    capTablePages: [134, 135, 248, 250],
    shareholdingSlices: [
      { key: "controlling", label: "控股股东一致行动组", sub: "张和胜博士及郭女士（赣州和胜 / 香港和美 / 赣州和毅 · 含未上市及H股）", shares: 184571695, isPublic: false, isFreeFloat: false, lockup: "6+6个月 / 法定12个月" },
      { key: "coreConnected", label: "主要股东及未转H内资股", sub: "真灼投资 (5,001.2万股) 及高地/兴陇/东方翌睿等未全流通内资股 (2,558.5万股)", shares: 75597426, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "Truman / 上海鸿富 / 千骥 / 泰格等 16 名独立股东全流通H股", shares: 136677455, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者（按采用价计）", sub: "广发 / 汇添富 / 富国 / 易方达（4组7席 · US$2,900万，占发售 23.83%）", shares: 13155200, isPublic: true, isFreeFloat: false, lockup: "6个月禁售" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "国际配售扣减基石后净额（机制B · 初始90%）", shares: 36533800, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "初始 10.00%（可酌情重分配至最高 15%）", shares: 5521000, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 191887455,
      publicPct: 42.45,
      publicRuleNote: "LR 19A.13A 门槛 ≥15% 或市值 ≥HK$15亿（达标：HK$29.7亿@低端）",
      freeShares: 42054800,
      freePct: 9.30,
      freeHkdM: 727.5,
      freeRuleNote: "LR 19A.13C 门槛市值 ≥HK$6.0亿（HK$6.28亿@15.50；HK$6.00亿@下调底价14.00）",
      lockupNote: "控股及全部存量股东法定12个月 · 基石6个月",
    },
    greenShoe: {
      status: "paused_unexercised",
      label: "延期搁置 · 未进入稳市期",
      maxShares: 8281500,
      pctOfOffer: 15.0,
      stabilizingManager: "国投证券（香港）有限公司",
      note: "原授予最多 8,281,500 股（15%）超额配股权并通过延迟交付安排借股；因 2026-11-04 宣布发售延期并退回申请款，绿鞋未生效。",
      sourcePage: 294,
    },
    preIpo: {
      roundsCount: "6 轮股权 + 1 笔可转债",
      earliestLabel: "A轮（投后 RMB 2.0亿）",
      earliestCostHkd: 0.56,
      lastLabel: "E轮（投后 RMB 39.0亿 · 较采用价折让 ~33.4%）",
      lastCostHkd: 10.08,
      lockup: "上市起 12 个月（中国《公司法》第160条）",
      note: "按采用价 HK$17.30（对应估值 RMB 66.96亿）计，末轮 E 轮账面约 1.72x (+71.7%)；峡江工业园 RMB 6,000万可转债同步转股。",
      sourcePages: [124, 127],
    },
    cornerstoneSummary: {
      countLabel: "4 组公募 · US$2,900万",
      lockupMonths: 6,
      amountHkdM: 227.6,
      note: "广发 ($1,000万)、汇添富 ($900万)、富国 ($700万)、易方达 ($300万)；因延期上市协议未交割。",
      sourcePage: 250,
    },
    valuationLadder: {
      prospectusPages: [124, 127],
      summaryText: "A 轮 RMB 2.0 亿 → E 轮 39.0 亿 → 拟发行 66.96 亿（较末轮 +71.7%）",
      proposedLabel: "拟发行估值（空心点 · 招股书 p.124 / p.127）",
      points: [
        { label: "A轮", val: 2.0, note: "" },
        { label: "B轮", val: 12.0, note: "" },
        { label: "C轮", val: 25.0, note: "" },
        { label: "D轮", val: 33.0, note: "年化 13.4%" },
        { label: "D+轮", val: 35.0, note: "年化 14.1%" },
        { label: "E轮", val: 39.0, note: "年化 24.4%" },
        { label: "拟发行", val: 66.96, note: "较末轮 +71.7%", proposed: true },
      ],
    },
    executionItems: [
      { id: "hemei-si-hpf", title: "社保及住房公积金历史欠缴与整改", fact: "2024 年及 2025 年公司及附属公司峡江和美未按实际工资基数足额缴纳社保（估算差额约 RMB 100 万元、RMB 120 万元）及住房公积金（差额约 RMB 20 万元、RMB 30 万元），2026 年前 4 个月差额为零。", action: "截至最后实际可行日期已为全员足额缴纳；当地人社、医保及公积金主管部门出具无处罚及不追缴书面确认，控股股东张和胜博士出具全额弥偿承诺。", pages: [219, 226] },
      { id: "hemei-guardhouse-title", title: "附属设施未取得房屋所有权证", fact: "江西峡江水边工业园内收发室及门卫室未取得房屋所有权证；其余 2 宗土地及 17 栋建筑物均已取得权属证书。", action: "自然资源主管部门访谈确认不属于重大违法、不要求拆除且不予行政处罚；控股股东承诺无条件承担因该房产证照缺失引致的全部损失。", pages: [217, 218] },
      { id: "hemei-hazchem-permits", title: "易制爆危险化学品备案证明及高企证书续期", fact: "日常质检使用少量高锰酸钾、高氯酸等列入易制爆危险化学品目录试剂；天津和美高新技术企业证书有效期至 2026 年 12 月 7 日。", action: "公司及峡江和美均已取得公安机关核发的《易制爆危险化学品从业单位备案证明》，并拟于天津和美高企证书到期前按规申请续期。", pages: [219, 221] },
    ],
  },

  "offering:03275:2026-11-23": {
    roundId: "offering:03275:2026-11-23",
    code: "03275",
    issuer: "常州微亿智造",
    phase: "bookbuilding",
    regimeTag: "主板 8.05(3) 市值/收益测试 · 100% H股全流通",
    postShares: 372757356,
    offerShares: 37275800,
    refPriceHkd: 13.88,
    refPriceLabel: "指示区间中位 HK$13.88（HK$12.07–15.69 · 下调底价 HK$10.87）",
    fxHkdPerRmb: 1.1684,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112300008_c.pdf",
    capTablePages: [137, 141, 142, 292],
    shareholdingSlices: [
      { key: "controlling", label: "单一最大股东一致行动组", sub: "张志琦 / 潘正颐 / 常州阿思菲思 / 上海微涌 / 上海志策（3年一致行动协议）", shares: 106612833, isPublic: false, isFreeFloat: false, lockup: "首6个月+法定12个月" },
      { key: "coreConnected", label: "核心关连股东（上海捷勃特）", sub: "非执行董事贺岩持有普通合伙人 50% 权益，全数不计入公众股", shares: 12846189, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "工业母机基金 / 百度在线 / 深创投 / 洪泰 / 普华等独立股东全流通H股", shares: 216022534, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者（重启轮未设）", sub: "11-23 重启版未设基石投资者（首轮曾披露易北莱茵 US$200万）", shares: 0, isPublic: true, isFreeFloat: false, lockup: "无基石锁仓" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "初始 90% 市场化配售（机制 B）", shares: 33548200, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "初始 10.00%（机制 B 无强制回拨）", shares: 3727600, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 253298334,
      publicPct: 67.95,
      publicRuleNote: "LR 19A.13A 门槛 ≥25%（市值 ≤60亿港元档 · 高出 +42.95pct）",
      freeShares: 37275800,
      freePct: 10.00,
      freeHkdM: 517.4,
      freeRuleNote: "LR 19A.13C(i) 门槛 ≥10% 且 ≥HK$5,000万（HK$4.05亿@底价10.87）",
      lockupNote: "全部存量股东全流通H股受12个月法定禁售 · 零基石锁仓",
    },
    greenShoe: {
      status: "option_granted",
      label: "授予 15% 超额配股权",
      maxShares: 5591300,
      pctOfOffer: 15.0,
      stabilizingManager: "东方证券（香港）有限公司",
      note: "可要求按发售价额外发行最多 5,591,300 股（占初始发售 15.00% / 扩大后约 1.48%），稳定期预计至 2026-12-31。",
      sourcePage: 292,
    },
    preIpo: {
      roundsCount: "A轮至2025并购增资共 9 批次",
      earliestLabel: "A轮 百度在线（RMB 1.66/股）",
      earliestCostHkd: 1.94,
      lastLabel: "2024–2025末轮 工业母机/深创投/捷勃特（RMB 8.09/股 · 折让 31.91%）",
      lastCostHkd: 9.45,
      lockup: "上市起 12 个月法定禁售",
      note: "按中位价 HK$13.88 计末轮账面约 1.47x (+46.9%)；按最低下调价 HK$10.87 计末轮约 1.15x (+15.0%)。",
      sourcePages: [128, 129],
    },
    cornerstoneSummary: {
      countLabel: "0 家（重启轮未设基石）",
      lockupMonths: 0,
      amountHkdM: 0,
      note: "首轮（10-20）曾披露易北莱茵 US$200万（占发售约 2.2%）；11-23 重启版未设基石投资者。",
      sourcePage: 142,
    },
    valuationLadder: {
      prospectusPages: [123, 128, 129],
      summaryText: "A 轮 RMB 2.3 亿 → 工业母机轮 21.7 亿 → 捷勃特换股 27.1 亿 → 拟发行 44.28 亿（+63.1%）",
      proposedLabel: "拟发行估值（中位价 HK$13.88 · 招股书 p.128）",
      points: [
        { label: "A轮", val: 2.3, note: "2019-10" },
        { label: "B轮", val: 5.0, note: "2019-12" },
        { label: "21年转让", val: 10.0, note: "RMB 6.75/股" },
        { label: "22年转让", val: 12.0, note: "RMB 8.10/股" },
        { label: "24年增资", val: 18.2, note: "常州产投等" },
        { label: "工业母机轮", val: 21.7, note: "2025-07" },
        { label: "捷勃特换股", val: 27.1, note: "2025-11" },
        { label: "拟发行", val: 44.28, note: "较末轮 +63.1%", proposed: true },
      ],
    },
    executionItems: [
      { id: "03275-si-hpf", title: "社保及住房公积金未足额缴纳与第三方代缴", fact: "2023 年、2024 年、2025 年及截至 2026 年 5 月止五个月，社保及住房公积金供款差额分别为 RMB 330 万元、RMB 370 万元、RMB 410 万元及 RMB 90 万元，期内曾聘用第三方代理为部分雇员代缴供款。", action: "自 2026 年 7 月起已按规足额缴纳；常州钟楼区社保及市公积金分中心访谈表示无投诉不主动追缴，单一最大股东出具全额弥偿承诺。", pages: [208, 214, 215] },
      { id: "03275-leased-prop", title: "九处境内租赁物业未备案及一处研发物业缺权属证明", fact: "截至最后实际可行日期，境内 13 处租赁物业中有 9 处尚未向主管部门办妥租赁备案登记（逾期未改每份最高罚款 RMB 1 万元），另有 1 处租赁研发物业业主未提供完整有效房产权证。", action: "中国法律顾问确认未备案不影响租约效力，截至披露日未收到责令登记或行政处罚通知，周边可替代物业充足。", pages: [213, 215, 216] },
      { id: "03275-iso-special-rights", title: "数据安全认证、内控体系及上市前特别权利清理", fact: "已取得 ISO/IEC 27001 信息安全管理体系认证；历史融资曾由公司及单一最大股东成员授予赎回权、反摊薄及清算优先权。", action: "公司承担的特别权利已于 2025-06-30 不可撤销终止；股东个人承担的赎回权于首次递表前终止（附未上市恢复条件），公司无担保且不计负债。", pages: [130, 213, 216] },
    ],
  },

  "offering:03364:2026-11-27": {
    roundId: "offering:03364:2026-11-27",
    code: "03364",
    issuer: "袁记食品",
    phase: "bookbuilding",
    regimeTag: "主板 8.05(1) 盈利测试 · H股部分全流通",
    postShares: 133706890,
    offerShares: 16312300,
    refPriceHkd: 25.50,
    refPriceLabel: "指示区间中位 HK$25.50（HK$23.00–28.00）",
    fxHkdPerRmb: 1.0804,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1127/2026112700017.pdf",
    capTablePages: [119, 120, 121, 217],
    shareholdingSlices: [
      { key: "controlling", label: "控股股东集团（袁亮宏及员工平台）", sub: "袁记投资（3,521.8万未上市内资股+1,068.7万H股）、袁亮宏及4家佛山员工平台", shares: 96900000, isPublic: false, isFreeFloat: false, lockup: "6+6个月 / 法定12个月" },
      { key: "coreConnected", label: "其他核心关连非公众股", sub: "其余存量股东均属独立第三方且 100% 转为 H 股", shares: 0, isPublic: false, isFreeFloat: false, lockup: "—" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "黑蚁资本 BA (5.33%) / 星翰创飨 (3.69%) / 佛山渝自己 / 厦门建发 / 益海嘉里等", shares: 20494590, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者（按中位价计）", sub: "Brightness Ocean (US$500万) + 全顺香港 Richfirm (RMB 2,360万) · 合计 HK$6,681万", shares: 2620000, isPublic: true, isFreeFloat: false, lockup: "6个月禁售" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "国际配售 1,468.1万股扣减基石后净额", shares: 12061000, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "初始 10.00%（1,631,300 股 · 可重新分配）", shares: 1631300, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 36806890,
      publicPct: 27.53,
      publicRuleNote: "LR 19A.13A(1) 门槛 ≥25%（市值 ≤60亿港元档 · 高出 +2.53pct）",
      freeShares: 13692300,
      freePct: 10.24,
      freeHkdM: 349.15,
      freeRuleNote: "LR 19A.13C(1) 门槛 ≥10% 且 ≥HK$5,000万（低端 HK$23.00 对应 10.03% / HK$3.08亿）",
      lockupNote: "控股股东保留 3,521.8万未上市内资股 · 存量H股锁12个月 · 基石锁6个月",
    },
    greenShoe: {
      status: "no_option",
      label: "不设绿鞋 · 无稳市商",
      maxShares: 0,
      pctOfOffer: 0,
      stabilizingManager: "未委任（No Stabilizing Manager）",
      note: "招股章程明确披露不设超额配股权、不委任稳定价格经办人，亦无基石延迟交付安排。",
      sourcePage: 271,
    },
    preIpo: {
      roundsCount: "A轮 / B轮 / B+轮 共 3 轮（募资 RMB 4.60亿）",
      earliestLabel: "A轮 2023-06（RMB 19.70/股 · 折让 9.71%）",
      earliestCostHkd: 23.02,
      lastLabel: "B+轮 2025-12（RMB 29.81/股 · 较中位价溢价成本 [36.63]%）",
      lastCostHkd: 34.84,
      lockup: "上市起 12 个月法定禁售",
      note: "2025-12 末轮 B+（星翰/黑蚁/建发/益海嘉里等）每股成本折合约 HK$34.84，按招股价中位 HK$25.50 计账面约 0.73x (−26.8%)。",
      sourcePages: [113, 116],
    },
    cornerstoneSummary: {
      countLabel: "2 家基石 · HK$6,681万",
      lockupMonths: 6,
      amountHkdM: 66.81,
      note: "Brightness Ocean（星翰创飨紧密联系人，US$500万）+ 全顺香港 Richfirm（RMB 2,360万），占发售股份 14.6%–17.8%。",
      sourcePage: 217,
    },
    valuationLadder: {
      prospectusPages: [110, 112, 113],
      summaryText: "A 轮 RMB 20.0 亿 → B 轮 25.0 亿 → B+ 轮 35.0 亿 → 拟发行 31.56 亿（较末轮 −9.8%）",
      proposedLabel: "拟发行估值（中位价 HK$25.50 · 招股书 p.113）",
      points: [
        { label: "A轮", val: 20.0, note: "2023-06" },
        { label: "B轮", val: 25.0, note: "2025-09" },
        { label: "B+轮", val: 35.0, note: "2025-12" },
        { label: "拟发行", val: 31.56, note: "较末轮 −9.8%", proposed: true },
      ],
    },
    executionItems: [
      { id: "03364-si-hpf", title: "社保及住房公积金历史供款差额", fact: "2023 年、2024 年、2025 年及截至 2026 年 5 月止五个月，员工社保及住房公积金未足额供款差额分别为 RMB 4,160 万元、RMB 3,600 万元、RMB 3,160 万元及 RMB 1,140 万元。", action: "已取得地方社保及公积金主管部门出具的无行政处罚证明，期内未收到集中追缴通知或重大劳动投诉，未计提拨备并已修订人力资源合规制度。", pages: [184, 185] },
      { id: "03364-leased-usage", title: "租赁物业未办理备案及五处自营店证载用途不一致", fact: "部分租赁物业尚未完成房屋租赁登记备案（逾期未改每份最高罚款 RMB 1 万元）；截至 2026-05-31，5 处自营门店租赁物业（合计 328.52 平方米）产权证载用途为住宅或办公。", action: "中国法律顾问指出用途不一致可对出租人处以每份最高 RMB 3 万元罚款；相关门店面积及收入占比微小且具备同条件替代房源。", pages: [182, 183] },
      { id: "03364-food-prepaid-ic", title: "食品经营许可证、单用途预付卡备案及内控稽核", fact: "主营业务须持有《食品经营许可证》并办理单用途商业预付卡备案；内控体系涵盖约 200 项管理制度并设稽核部与匿名 OA 反舞弊通道。", action: "截至最后实际可行日期各项重大业务牌照均有效存续；历史上市前投资者赎回权中公司义务于股改基准日自始终止、实控人义务于递表前终止。", pages: [114, 183, 184] },
    ],
  },

  "offering:03707:2026-11-27": {
    roundId: "offering:03707:2026-11-27",
    code: "03707",
    issuer: "镇江贝斯特",
    phase: "bookbuilding",
    regimeTag: "主板 8.05(1) · 含视同库存股核减口径",
    postShares: 399990780,
    offerShares: 39999000,
    refPriceHkd: 6.50,
    refPriceLabel: "指示区间中位 HK$6.50（HK$6.00–7.00）",
    fxHkdPerRmb: 1.09,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1127/2026112700015.pdf",
    capTablePages: [122, 130, 131, 218],
    shareholdingSlices: [
      { key: "controlling", label: "控股股东（正心德蓄）", sub: "实控人控股载体全流通H股，不计入公众股", shares: 135776570, isPublic: false, isFreeFloat: false, lockup: "6+6个月 / 法定12个月" },
      { key: "coreConnected", label: "董事、员工平台及未转H国资股", sub: "郭明波 / 李成斌 / 镇江德茂 / 上海德茂（180万股视同库存股）+ 镇江产发未上市股 (223.6万股)", shares: 46906890, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "河床明珠 / 牧屿 / 中芯聚源疌芯 / 小米长江 / 丹禾等独立股东全流通H股", shares: 177308320, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者", sub: "未设基石投资者（100% 市场化配售）", shares: 0, isPublic: true, isFreeFloat: false, lockup: "无基石" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "初始 90.00%（35,999,000 股 · 可重新分配）", shares: 35999000, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "初始 10.00%（4,000,000 股 · 可重新分配）", shares: 4000000, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 217307320,
      publicPct: 54.57,
      publicRuleNote: "LR 19A.13A(1) 门槛 ≥25%（按剔除 1,799,960 股视同库存股后分母 398,190,820 股计）",
      freeShares: 39999000,
      freePct: 10.05,
      freeHkdM: 260.0,
      freeRuleNote: "LR 19A.13C(1)(a) 门槛 ≥10% 且 ≥HK$5,000万（除库存股后占 10.05%，市值 HK$2.40–2.80亿）",
      lockupNote: "全部存量股东锁12个月 · 上海德茂 180万股视同库存股 · 无基石锁仓",
    },
    greenShoe: {
      status: "no_option",
      label: "不设绿鞋 · 无稳市安排",
      maxShares: 0,
      pctOfOffer: 0,
      stabilizingManager: "未设超额配股权",
      note: "全球发售固定 39,999,000 股 H 股，未设超额配股权或稳定价格行动。",
      sourcePage: 286,
    },
    preIpo: {
      roundsCount: "2020–2025 多轮增资及老股转让",
      earliestLabel: "2020-09 增资 疌芯/牧屿等（RMB 3.04/股 · 折让 45.34%）",
      earliestCostHkd: 3.55,
      lastLabel: "2025 老股转让（RMB 4.27/股 · 折让 23.22%）",
      lastCostHkd: 4.99,
      lockup: "上市起 12 个月法定禁售",
      note: "全程未向 Pre-IPO 投资者授予赎回权；按中位价 HK$6.50 计，首轮账面约 1.83x (+83.0%)，末轮约 1.30x (+30.2%)。",
      sourcePages: [123, 124, 125],
    },
    cornerstoneSummary: {
      countLabel: "0 家（无基石配售）",
      lockupMonths: 0,
      amountHkdM: 0,
      note: "全部 39,999,000 股发售股份计入首日无禁售自由流通盘（除视同库存股后占 10.05%）。",
      sourcePage: 131,
    },
    valuationLadder: {
      prospectusPages: [123, 124],
      summaryText: "2020 增资 RMB 10.3 亿 → 2021 增资 18.36 亿 → 2025 转让 14.77 亿 → 拟发行 23.85 亿（+61.5%）",
      proposedLabel: "拟发行估值（中位价 HK$6.50 · 招股书 p.123–124）",
      points: [
        { label: "20年增资", val: 10.3, note: "RMB 3.04/股" },
        { label: "21年初转让", val: 15.0, note: "小米长江等" },
        { label: "21年5月转让", val: 18.0, note: "RMB 5.31/股" },
        { label: "21年11月增资", val: 18.36, note: "九州舜创" },
        { label: "25年老股转让", val: 14.77, note: "RMB 4.27/股" },
        { label: "拟发行", val: 23.85, note: "较25年 +61.5%", proposed: true },
      ],
    },
    executionItems: [
      { id: "03707-si-hpf", title: "社保及住房公积金差额与上市后窗口期分阶段整改", fact: "2023 年、2024 年、2025 年及截至 2026 年 9 月止九个月，社保及公积金供款差额分别约 RMB 90 万元、RMB 120 万元、RMB 300 万元及 RMB 240 万元（中国法律顾问测算最高潜在罚款上限约 RMB 1,450 万元）。", action: "部分员工倾向在户籍地缴存或维持较低基数而无法于上市前全员调增；公司计划于上市后一年内当地基数调整窗口分阶段上调，并已取得主要附属公司所在地主管部门无处罚证明。", pages: [189, 190] },
      { id: "03707-leased-filing", title: "37 处境内租赁物业未办理房屋租赁登记备案", fact: "境内共租赁 38 处生产及办公物业（总建面约 20,929 平方米），其中 37 处（约 12,859 平方米）因出租人未配合提交材料而尚未办理房屋租赁备案。", action: "中国法律顾问确认未备案不影响租约法律效力，逾期未整改的最高潜在行政罚款合计约 RMB 40 万元（每份最高 RMB 1 万元）。", pages: [191] },
      { id: "03707-ic-silver-sze", title: "银粉原材料锁价内控、独立内控审查及前次深交所辅导", fact: "针对光伏导电银浆主要原料银粉价格波动实施上下游同步锁价及白银期货经济对冲（未采用套期会计）；2021–2022 年曾完成深交所创业板辅导验收但未正式递表。", action: "已聘请独立内控顾问就主要业务流程完成上市内控审查及整改复核；董事及独家保荐人确认前次创业板辅导无遗留监管问询或中介分歧。", pages: [123, 200, 202] },
    ],
  },

  "offering:00977:2026-11-30": {
    roundId: "offering:00977:2026-11-30",
    code: "00977",
    issuer: "酷芯",
    phase: "bookbuilding",
    regimeTag: "主板 8.05(3) 端侧AI芯片 · 机制B",
    postShares: 34318068,
    offerShares: 3431850,
    refPriceHkd: 128.10,
    refPriceLabel: "指示区间中位 HK$128.10（HK$125.00–131.20 · 下调底价 HK$116.56）",
    fxHkdPerRmb: 1.1545,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1130/2026113000009.pdf",
    capTablePages: [124, 125, 227, 292],
    shareholdingSlices: [
      { key: "controlling", label: "单一最大股东一致行动组", sub: "沈泊博士 / 姚海平 / 钟琪及上海灵眸 / 慧眸 / 集轩 3 家员工平台", shares: 10144419, isPublic: false, isFreeFloat: false, lockup: "首6个月+法定12个月" },
      { key: "coreConnected", label: "主要股东兆易创新 GigaDevice", sub: "持股 11.50% 核心关连人士（319.9万H股 + 2026-07受让 74.7万未上市内资股）", shares: 3946342, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "高秉强教授 (5.33%) / 合肥国资系 (5.00%) / 三一华胥 (4.43%) / 湖南钧矽等", shares: 16795457, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者", sub: "未设基石投资者（100% 市场化建档）", shares: 0, isPublic: true, isFreeFloat: false, lockup: "无基石" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "初始 90.00%（3,088,650 股 · 机制 B）", shares: 3088650, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "初始 10.00%（343,200 股 · 机制 B 无强制回拨）", shares: 343200, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 20227307,
      publicPct: 58.94,
      publicRuleNote: "LR 19A.13A(1) 门槛 ≥25%（占 H 股类别 60.25%）",
      freeShares: 3431850,
      freePct: 10.00,
      freeHkdM: 439.62,
      freeRuleNote: "LR 19A.13C 门槛 ≥10% H股类别且 ≥HK$5,000万（占 H 股 10.22%，下调底价市值 HK$4.00亿）",
      lockupNote: "兆易创新保留 74.7万未上市股 · 存量股东锁12个月 · 无基石锁仓",
    },
    greenShoe: {
      status: "no_option",
      label: "不设绿鞋 · 无稳市安排",
      maxShares: 0,
      pctOfOffer: 0,
      stabilizingManager: "未设超额配股权",
      note: "采用机制 B 固定发行 3,431,850 股 H 股（每手 50 股），未设超额配股权或稳定价格行动。",
      sourcePage: 289,
    },
    preIpo: {
      roundsCount: "A轮至C轮及2026老股受让共 8 批次",
      earliestLabel: "A轮 2020-03（RMB 55.56/股 · 折让 49.93%）",
      earliestCostHkd: 64.14,
      lastLabel: "C轮 2026-04 产业增资（RMB 87.90/股 · 折让 20.78%）/ 2026-07受让（RMB 69.90）",
      lastCostHkd: 101.48,
      lockup: "上市起 12 个月法定禁售",
      note: "2022 年 B++ 轮投后估值 RMB 29.4亿（RMB 107.98/股），2025 年底 C 轮估值 RMB 27.1亿；按中位价 HK$128.10 计 C 轮账面约 1.26x (+26.2%)。",
      sourcePages: [116, 117],
    },
    cornerstoneSummary: {
      countLabel: "0 家（无基石配售）",
      lockupMonths: 0,
      amountHkdM: 0,
      note: "未设基石投资者，新发 3,431,850 股全数计入首日无禁售流通股（占 H 股类别 10.22%）。",
      sourcePage: 124,
    },
    valuationLadder: {
      prospectusPages: [116, 117],
      summaryText: "A 轮 RMB 10.6 亿 → B++ 轮 29.4 亿 → C 轮 27.1 亿 → 拟发行 38.08 亿（较 C 轮 +40.5%）",
      proposedLabel: "拟发行估值（中位价 HK$128.10 · 招股书 p.116）",
      points: [
        { label: "A轮", val: 10.6, note: "2020-03" },
        { label: "B轮", val: 18.4, note: "2020-12" },
        { label: "B+轮", val: 22.8, note: "2021-11" },
        { label: "B++轮", val: 29.4, note: "2022-11" },
        { label: "C轮", val: 27.1, note: "2026-04" },
        { label: "26年转让", val: 21.6, note: "老股受让" },
        { label: "拟发行", val: 38.08, note: "较C轮 +40.5%", proposed: true },
      ],
    },
    executionItems: [
      { id: "00977-labor-dispatch", title: "往绩期劳务派遣用工比例超逾 10% 上限及整改", fact: "往绩记录期内因短期订单测试及数据记录需求，部分时点聘用的劳务派遣人员超过用工总量 10% 法定上限（最高超额 19 人，潜在最高罚款 RMB 19 万元）；往绩期全员社保及住房公积金均已足额缴纳。", action: "公司已于 2026 年 1 月终止与第三方人力资源公司的劳务派遣协议并改为服务外包协议；期内未受劳动行政处罚。", pages: [192] },
      { id: "00977-unregistered-leases", title: "两份租赁协议未办理备案及独立内控顾问审阅", fact: "截至最后实际可行日期，2 份房屋租赁协议尚未完成主管部门登记备案（逾期未改每份潜在罚款 RMB 1,000–10,000 元）。", action: "2025 年 12 月聘请独立内控顾问开展内控审阅及缺陷整改，成立人资、财务与法务联合合规工作组，并修订《资产管理制度》增补租赁备案管理规范。", pages: [191] },
      { id: "00977-treasury-ic-rights", title: "闲置资金理财内控及上市前投资者赎回权终止", fact: "公司持有非上市金融资产（主要为固定利率短期银行存款及保本型理财产品）；历史融资协议曾授予投资者赎回权等特别权利。", action: "实施理财投资内控政策（仅限动用闲置资金、限定保本型产品并由董事会与财务部定期复核）；全部赎回权已于递表前终止（附 2027-12-31 前未完成上市等恢复条件）。", pages: [118, 194] },
    ],
  },

  "offering:09941:2026-11-16": {
    roundId: "offering:09941:2026-11-16",
    code: "09941",
    issuer: "先通医药-B",
    phase: "listed",
    regimeTag: "18A 放射性核素医药 · 已挂牌",
    postShares: 65609614,
    offerShares: 6561000,
    refPriceHkd: 52.00,
    refPriceLabel: "最终发售价 HK$52.00（下限定价 · 区间 HK$52.00–68.00）",
    fxHkdPerRmb: 1.0852,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1116/2026111600011.pdf",
    allotmentUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1123/2026112301691.pdf",
    capTablePages: [156, 157, 158],
    allotmentPages: [4, 7, 25],
    shareholdingSlices: [
      { key: "controlling", label: "单一最大股东一致行动组及员工平台", sub: "徐新盛先生等一致行动人及 5 家先通员工平台（各半转H / 未上市）", shares: 15962673, isPublic: false, isFreeFloat: false, lockup: "首6个月+法定12个月" },
      { key: "coreConnected", label: "非公众H股及未全流通内资股", sub: "非执董张英杰博士控制载体及未转H内资股（未上市股合计 2,458.24万股）", shares: 20102496, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "国寿疌泉成达 / 中信金石 / 茅台金石 / 国投广东等资深投资者全流通H股", shares: 22983445, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者", sub: "配发结果确认无基石投资者（0 股）", shares: 0, isPublic: true, isFreeFloat: false, lockup: "无基石" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "最终国际配售 5,904,900 股（含获 1C(1) 同意资管计划 49.07万股 · 认购 3.01倍）", shares: 5904900, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "最终 656,100 股（占发售 10.00% · 认购 5,228.77倍 · 机制 B 无回拨）", shares: 656100, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 29544445,
      publicPct: 45.03,
      publicRuleNote: "配发结果官披公众持股 45.03%（高于 LR 19A.13A 25% 规定）",
      freeShares: 6561000,
      freePct: 10.00,
      freeHkdM: 341.17,
      adjustedFreeShares: 6070300,
      adjustedFreeHkdM: 315.66,
      freeRuleNote: "无禁售新股 10.00%（HK$3.41亿）；扣关连客户承配 49.07万股后调整余量 607.03万股（HK$3.16亿）",
      lockupNote: "存量股东法定12个月禁售 · 零基石锁仓",
    },
    greenShoe: {
      status: "stabilising",
      label: "稳定期观察中（2026-11-24 挂牌）",
      maxShares: 984150,
      pctOfOffer: 15.0,
      stabilizingManager: "整体协调人 / 稳市商（自截止申请起30日内）",
      note: "授予最多 15% 超额配股权（约 984,150 股），稳定价格期至香港公开发售截止日后第 30 日（2026-12-19）。",
      sourcePage: 2,
    },
    preIpo: {
      roundsCount: "2017 新三板定增至 2025-01 增资共 10+ 轮",
      earliestLabel: "2017-01 定增（RMB 29.02/股 · 折合 HK$31.49）",
      earliestCostHkd: 31.49,
      lastLabel: "2025-01 末轮 疌泉成达增资（RMB 87.86/股 · 折合 HK$95.34）",
      lastCostHkd: 95.34,
      lockup: "上市起 12 个月法定禁售（至 2027-11-24）",
      note: "最终发售价 HK$52.00（对应总市值 HK$34.12亿 / RMB 31.44亿）较 2025-01 末轮投后估值（RMB 51.88亿）低约 39.4%。",
      sourcePages: [147, 148],
    },
    cornerstoneSummary: {
      countLabel: "0 家（无基石投资者）",
      lockupMonths: 0,
      amountHkdM: 0,
      note: "公开发售录得 5,228.77 倍认购，采用机制 B 维持 10% 公开 / 90% 国际，未设基石投资者。",
      sourcePage: 7,
    },
    valuationLadder: {
      prospectusPages: [147, 148],
      summaryText: "2017 定增 RMB 10.3 亿 → 2025-01 末轮 51.88 亿 → 发行市值 31.44 亿（较末轮 −39.4%）",
      proposedLabel: "发行市值（最终价 HK$52.00 · 招股书 p.147–148）",
      points: [
        { label: "17年定增", val: 10.3, note: "RMB 29.02/股" },
        { label: "20年9月", val: 14.3, note: "RMB 52.94/股" },
        { label: "21年2月", val: 20.6, note: "中金启德等" },
        { label: "21年10月", val: 30.19, note: "疌泉成达等" },
        { label: "23年6月", val: 45.88, note: "金石/国调等" },
        { label: "24年11月", val: 49.88, note: "RMB 87.86/股" },
        { label: "25年1月", val: 51.88, note: "末轮增资" },
        { label: "发行市值", val: 31.44, note: "较末轮 −39.4%", proposed: true },
      ],
    },
    executionItems: [
      { id: "09941-si-agency", title: "社保及住房公积金未足额供款与第三方机构代缴", fact: "往绩记录期内未为部分员工足额缴纳社保及住房公积金，并曾委托第三方人力资源机构为非设立实体所在地员工代缴。", action: "已取得主管部门信用证明且期内无行政处罚；截至 2026 年 7 月已覆盖绝大多数员工足额缴纳，预计于 2027 年 7 月前覆盖全员。", pages: [258, 259] },
      { id: "09941-radiation-permits", title: "放射性药品生产许可与辐射安全许可证续期管理", fact: "生产经营须持有《药品生产许可证》《放射性药品生产许可证》及生态环境部门核发的《辐射安全许可证》，其中绵阳基地辐射安全许可证将于 2026 年 12 月 26 日到期。", action: "临期辐射安全许可证等证照已提交续期申请，预计于 2026 年 12 月至 2027 年 1 月获换发新证，中国法律顾问确认续期无重大法律障碍。", pages: [260, 261] },
      { id: "09941-export-sanctions", title: "出口管制与国际制裁筛查披露及内控承诺", fact: "往绩期曾向列入未核实清单（UVL）或实体清单的 3 家境内主体发生小额销售或研发采购（单家总额 RMB 2,390–6,000 元，均未涉 EAR 管制物项）并间接采购俄源医用镱-176。", action: "相关零星境内交易主体均已停止合作；国际制裁法律顾问确认不构成违约或初级制裁活动，公司已向联交所作出募集资金制裁隔离承诺。", pages: [250, 251] },
    ],
  },

  "offering:06935:2026-11-05": {
    roundId: "offering:06935:2026-11-05",
    code: "06935",
    issuer: "国星宇航",
    phase: "listed",
    regimeTag: "主板 AI商业卫星 · 已挂牌",
    postShares: 602419740,
    offerShares: 30121000,
    refPriceHkd: 24.90,
    refPriceLabel: "最终发售价 HK$24.90（下限定价 · 区间 HK$24.90–33.20）",
    fxHkdPerRmb: 1.088,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1105/2026110500055.pdf",
    allotmentUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1112/2026111201542.pdf",
    capTablePages: [123, 124],
    allotmentPages: [3, 6, 16],
    shareholdingSlices: [
      { key: "controlling", label: "单一最大股东集团（陆川博士控制）", sub: "北京星融宇航 (9,005.3万) + 北京新时代空间 (3,859.4万) + 海口星算 (198.1万)", shares: 130628680, isPublic: false, isFreeFloat: false, lockup: "首6个月+法定12个月" },
      { key: "coreConnected", label: "非执董控制实体及未转H内资股", sub: "盛希泰博士控制洪泰系 (5,032.7万H股) 及其他未全流通内资股 (4,574.7万股)", shares: 96074710, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "银河产业 / 深创投 / 恒坤发展 / 晶科等独立股东全流通H股", shares: 345595350, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者（2 家获配）", sub: "锦信 (220.88万股 · TRS结构) + 晶科能源投资 (20.08万股)", shares: 2409600, isPublic: true, isFreeFloat: false, lockup: "6个月禁售" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "国际配售扣基石后 2,469.93万股（认购 1.79倍）", shares: 24699300, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "最终 3,012,100 股（占发售 10.00% · 认购 3.43倍）", shares: 3012100, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 375716350,
      publicPct: 62.37,
      publicRuleNote: "配发结果官披公众持股 62.37%（高于 LR 19A.13A 15% 门槛）",
      freeShares: 27711400,
      freePct: 4.60,
      freeHkdM: 690.01,
      freeRuleNote: "新发比例 5.00%，自由流通市值 HK$6.90亿 符合 LR 19A.13C(1)(b) ≥HK$6.0亿市值通道",
      lockupNote: "存量股东锁12个月 · 基石锁6个月（至 2027-05-13）",
    },
    greenShoe: {
      status: "not_exercised",
      label: "绿鞋及发售量调整权均未行使",
      maxShares: 4518100,
      pctOfOffer: 15.0,
      stabilizingManager: "国泰君安证券（香港）有限公司",
      note: "配发结果确认发售量调整权及超额配股权均未获行使（无超额分配），最终发行规模锁定 30,121,000 股（HK$7.50亿）。",
      sourcePage: 3,
    },
    preIpo: {
      roundsCount: "天使轮至 2026-04 Pre-IPO+++ 共 10 轮",
      earliestLabel: "天使轮（投后 RMB 0.95亿）",
      earliestCostHkd: 2.15,
      lastLabel: "2026-04 Pre-IPO+++ 末轮（RMB 20.20/股 · 折合 HK$21.98）",
      lastCostHkd: 21.98,
      lockup: "上市起 12 个月法定禁售（至 2027-11-13）",
      note: "末轮每股成本较最终发售价 HK$24.90 折让约 11.7%（初始账面 +13.3%）。",
      sourcePages: [108, 111, 115],
    },
    cornerstoneSummary: {
      countLabel: "2 家基石 · HK$6,000万",
      lockupMonths: 6,
      amountHkdM: 60.0,
      note: "锦信（2,208,800 股）及现有股东紧密联系人晶科能源投资（200,800 股），合计占发售股份 8.00%。",
      sourcePage: 6,
    },
    valuationLadder: {
      prospectusPages: [108, 109, 111, 115],
      summaryText: "天使轮 RMB 0.95 亿 → Pre-IPO+ 41.22 亿 → Pre-IPO+++ 115.54 亿 → 发行市值 137.88 亿（+19.3%）",
      proposedLabel: "发行市值（最终价 HK$24.90 · 招股书 p.108–111）",
      points: [
        { label: "天使轮", val: 0.95, note: "2019" },
        { label: "Pre-A2", val: 3.65, note: "" },
        { label: "A++轮", val: 15.80, note: "" },
        { label: "Pre-IPO2", val: 21.70, note: "" },
        { label: "Pre-IPO+", val: 41.22, note: "" },
        { label: "Pre-IPO++", val: 67.63, note: "" },
        { label: "Pre-IPO+++", val: 115.54, note: "2026-04" },
        { label: "发行市值", val: 137.88, note: "较末轮 +19.3%", proposed: true },
      ],
    },
    executionItems: [],
  },

  "offering:09917:2026-10-30": {
    roundId: "offering:09917:2026-10-30",
    code: "09917",
    issuer: "登临科技",
    phase: "listed",
    regimeTag: "18C 特专科技（未商业化 GPU） · 已挂牌",
    postShares: 60827518,
    offerShares: 6125000,
    refPriceHkd: 231.00,
    refPriceLabel: "最终发售价 HK$231.00（下限定价 · 区间 HK$231.00–288.00）",
    fxHkdPerRmb: 1.09,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000023.pdf",
    allotmentUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1109/2026110901211.pdf",
    capTablePages: [136, 137, 138],
    allotmentPages: [3, 6, 33],
    shareholdingSlices: [
      { key: "controlling", label: "控股股东及激励平台（18C 锁24个月）", sub: "李建文 / 王晨辉一致行动组及登临龙归 / 万华 / 凌霄激励平台", shares: 22028912, isPublic: false, isFreeFloat: false, lockup: "18C 24个月禁售" },
      { key: "coreConnected", label: "主要股东及江苏国资合并非公众盘", sub: "领航资深投资者 Beta Achieve (10.14%) + 江苏国资系存量 (562.1万) 及非公众基石华源/中方财团 (166.8万) + 海康未上市股", shares: 13578795, isPublic: false, isFreeFloat: false, lockup: "12个月 / 基石6个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "Welly Target / 中网投 / 海纳毓智等独立第三方股东全流通H股", shares: 20762886, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "计入公众股之独立基石投资者", sub: "基石总获配 279.80万股（45.68%），剔除江苏国资关连基石 166.81万股后净计公众基石", shares: 1129950, isPublic: true, isFreeFloat: false, lockup: "6个月禁售" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "国际配售 581.88万股扣全部基石 279.80万股后净额（认购 1.34倍）", shares: 3020725, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "最终 306,250 股（占发售 5.00% · 认购 2.11倍）", shares: 306250, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 25219811,
      publicPct: 41.46,
      publicRuleNote: "剔除江苏国资合并 >10% 非公众盘（含 2 家国资基石）后，公众持股 41.46%（门槛 15%）",
      freeShares: 3326975,
      freePct: 5.47,
      freeHkdM: 768.53,
      adjustedFreeShares: 1621600,
      adjustedFreeHkdM: 374.59,
      freeRuleNote: "无禁售公众盘 HK$7.69亿（满足 ≥HK$6.0亿）；再扣信托/资管关连承配后净余 162.16万股（HK$3.75亿）",
      lockupNote: "18C未商业化：控股及核心研发锁24个月 · 领航SII及存量锁12个月 · 基石锁6个月",
    },
    greenShoe: {
      status: "stabilising",
      label: "超额分配 612,500 股（10.0%）",
      maxShares: 918750,
      pctOfOffer: 15.0,
      overAllocatedShares: 612500,
      stabilizingManager: "整体协调人 / 稳市商",
      note: "国际配售实际超额分配 612,500 股 H 股（占初始发售 10.00%），可通过行使超额配股权或二级市场不高于 HK$231.00 买入平仓。",
      sourcePage: 3,
    },
    preIpo: {
      roundsCount: "A轮至 D2+++ 轮共 20 个子轮次",
      earliestLabel: "A轮 2018-03（RMB 5.52/股 · 折让 97.5%）",
      earliestCostHkd: 6.02,
      lastLabel: "D2++/D2+++ 末轮（RMB 131.44/股 · 折合 ~HK$143.27）",
      lastCostHkd: 143.27,
      lockup: "控股股东 24 个月（LR 18C.13/14） · 其余 Pre-IPO 12 个月",
      note: "按最终发售价 HK$231.00 计，A 轮初始账面达 38.4x，末轮 D2+++ 约 1.61x (+61.2%)。",
      sourcePages: [115, 116, 138],
    },
    cornerstoneSummary: {
      countLabel: "多席基石 · 获配 2,798,025 股（45.68%）",
      lockupMonths: 6,
      amountHkdM: 646.34,
      note: "合计认购 HK$6.46亿（占发售 45.68%），其中华源国际与苏州中方财团（166.81万股）因与存量江苏国资合并超 10% 归入非公众股。",
      sourcePage: 6,
    },
    valuationLadder: {
      prospectusPages: [115, 116],
      summaryText: "A 轮 RMB 1.28 亿 → D1 轮 66.0 亿 → D2+++ 轮 71.90 亿 → 发行市值 128.91 亿（+79.3%）",
      proposedLabel: "发行市值（最终价 HK$231.00 · 招股书 p.115–116）",
      points: [
        { label: "A轮", val: 1.28, note: "2018-06" },
        { label: "B+轮", val: 9.78, note: "2020-05" },
        { label: "C轮", val: 16.40, note: "2021-03" },
        { label: "D0轮", val: 30.95, note: "高通/海康等" },
        { label: "D0+轮", val: 60.26, note: "2021-12" },
        { label: "D1轮", val: 66.00, note: "2023-06" },
        { label: "D2轮", val: 59.96, note: "2025-10" },
        { label: "D2+++轮", val: 71.90, note: "2026-01" },
        { label: "发行市值", val: 128.91, note: "较末轮 +79.3%", proposed: true },
      ],
    },
    executionItems: [],
  },

  "offering:07672:2026-10-30": {
    roundId: "offering:07672:2026-10-30",
    code: "07672",
    issuer: "芯德半导体",
    phase: "listed",
    regimeTag: "主板 8.05(3) 先进封装 · 基石锁9个月",
    postShares: 1065624232,
    offerShares: 106562500,
    refPriceHkd: 8.88,
    refPriceLabel: "最终发售价 HK$8.88（区间内偏下 · HK$8.60–9.60）",
    fxHkdPerRmb: 1.09,
    prospectusUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000027.pdf",
    allotmentUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1109/2026110901273.pdf",
    capTablePages: [145, 146, 147],
    allotmentPages: [3, 5, 6, 19],
    shareholdingSlices: [
      { key: "controlling", label: "单一最大股东集团（张国栋等）", sub: "宁泰芯 / 宁浦芯 / 张先生 / 潘先生 / 刘先生（7,177.2万H股 + 1.675亿未上市股）", shares: 239240000, isPublic: false, isFreeFloat: false, lockup: "首6个月+法定12个月" },
      { key: "coreConnected", label: "江苏国资合并非公众盘及未上市股", sub: "南京新居/浦口产投等江苏国资合并 >10% (1.08亿H股) + 其余未全流通内资股 (9,768.5万股)", shares: 205730000, isPublic: false, isFreeFloat: false, lockup: "法定12个月" },
      { key: "preIpoPublic", label: "Pre-IPO 公众H股股东", sub: "晨壹泓彤 / 芯联芯 / 欣想荣成 / 国寿疌泉 / 小米长江 / 联发科 Gaintech 等全流通H股", shares: 514091732, isPublic: true, isFreeFloat: false, lockup: "法定12个月禁售" },
      { key: "cornerstone", label: "基石投资者（3 家 · 9个月禁售）", sub: "广发基金 (1,325.6万) + Maxwell (1,315.25万) + 国惠香港 (883.75万)", shares: 35246000, isPublic: true, isFreeFloat: false, lockup: "9个月禁售" },
      { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "国际配售 9,590.6万股扣基石后 6,066.0万股（认购 1.13倍）", shares: 60660000, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      { key: "hkPublic", label: "香港公开发售", sub: "最终 10,656,500 股（占发售 10.00% · 认购 9.84倍 · 未触发回拨）", shares: 10656500, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
    ],
    floatSummary: {
      publicShares: 620654232,
      publicPct: 58.24,
      publicRuleNote: "配发结果官披公众持股 58.24%（高于 LR 19A.13A 15.47%–16.37% 分级门槛）",
      freeShares: 71316500,
      freePct: 6.69,
      freeHkdM: 633.29,
      freeRuleNote: "配发结果官披自由流通市值 HK$6.3329亿（7,131.65万股 × HK$8.88），满足 LR 19A.13C(1)(b) ≥HK$6.0亿市值通道",
      lockupNote: "存量股东锁12个月 · 3家基石约定 9 个月禁售期（至 2027-08-10）",
    },
    greenShoe: {
      status: "no_option",
      label: "不设绿鞋 · 固定规模发行",
      maxShares: 0,
      pctOfOffer: 0,
      stabilizingManager: "未设超额配股权",
      note: "本次全球发售固定发行 106,562,500 股 H 股（募资总额 HK$9.4628亿），未授出超额配股权。",
      sourcePage: 3,
    },
    preIpo: {
      roundsCount: "2020-11 至 2025-09 多轮增资与老股转让",
      earliestLabel: "2020-11 首轮增资（RMB 1.00/注册资本）",
      earliestCostHkd: 1.09,
      lastLabel: "2025-08/09 末轮增资及转让（RMB 5.50–5.73/股 · 折合 HK$6.00–6.25）",
      lastCostHkd: 6.25,
      lockup: "上市起 12 个月法定禁售（至 2027-11-10）",
      note: "按最终发售价 HK$8.88 计，2025 年 9 月末轮（RMB 5.73/股）初始账面约 1.42x (+42.1%)。",
      sourcePages: [125, 126],
    },
    cornerstoneSummary: {
      countLabel: "3 家基石 · HK$3.13亿（占发售 33.08%）",
      lockupMonths: 9,
      amountHkdM: 312.98,
      note: "广发基金、Maxwell Technology 及国惠香港合计获配 35,246,000 股，禁售期约定为 9 个月。",
      sourcePage: 5,
    },
    valuationLadder: {
      prospectusPages: [125, 126],
      summaryText: "2020 增资 RMB 3.0 亿 → 2021-10 增资 42.73 亿 → 2025 末轮 52.75 亿 → 发行市值 86.81 亿（+64.6%）",
      proposedLabel: "发行市值（最终价 HK$8.88 · 招股书 p.125–126）",
      points: [
        { label: "20年11月", val: 3.00, note: "RMB 1.00" },
        { label: "21年6月", val: 6.10, note: "RMB 1.00" },
        { label: "21年8月", val: 35.00, note: "RMB 5.00" },
        { label: "21年10月", val: 42.73, note: "疌泉等" },
        { label: "23年6月", val: 44.58, note: "" },
        { label: "23年11月", val: 47.14, note: "RMB 5.50" },
        { label: "24年8月", val: 49.30, note: "" },
        { label: "25年8月", val: 52.75, note: "末轮增资" },
        { label: "发行市值", val: 86.81, note: "较末轮 +64.6%", proposed: true },
      ],
    },
    executionItems: [],
  },
};

function resolveIpoStructureProfile(roundId, ctx = {}) {
  const extLadder = ctx.dossier?.valuationLadder || ctx.row?.valuationLadder || ctx.facts?.valuationLadder || null;
  const direct = ctx.dossier?.capTableProfile || ctx.row?.capTableProfile || ctx.facts?.capTableProfile || IPO_PILOT_PROFILES[roundId];
  if (direct) return extLadder && !direct.valuationLadder ? { ...direct, valuationLadder: extLadder } : direct;

  // Truthful fallback synthesis for any other listed/paused deal from structured offer/float/shoe/cornerstone fields
  const d = ctx.dossier;
  const row = ctx.row;
  const f = ctx.facts;
  if (d && d.offer && d.float) {
    const o = d.offer, fl = d.float;
    const post = Number(o.postShares) || 0;
    const pub = Number(fl.officialPublicShares) || 0;
    const cs = Number(o.cornerstoneShares) || 0;
    const hkPub = Number(o.publicShares) || 0;
    const intlUnlocked = Math.max(0, Number(o.shares || 0) - hkPub - cs);
    const nonPub = post > pub && pub > 0 ? post - pub : 0;
    const preIpoPub = pub > 0 ? Math.max(0, pub - hkPub - intlUnlocked - cs) : 0;
    const canBuildRing = post > 0 && pub > 0 && (nonPub + preIpoPub + cs + intlUnlocked + hkPub === post);
    return {
      roundId,
      code: d.code || row?.code || "",
      issuer: d.issuer || row?.name || "",
      phase: "listed",
      regimeTag: d.issuerType || "港股主板上市",
      postShares: post,
      offerShares: o.shares,
      refPriceHkd: o.final,
      refPriceLabel: o.final ? `最终发售价 HK$${offeringNumber(o.final, 2)}` : "",
      prospectusUrl: d.prospectusUrl || "",
      allotmentUrl: d.allotmentUrl || "",
      capTablePages: [],
      allotmentPages: [],
      shareholdingSlices: canBuildRing ? [
        { key: "controlling", label: "非公众存量股东（控股/关连/未流通）", sub: "未计入港交所公众持股量之存量股份（合并披露口径）", shares: nonPub, isPublic: false, isFreeFloat: false, lockup: "法定禁售" },
        { key: "preIpoPublic", label: "计入公众股之存量H股/老股", sub: "计入 LR 8.08 公众持股但受上市前禁售限制", shares: preIpoPub, isPublic: true, isFreeFloat: false, lockup: "上市前股东禁售" },
        { key: "cornerstone", label: "基石投资者", sub: cs > 0 ? `${d.cornerstones?.length || ""} 席基石获配` : "无基石获配", shares: cs, isPublic: true, isFreeFloat: false, lockup: cs > 0 ? "6个月禁售" : "—" },
        { key: "intlExCornerstone", label: "国际配售无禁售机构盘", sub: "国际配售扣减基石后净额", shares: intlUnlocked, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
        { key: "hkPublic", label: "香港公开发售", sub: `最终分配 ${offeringNumber(hkPub)} 股`, shares: hkPub, isPublic: true, isFreeFloat: true, lockup: "首日无禁售" },
      ] : null,
      floatSummary: {
        publicShares: pub || null,
        publicPct: fl.officialPublicRatio ?? (post > 0 && pub > 0 ? (pub / post) * 100 : null),
        publicRuleNote: "配发结果公告披露公众持股口径",
        freeShares: fl.unlockedShares ?? (intlUnlocked + hkPub),
        freePct: post > 0 ? ((fl.unlockedShares ?? (intlUnlocked + hkPub)) / post) * 100 : null,
        freeHkdM: fl.officialFreeFloatHkd ? fl.officialFreeFloatHkd / 1e6 : (fl.unlockedHkd ? fl.unlockedHkd / 1e6 : ((intlUnlocked + hkPub) * (o.final || 0)) / 1e6),
        freeRuleNote: fl.officialFreeFloatHkd ? "配发结果官披自由流通市值" : "按无禁售发售股份 × 最终发售价折算",
        lockupNote: cs > 0 ? "存量股东禁售 + 基石 6 个月禁售" : "存量股东法定禁售",
      },
      greenShoe: row ? {
        status: row.shoe?.value || (row.actualStatus === "stabilising" ? "stabilising" : "unknown"),
        label: p0ShoeLabel(row) || "待稳市期届满公告核实",
        maxShares: null,
        pctOfOffer: null,
        stabilizingManager: "见招股书及稳市公告",
        note: row.actual?.gross?.value && row.offered?.gross?.value
          ? `绿鞋前募资 HK$${feeRosterMillion(row.offered.gross.value)}百万 → 鞋后实际 HK$${feeRosterMillion(row.actual.gross.value)}百万`
          : "按港交所配发结果及稳市期结束公告跟踪超额配股权行使情况。",
      } : null,
      preIpo: null,
      cornerstoneSummary: cs > 0 ? {
        countLabel: `${d.cornerstones?.length || "多"} 席基石 · ${offeringNumber(cs)} 股`,
        lockupMonths: 6,
        amountHkdM: (cs * (o.final || 0)) / 1e6,
        note: "按最终发售价及适用的禁售期限跟踪基石投资账面/封顶回报。",
      } : null,
      executionItems: [],
    };
  }

  if (row && row.route === "listed_offering") {
    const csCov = ensureCornerstoneCache().coverageOfferByRound.get(roundId);
    return {
      roundId,
      code: row.code,
      issuer: row.name,
      phase: "listed",
      regimeTag: row.isAH ? "A+H 双重上市" : (row.issuerType === "h_share" ? "H股上市" : "红筹/境外注册主板"),
      postShares: row.postShares || null,
      offerShares: Number(row.offered?.shares?.value) || row.offerShares || null,
      refPriceHkd: Number(row.offered?.price?.value) || csCov?.priceHkd || null,
      shareholdingSlices: null,
      floatSummary: null,
      greenShoe: {
        status: row.shoe?.value || (row.actualStatus === "stabilising" ? "stabilising" : "unknown"),
        label: p0ShoeLabel(row) || "待稳市公告核实",
        maxShares: null,
        pctOfOffer: null,
        stabilizingManager: "见稳市期结束公告",
        note: row.actual?.gross?.value && row.offered?.gross?.value
          ? `绿鞋前基础募资 HK$${feeRosterMillion(row.offered.gross.value)}百万 → 绿鞋后实际募资 HK$${feeRosterMillion(row.actual.gross.value)}百万。`
          : "基础发行规模已核入费用总表；鞋后实际额按稳市期届满公告核定。",
      },
      preIpo: null,
      cornerstoneSummary: csCov && csCov.status === "known" ? {
        countLabel: `${(csCov.allocations || []).length || "已披露"} 笔基石 · ${formatCornerstoneAllotmentAmount(csCov.amountHkd)}`,
        lockupMonths: 6,
        amountHkdM: Number(csCov.amountHkd || 0) / 1e6,
        note: "点击下方基石机构可跳转查阅跨项目单笔 Ticket 与累计封顶回报。",
      } : null,
      executionItems: [],
    };
  }
  return null;
}

function ipoPolarToCartesian(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function ipoDonutArcPath(cx, cy, rIn, rOut, startDeg, endDeg) {
  const span = Math.max(0, endDeg - startDeg);
  if (span <= 0.02) return "";
  if (span >= 359.92) {
    const mid = startDeg + 179.96;
    return `${ipoDonutArcPath(cx, cy, rIn, rOut, startDeg, mid)} ${ipoDonutArcPath(cx, cy, rIn, rOut, mid, startDeg + 359.92)}`;
  }
  const [x1, y1] = ipoPolarToCartesian(cx, cy, rOut, startDeg);
  const [x2, y2] = ipoPolarToCartesian(cx, cy, rOut, endDeg);
  const [x3, y3] = ipoPolarToCartesian(cx, cy, rIn, endDeg);
  const [x4, y4] = ipoPolarToCartesian(cx, cy, rIn, startDeg);
  const large = span > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOut} ${rOut} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rIn} ${rIn} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
}

function formatSharesCompactCn(shares) {
  const n = Number(shares);
  if (!Number.isFinite(n) || n <= 0) return "0 股";
  if (n >= 1e8) return `${(n / 1e8).toFixed(2)}亿股`;
  if (n >= 1e4) return `${(n / 1e4).toLocaleString("en-HK", { maximumFractionDigits: 1 })}万股`;
  return `${offeringNumber(n)} 股`;
}

function renderIpoCapTableRingModule(profile) {
  if (!profile || !Array.isArray(profile.shareholdingSlices) || !profile.shareholdingSlices.length || !profile.postShares) {
    return "";
  }
  const post = Number(profile.postShares);
  const slices = profile.shareholdingSlices;
  const fl = profile.floatSummary || {};
  const cx = 140, cy = 140;
  let cursor = 0;
  const sliceGeom = slices.map((s) => {
    const pct = post > 0 ? (s.shares / post) * 100 : 0;
    const sweep = (pct / 100) * 360;
    const start = cursor;
    const end = cursor + sweep;
    cursor = end;
    return { ...s, pct, start, end, color: IPO_SLICE_PALETTE[s.key] || "#64748b" };
  });

  // Ring 1 (Inner r=54..80): 6 Shareholding Identity slices
  const innerPaths = sliceGeom.filter(s => s.shares > 0).map(s => {
    const gap = (s.end - s.start) > 2.2 ? 0.55 : 0.1;
    const d = ipoDonutArcPath(cx, cy, 54, 80, s.start + gap / 2, s.end - gap / 2);
    return `<path class="ipo-ring-arc" data-ipo-slice="${escapeHtml(s.key)}" d="${d}" fill="${s.color}"><title>${escapeHtml(s.label)}：${offeringNumber(s.shares)} 股（${s.pct.toFixed(2)}% · ${s.lockup}）</title></path>`;
  }).join("");

  // Ring 2 (Middle r=86..100): Non-Public vs HKEX Public Float (LR 8.08 / 19A.13A)
  const pubSlices = sliceGeom.filter(s => s.isPublic && s.shares > 0);
  const nonPubSlices = sliceGeom.filter(s => !s.isPublic && s.shares > 0);
  const nonPubStart = nonPubSlices.length ? nonPubSlices[0].start : 0;
  const nonPubEnd = nonPubSlices.length ? nonPubSlices.at(-1).end : 0;
  const pubStart = pubSlices.length ? pubSlices[0].start : nonPubEnd;
  const pubEnd = pubSlices.length ? pubSlices.at(-1).end : 360;

  const midRingPaths = [
    nonPubEnd > nonPubStart ? `<path class="ipo-ring-arc" d="${ipoDonutArcPath(cx, cy, 86, 100, nonPubStart + 0.3, nonPubEnd - 0.3)}" fill="#cbd5e1" opacity="0.62"><title>非公众持股（不计入 LR 8.08）：${(100 - (fl.publicPct || 0)).toFixed(2)}%</title></path>` : "",
    pubEnd > pubStart ? `<path class="ipo-ring-arc" d="${ipoDonutArcPath(cx, cy, 86, 100, pubStart + 0.3, pubEnd - 0.3)}" fill="#1e40af"><title>港交所公众持股（LR 8.08 / 19A.13A）：${offeringNumber(fl.publicShares || 0)} 股（${(fl.publicPct || 0).toFixed(2)}%）</title></path>` : "",
  ].join("");

  // Ring 3 (Outer r=106..119): Locked Public (Pre-IPO Public + Cornerstone) vs Day-1 Free Float (LR 8.08A / 19A.13C)
  const lockedPub = sliceGeom.filter(s => s.isPublic && !s.isFreeFloat && s.shares > 0);
  const freeSlices = sliceGeom.filter(s => s.isFreeFloat && s.shares > 0);
  const outerRingPaths = [
    nonPubEnd > nonPubStart ? `<path d="${ipoDonutArcPath(cx, cy, 106, 119, nonPubStart + 0.3, nonPubEnd - 0.3)}" fill="#f1f5f9"></path>` : "",
    lockedPub.length ? `<path class="ipo-ring-arc" d="${ipoDonutArcPath(cx, cy, 106, 119, lockedPub[0].start + 0.3, lockedPub.at(-1).end - 0.3)}" fill="url(#ipoLockedPubHatch-${escapeHtml(profile.code)})" stroke="#d97706" stroke-width="0.6"><title>受禁售限制之公众股（Pre-IPO 12M / 基石 6-9M）：不计入首日自由流通</title></path>` : "",
    freeSlices.length ? `<path class="ipo-ring-arc" d="${ipoDonutArcPath(cx, cy, 106, 119, freeSlices[0].start + 0.3, freeSlices.at(-1).end - 0.3)}" fill="#10b981"><title>首日无禁售自由流通盘（LR 8.08A / 19A.13C）：${offeringNumber(fl.freeShares || 0)} 股（${(fl.freePct || 0).toFixed(2)}% · 约 HK$${offeringNumber(fl.freeHkdM || 0, 1)}百万）</title></path>` : "",
  ].join("");

  const patId = `ipoLockedPubHatch-${escapeHtml(profile.code)}`;
  const svgHtml = `<svg class="ipo-ring-svg" viewBox="0 0 280 280" role="img" aria-label="${escapeHtml(profile.issuer)} 发行后股东构成、公众持股与首日自由流通三环嵌套图">
    <defs>
      <pattern id="${patId}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#fef3c7"></rect>
        <line x1="0" y1="0" x2="0" y2="6" stroke="#d97706" stroke-width="2"></line>
      </pattern>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="50" fill="#ffffff"></circle>
    ${outerRingPaths}
    ${midRingPaths}
    ${innerPaths}
    <text x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#64748b">公众持股 LR 8.08</text>
    <text x="${cx}" y="${cy + 1}" text-anchor="middle" font-family="var(--font-mono)" font-size="17" font-weight="800" fill="#0f172a">${(fl.publicPct || 0).toFixed(2)}%</text>
    <line x1="${cx - 28}" y1="${cy + 9}" x2="${cx + 28}" y2="${cy + 9}" stroke="#e2e8f0" stroke-width="1"></line>
    <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="9" font-weight="650" fill="#047857">首日流通 ${(fl.freePct || 0).toFixed(2)}%</text>
    <text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="600" fill="#64748b">HK$${offeringNumber(fl.freeHkdM || 0, 0)}M</text>
  </svg>`;

  const srcLinks = [
    ...(profile.capTablePages || []).map(p => profile.prospectusUrl ? feeRosterSource(`${profile.prospectusUrl}#page=${p}`, `招股书 p.${p} ↗`) : ""),
    ...(profile.allotmentPages || []).map(p => profile.allotmentUrl ? feeRosterSource(`${profile.allotmentUrl}#page=${p}`, `配发结果 p.${p} ↗`) : ""),
  ].filter(Boolean).join(" ");

  const tableRowsHtml = sliceGeom.map(s => {
    const pubBadge = s.isPublic
      ? `<span class="ipo-float-tag is-yes">✓ 公众</span>`
      : `<span class="ipo-float-tag is-no">非公众</span>`;
    const freeBadge = s.isFreeFloat
      ? `<span class="ipo-float-tag is-free">✓ 首日流通</span>`
      : (s.isPublic ? `<span class="ipo-float-tag is-locked">禁售锁仓</span>` : `<span class="ipo-float-tag is-no">受限</span>`);
    return `<tr data-ipo-slice="${escapeHtml(s.key)}"${s.shares === 0 ? ' style="opacity:0.52"' : ""}>
      <td><div class="ipo-slice-cell"><i class="ipo-slice-swatch" style="background:${s.color}"></i><div class="ipo-slice-label"><strong>${escapeHtml(s.label)}</strong><small>${escapeHtml(s.sub || "")}</small></div></div></td>
      <td class="col-num" title="${offeringNumber(s.shares)} 股"><strong>${escapeHtml(formatSharesCompactCn(s.shares))}</strong></td>
      <td class="col-num"><strong>${s.pct.toFixed(2)}%</strong></td>
      <td>${pubBadge}</td>
      <td>${freeBadge} <small style="color:var(--muted);font-size:10px">${escapeHtml(s.lockup)}</small></td>
    </tr>`;
  }).join("");

  return `<section class="deal-section ipo-cap-module" id="captable-float" aria-label="发行后股东构成与流通口径嵌套图">
    <div class="ipo-cap-header">
      <div>
        <h3>发行后股东构成与流通口径嵌套图</h3>
        <p>${escapeHtml(profile.regimeTag || "")}${profile.refPriceLabel ? ` · ${escapeHtml(profile.refPriceLabel)}` : ""}</p>
      </div>
      <div class="consolidated-page-links">${srcLinks}</div>
    </div>
    <div class="ipo-cap-grid">
      <div class="ipo-ring-stage">
        ${svgHtml}
        <div class="ipo-ring-key" aria-label="三环图例说明">
          <span><b>内环</b> 6类股东身份构成 (100%)</span>
          <span><i style="background:#1e40af"></i><b>中环</b> 公众持股 LR 8.08 (${(fl.publicPct || 0).toFixed(2)}%)</span>
          <span><i style="background:#f59e0b"></i><b>外环斜纹</b> 禁售公众股 (Pre-IPO/基石)</span>
          <span><i style="background:#10b981"></i><b>外环实心</b> 首日无禁售流通 (${(fl.freePct || 0).toFixed(2)}%)</span>
        </div>
      </div>
      <div>
        <table class="ipo-cap-table">
          <thead>
            <tr>
              <th>股东层级与身份（绿鞋前口径）</th>
              <th class="col-num">持股数量</th>
              <th class="col-num">占总股本</th>
              <th>公众股 (8.08)</th>
              <th>首日自由流通 (8.08A) / 禁售</th>
            </tr>
          </thead>
          <tbody>${tableRowsHtml}</tbody>
        </table>
        <div class="ipo-float-kpi-strip">
          <div class="ipo-float-kpi">
            <span>发售后总股本</span>
            <strong>${escapeHtml(formatSharesCompactCn(post))}</strong>
            <small>本次发售 ${escapeHtml(formatSharesCompactCn(profile.offerShares))}（${((profile.offerShares / post) * 100).toFixed(2)}%）</small>
          </div>
          <div class="ipo-float-kpi is-public">
            <span>港交所公众持股 (LR 8.08)</span>
            <strong>${(fl.publicPct || 0).toFixed(2)}% · ${escapeHtml(formatSharesCompactCn(fl.publicShares))}</strong>
            <small>${escapeHtml(fl.publicRuleNote || "")}</small>
          </div>
          <div class="ipo-float-kpi is-free">
            <span>首日无禁售流通 (LR 8.08A)</span>
            <strong>${(fl.freePct || 0).toFixed(2)}% · HK$${offeringNumber(fl.freeHkdM || 0, 1)}M</strong>
            <small>${escapeHtml(fl.freeRuleNote || "")}</small>
          </div>
          <div class="ipo-float-kpi">
            <span>禁售解禁阶梯</span>
            <strong style="font-size:12px;font-family:var(--font-sans)">${escapeHtml(fl.lockupNote || "法定禁售")}</strong>
            <small>悬停圆环或表格行可联动高亮对应股份层级</small>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function ipoResolveMarketBenchmarkPrice(profile, row, record) {
  if (profile.phase !== "listed") {
    return {
      px: profile.refPriceHkd || null,
      basisLabel: profile.phase === "paused" ? "按原招股采用价测算" : "按招股中位价测算",
      isLive: false,
      date: "",
    };
  }
  const q = csQuoteStore.get(profile.roundId);
  if (q && q.status === "ready" && Number.isFinite(q.closeHkd) && q.closeHkd > 0) {
    return {
      px: q.closeHkd,
      basisLabel: q.unlocked ? `解禁封顶价 HK$${offeringNumber(q.closeHkd, 2)} (${q.priceDate})` : `最新市价 HK$${offeringNumber(q.closeHkd, 2)} (${q.priceDate})`,
      isLive: true,
      unlocked: Boolean(q.unlocked),
      date: q.priceDate || "",
    };
  }
  const closeQ = listingDebutClose(record, row);
  if (closeQ && Number.isFinite(Number(closeQ.price)) && Number(closeQ.price) > 0) {
    const p = Number(closeQ.price);
    return {
      px: p,
      basisLabel: `首日收市 HK$${offeringNumber(p, 2)}`,
      isLive: true,
      unlocked: false,
      date: row?.listingDate || "",
    };
  }
  return {
    px: profile.refPriceHkd || null,
    basisLabel: profile.refPriceHkd ? `发行定价 HK$${offeringNumber(profile.refPriceHkd, 2)}（行情加载中）` : "待核价",
    isLive: false,
    date: "",
  };
}

function renderIpoShoeAndReturnsModule(profile, ctx = {}) {
  if (!profile || (!profile.greenShoe && !profile.preIpo && !profile.cornerstoneSummary)) return "";
  const shoe = profile.greenShoe;
  const pre = profile.preIpo;
  const cs = profile.cornerstoneSummary;
  const row = ctx.row;
  const record = ctx.record;
  const bench = ipoResolveMarketBenchmarkPrice(profile, row, record);
  const offerPx = Number(profile.refPriceHkd) || Number(row?.offered?.price?.value) || null;

  // Shoe card
  let shoeTone = "is-none";
  if (shoe) {
    const st = String(shoe.status || "");
    if (["full_exercised", "full", "exercised"].includes(st)) shoeTone = "is-full";
    else if (["partially_exercised", "partial", "option_granted"].includes(st)) shoeTone = "is-partial";
    else if (st === "stabilising") shoeTone = "is-stabilising";
  }
  const shoeDocUrl = profile.allotmentUrl || profile.prospectusUrl || "";
  const shoeSrcLink = shoe?.sourcePage && shoeDocUrl
    ? feeRosterSource(`${shoeDocUrl}#page=${shoe.sourcePage}`, `原件 p.${shoe.sourcePage} ↗`)
    : (row?.actual?.gross?.sources?.[0]?.url ? feeRosterSource(`${row.actual.gross.sources[0].url}#page=${row.actual.gross.sources[0].page || 1}`, "稳市公告 ↗") : "");

  const offeredGross = Number(row?.offered?.gross?.value) || (profile.offerShares && offerPx ? profile.offerShares * offerPx : null);
  const actualGross = Number(row?.actual?.gross?.value) || null;

  const shoeCardHtml = shoe ? `<article class="ipo-subcard">
    <div class="ipo-subcard-head">
      <h4>绿鞋（超额配股权）与稳市机制</h4>
      <span class="ipo-shoe-pill ${shoeTone}">${escapeHtml(shoe.label || "待披露")}</span>
    </div>
    <dl class="ipo-kv-list">
      <div><dt>超额配股上限</dt><dd>${shoe.maxShares != null ? (shoe.maxShares > 0 ? `最多 ${offeringNumber(shoe.maxShares)} 股（初始发售 ${shoe.pctOfOffer}%）` : "0 股（不设超额配股权）") : (actualGross && offeredGross ? `鞋后较基础变动 ${(((actualGross - offeredGross) / offeredGross) * 100).toFixed(2)}%` : "按国际包销协议上限 15%")}</dd></div>
      ${shoe.overAllocatedShares ? `<div><dt>国际配售超额分配</dt><dd>${offeringNumber(shoe.overAllocatedShares)} 股（占初始发售 ${((shoe.overAllocatedShares / profile.offerShares) * 100).toFixed(2)}%）</dd></div>` : ""}
      <div><dt>稳定价格经办人</dt><dd>${escapeHtml(shoe.stabilizingManager || "—")}</dd></div>
      ${offeredGross ? `<div><dt>募资规模对照</dt><dd>绿鞋前 HK$${offeringNumber(offeredGross / 1e6, 2)}M${actualGross ? ` → 鞋后实际 HK$${offeringNumber(actualGross / 1e6, 2)}M` : ""}</dd></div>` : ""}
    </dl>
    <p style="margin:8px 0 0;font-size:11px;color:var(--muted);line-height:1.45">${escapeHtml(shoe.note || "")} ${shoeSrcLink}</p>
  </article>` : "";

  // Returns comparison card (Pre-IPO Early + Pre-IPO Last Round + Cornerstone)
  const fmtRetBadge = (costHkd, targetPx, showMoic = true) => {
    if (!Number.isFinite(costHkd) || costHkd <= 0 || !Number.isFinite(targetPx) || targetPx <= 0) {
      return `<div class="ipo-ret-val"><strong class="is-flat">—</strong><small>待核价</small></div>`;
    }
    const mult = targetPx / costHkd;
    const pct = (mult - 1) * 100;
    const cls = pct > 0.05 ? "is-up" : pct < -0.05 ? "is-down" : "is-flat";
    const sign = pct > 0 ? "+" : pct < 0 ? "−" : "";
    return `<div class="ipo-ret-val"><strong class="${cls}">${showMoic ? `${mult.toFixed(2)}x (${sign}${Math.abs(pct).toFixed(1)}%)` : `${sign}${Math.abs(pct).toFixed(1)}%`}</strong><small>成本 ~HK$${offeringNumber(costHkd, 2)}/股</small></div>`;
  };

  const retRows = [];
  if (pre) {
    if (Number.isFinite(pre.earliestCostHkd)) {
      retRows.push(`<div class="ipo-ret-row"><div class="ipo-ret-who"><strong>首轮 Pre-IPO 股东</strong><small>${escapeHtml(pre.earliestLabel || "")}</small></div>${fmtRetBadge(pre.earliestCostHkd, bench.px, true)}</div>`);
    }
    if (Number.isFinite(pre.lastCostHkd)) {
      const ipoDiffNote = offerPx && bench.px && bench.px !== offerPx
        ? ` · 发行价时 ${(((offerPx / pre.lastCostHkd) - 1) * 100 >= 0 ? "+" : "")}${(((offerPx / pre.lastCostHkd) - 1) * 100).toFixed(1)}%`
        : "";
      retRows.push(`<div class="ipo-ret-row"><div class="ipo-ret-who"><strong>末轮 Pre-IPO 股东</strong><small>${escapeHtml(pre.lastLabel || "")}${escapeHtml(ipoDiffNote)}</small></div>${fmtRetBadge(pre.lastCostHkd, bench.px, true)}</div>`);
    }
  }
  if (cs) {
    if (cs.amountHkdM > 0 && offerPx) {
      const csRetHtml = profile.phase === "listed" && bench.isLive && bench.px
        ? (() => {
            const pct = ((bench.px - offerPx) / offerPx) * 100;
            const pnlM = cs.amountHkdM * (pct / 100);
            const cls = pct > 0.05 ? "is-up" : pct < -0.05 ? "is-down" : "is-flat";
            const sign = pct > 0 ? "+" : pct < 0 ? "−" : "";
            return `<div class="ipo-ret-val"><strong class="${cls}">${sign}${Math.abs(pct).toFixed(1)}% (${sign}HK$${Math.abs(pnlM).toFixed(1)}M)</strong><small>认购价 HK$${offeringNumber(offerPx, 2)} · 禁售${cs.lockupMonths}个月</small></div>`;
          })()
        : `<div class="ipo-ret-val"><strong class="is-flat">${profile.phase === "paused" ? "延期未交割" : "按最终发售价入场"}</strong><small>认购 HK$${offeringNumber(cs.amountHkdM, 1)}M · 禁售${cs.lockupMonths}个月</small></div>`;
      retRows.push(`<div class="ipo-ret-row"><div class="ipo-ret-who"><strong>基石投资者（${escapeHtml(cs.countLabel)}）</strong><small>${escapeHtml(cs.note || "")}</small></div>${csRetHtml}</div>`);
    } else {
      retRows.push(`<div class="ipo-ret-row"><div class="ipo-ret-who"><strong>基石投资者（0 家）</strong><small>${escapeHtml(cs.note || "本轮未引入基石配售")}</small></div><div class="ipo-ret-val"><strong class="is-flat">无基石锁仓</strong><small>100% 市场化分销</small></div></div>`);
    }
  }

  const preSrcLinks = (pre?.sourcePages || []).map(p => profile.prospectusUrl ? feeRosterSource(`${profile.prospectusUrl}#page=${p}`, `Pre-IPO p.${p} ↗`) : "").join(" ");
  const returnsCardHtml = retRows.length ? `<article class="ipo-subcard" data-ipo-returns-card="${escapeHtml(profile.roundId)}">
    <div class="ipo-subcard-head">
      <h4>Pre-IPO 与基石投资者回报对照</h4>
      <span class="ipo-shoe-pill is-none">${escapeHtml(bench.basisLabel)}</span>
    </div>
    <div>${retRows.join("")}</div>
    ${pre?.note ? `<p style="margin:8px 0 0;font-size:11px;color:var(--muted);line-height:1.45">${escapeHtml(pre.note)} ${preSrcLinks}</p>` : ""}
  </article>` : "";

  if (!shoeCardHtml && !returnsCardHtml) return "";
  return `<section class="deal-section" id="shoe-returns" aria-label="绿鞋行使与投资者回报追踪">
    <div class="ipo-shoe-return-grid"${!shoeCardHtml || !returnsCardHtml ? ' style="grid-template-columns:minmax(0,1fr)"' : ""}>
      ${shoeCardHtml}
      ${returnsCardHtml}
    </div>
  </section>`;
}

function renderIpoExecutionModule(profile) {
  const items = profile?.executionItems;
  if (!Array.isArray(items) || !items.length) return "";
  const docUrl = profile.prospectusUrl || "";
  return `<section class="deal-section" id="execution" aria-label="招股书合规、内控与资质披露">
    <header><h3>招股书合规、内控与资质披露（${items.length} 项）</h3></header>
    ${items.map(x => `<article class="deal-execution">
      <div class="deal-exec-head">
        <h4><span class="exec-ref-tag">合规披露</span>${escapeHtml(x.title)}</h4>
        <button type="button" class="exec-ref-search-btn" data-exec-search="${escapeHtml(x.title)}">检索同类披露 ⌕</button>
      </div>
      <p>${escapeHtml(x.fact)}</p>
      ${x.action ? `<p class="deal-execution-action">${escapeHtml(x.action)}</p>` : ""}
      ${docUrl && Array.isArray(x.pages) && x.pages.length ? `<div class="consolidated-page-links">${x.pages.map(p => feeRosterSource(`${docUrl}#page=${p}`, `招股书 p.${p} ↗`)).join(" ")}</div>` : ""}
    </article>`).join("")}
  </section>`;
}

function refreshActiveDossierLiveReturns() {
  const root = document.getElementById("dossierCards");
  if (!root || state.view !== "dossiers") return;
  const round = state.roundId || state.dossierId;
  if (!round) return;
  const container = root.querySelector("#shoe-returns");
  if (!container) return;
  const row = findAnyOfferingRound(round);
  const full = eligibleOfferingDossiers().find(d => d.roundId === round);
  const record = row ? state.data?.records?.find(r => r.id === row.issuerId) : null;
  const profile = resolveIpoStructureProfile(round, { row, dossier: full, record });
  if (!profile) return;
  const tmp = document.createElement("div");
  tmp.innerHTML = renderIpoShoeAndReturnsModule(profile, { row, dossier: full, record });
  const next = tmp.firstElementChild;
  if (next) container.replaceWith(next);
}

// Delegated <0.1ms cross-highlight between 3-Ring SVG arcs and Cap-Table rows
if (typeof document !== "undefined") {
  let activeSliceHost = null;
  let activeSliceKey = "";
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest?.("[data-ipo-slice]");
    if (!t) {
      if (activeSliceHost) {
        activeSliceHost.querySelectorAll(".is-hovered").forEach(el => el.classList.remove("is-hovered"));
        activeSliceHost = null;
        activeSliceKey = "";
      }
      return;
    }
    const host = t.closest(".ipo-cap-module");
    const key = t.dataset.ipoSlice || "";
    if (host === activeSliceHost && key === activeSliceKey) return;
    if (activeSliceHost) activeSliceHost.querySelectorAll(".is-hovered").forEach(el => el.classList.remove("is-hovered"));
    activeSliceHost = host;
    activeSliceKey = key;
    if (host && key) {
      host.querySelectorAll(`[data-ipo-slice="${CSS.escape(key)}"]`).forEach(el => el.classList.add("is-hovered"));
    }
  }, { passive: true });
}
function renderDossier(d) {
 const row=eligibleFeeRoster().find(r=>r.id===d.roundId),f=eligibleOfferingFees().find(f=>f.roundId===d.roundId),o=d.offer,fl=d.float;
 const money=n=>`<span title="HKD ${offeringNumber(Number(n),2)}">${feeRosterMillion(n)}</span>`;
 const src=(url,p,label='p.')=>feeRosterSource(`${url}#page=${p}`,`${label}${p}`);
 const stat=(name,value)=>`<div><dt>${name}</dt><dd>${value}</dd></div>`;
 const exactRow=(label,shares,hkd)=>`<tr><th scope="row">${label}</th><td class="col-num" title="${offeringNumber(shares)} 股">${offeringNumber(shares/1e6,1)}</td><td class="col-num">${money(hkd)}</td></tr>`;
 const spCur=f.contractTerms.sponsorFee?.currency||'HKD',spVal=Number(f.contractTerms.sponsorFee?.value);
 const spDisplay=`<span title="${escapeHtml(spCur)} ${offeringNumber(spVal)}">${escapeHtml(formatChineseUnitAmount(spVal,spCur))}</span>`;
 const execPages=[...new Set(d.execution.flatMap(x=>x.pages||[]))];
 const rosterSponsorId=row?.institutions?.[0]?.sponsorId||'';
 const sponsorLineHtml=d.sponsors.map((s,idx)=>{
  const spId=(row?.institutions?.[idx]?.sponsorId)||sponsorIdForName(s.name)||rosterSponsorId;
  return spId
   ? `<button type="button" class="sponsor-jump-link" data-global-firm="${escapeHtml(spId)}" title="${escapeHtml(s.name)} · 查看保荐人龙虎榜">${escapeHtml(s.role)}：${escapeHtml(s.name)} ↗</button>`
   : `<span title="${escapeHtml(s.name)}">${escapeHtml(s.role)}：${escapeHtml(s.name)}</span>`;
 }).join(' · ');
 const unlockedOfPub = fl.officialPublicShares ? fl.unlockedShares / fl.officialPublicShares * 100 : 0;
 const adjustedOfPub = fl.officialPublicShares ? fl.adjustedShares / fl.officialPublicShares * 100 : 0;
 const floatWaterfallHtml = `<div class="float-waterfall" role="img" aria-label="港交所公众持股至上市无禁售公众股，再扣现有股东及关联承配后余量三阶瀑布">
  <div class="float-wf-row is-official">
   <div class="float-wf-meta"><strong>① 港交所公众持股</strong><span class="col-num">${offeringNumber(fl.officialPublicShares / 1e8, 2)}亿股 · 占总股本 ${offeringNumber(fl.officialPublicRatio, 2)}%</span></div>
   <div class="float-wf-track"><i style="width:100%"></i></div>
  </div>
  <div class="float-wf-row is-unlocked">
   <div class="float-wf-meta"><strong>② 上市无禁售公众股</strong><span class="col-num">${offeringNumber(fl.unlockedShares / 1e4, 0)}万股 · HKD ${offeringNumber(fl.unlockedHkd / 1e8, 2)}亿（占公众股 ${offeringNumber(unlockedOfPub, 1)}%）</span></div>
   <div class="float-wf-track"><i style="width:${Math.max(7, unlockedOfPub).toFixed(1)}%"></i></div>
  </div>
  <div class="float-wf-row is-adjusted">
   <div class="float-wf-meta"><strong>③ 扣现有股东及关联承配余量</strong><span class="col-num">${offeringNumber(fl.adjustedShares / 1e4, 0)}万股 · HKD ${offeringNumber(fl.adjustedHkd / 1e8, 2)}亿（占公众股 ${offeringNumber(adjustedOfPub, 1)}%）</span></div>
   <div class="float-wf-track"><i style="width:${Math.max(5, adjustedOfPub).toFixed(1)}%"></i></div>
  </div>
 </div>`;
 const record=row?state.data?.records?.find(r=>r.id===row.issuerId):null;
 const capProfile=resolveIpoStructureProfile(d.roundId,{row,dossier:d,record});
 const capRingHtml=renderIpoCapTableRingModule(capProfile);
 const shoeRetHtml=renderIpoShoeAndReturnsModule(capProfile,{row,dossier:d,record});
 const valLadderHtml=renderIpoValuationLadderModule(capProfile,{defaultOpen:!window.matchMedia?.('(max-width: 767px)').matches});
 return `<article class="deal-sheet" data-dossier-round="${escapeHtml(d.roundId)}"><header class="deal-header"><div><p><span class="deal-status-pill is-listed">已上市 ${d.listingDate}</span> · ${d.code}.HK · ${escapeHtml(d.issuerType)}${p0ShoeLabel(row)?' · '+p0ShoeLabel(row):''}</p><h2>${escapeHtml(d.issuer)}</h2></div><div class="deal-header-meta"><div class="deal-sponsors-line">${sponsorLineHtml}</div></div></header>
 <dl class="deal-kpis">${stat('发行规模（绿鞋前 · HKD 百万）',money(o.gross))}${stat('最终发售价（HKD／股）',`${offeringNumber(o.final,2)}<small>${offeringNumber(o.low,2)}–${offeringNumber(o.high,2)} · ${o.final===o.low?'下限定价':o.final===o.high?'上限定价':'区间内定价'}</small>`)}${stat('估计所得净额（HKD 百万）',money(f.netHkd))}${stat('发行价总市值（HKD 百万）',`${money(o.postShares*o.final)}<small>发售比例 ${offeringNumber(o.shares/o.postShares*100,2)}%</small>`)}</dl>
 <nav class="deal-anchors">${capRingHtml?'<a href="#captable-float">股东构成与流通</a>':''}${shoeRetHtml?'<a href="#shoe-returns">绿鞋与回报</a>':''}${valLadderHtml?'<a href="#ipo-valuation-ladder">历轮估值阶梯</a>':''}<a href="#allocation">配售与流通</a><a href="#fees">费用条款</a><a href="#execution">合规与监管</a></nav>
 ${capRingHtml}${shoeRetHtml}${valLadderHtml}
 <section class="deal-section" id="allocation"><header><h3>配售与上市时流通结构</h3></header><div class="deal-columns"><div><dl class="deal-facts">${stat('香港公开发售',`${offeringNumber(o.publicShares)} 股 · ${offeringNumber(o.publicShares/o.shares*100,2)}%`)}${stat('公开发售认购',`${offeringNumber(o.publicSubscription,2)} 倍`)}${stat('国际配售认购',`${offeringNumber(o.internationalSubscription,2)} 倍`)}${stat('港交所公众持股',`${offeringNumber(fl.officialPublicShares)} 股 · ${offeringNumber(fl.officialPublicRatio,2)}%`)}</dl><h4>基石获配</h4><div class="deal-allocation-list">${d.cornerstones.map((c,i)=>`<div><button type="button" class="cs-inline-jump" data-open-cornerstone="cs:${d.code}-cs-${i}">${escapeHtml(c.name)} <small>画像 →</small></button><strong class="col-num">${offeringNumber(c.shares)} 股</strong></div>`).join('')}</div></div><div>${floatWaterfallHtml}<table class="deal-float-table"><thead><tr><th>流通拆解</th><th class="col-num">百万股</th><th class="col-num">HKD 百万</th></tr></thead><tbody>${exactRow('基础发售',o.shares,o.gross)}${exactRow('− 基石禁售',-o.cornerstoneShares,-o.cornerstoneShares*o.final)}${exactRow('上市时无禁售',fl.unlockedShares,fl.unlockedHkd)}${exactRow('− 现有股东及关联客户',-(fl.unlockedShares-fl.adjustedShares),-(fl.unlockedHkd-fl.adjustedHkd))}${exactRow('追瑞调整后余量',fl.adjustedShares,fl.adjustedHkd)}</tbody></table></div></div>
 <div class="deal-account-list">${fl.accounts.map((a,i)=>`<article id="account-${a.id.replace(':','-')}"><h4>${accountEligibleForCornerstoneProfile(d, a) ? `<button type="button" class="cs-inline-jump" data-open-cornerstone="cs:${d.code}-acct-${i}">${escapeHtml(a.displayName)} · ${escapeHtml(a.structure)} <small>画像 →</small></button>` : `${escapeHtml(a.displayName)} · ${escapeHtml(a.structure)}`}<span>${offeringNumber(a.shares)} 股</span></h4><p>法律获配：${escapeHtml(a.legalHolder)} · ${a.fund?'账户：'+escapeHtml(a.fund):'经济敞口：'+escapeHtml(a.economicParty)}</p><p>${escapeHtml(a.ownershipFact)}${a.fundingFact?' · '+escapeHtml(a.fundingFact):''}${a.rightsFact?' · '+escapeHtml(a.rightsFact):''}</p></article>`).join('')}</div>
 <details class="deal-light-detail"><summary>其他获配及配售条件</summary>${fl.deductions.filter(x=>x.kind==='existing_shareholder_or_close_associate').map(x=>`<p>${escapeHtml(x.name)} · ${offeringNumber(x.shares)} 股</p>`).join('')}<p>上市规则 10.04、附录 F1 第 1C(1) 及 1C(2) 段的豁免或同意。</p></details></section>
 <section class="deal-section" id="fees"><header><h3>发行费用与合同条款</h3><button type="button" class="action-link-btn" data-same-size="${escapeHtml(d.roundId)}">${p0HasFeeOrigin()?'← 返回原费用筛选':'同规模费用横比 →'}</button></header><div class="deal-columns"><div><h4>承销与保荐合同</h4><dl class="deal-facts">${stat('固定承销佣金',feePercent(f.contractTerms.fixedBps))}${stat('额外酌情上限',feePercent(f.contractTerms.discretionaryCapBps))}${stat('承销合计上限',feePercent(f.contractTerms.upperBps))}${stat('约定保荐费 · 整单',spDisplay)}</dl></div><div class="deal-expenses"><h4>估计上市总开支</h4><dl class="deal-facts">${stat('估计总开支（HKD 百万）',money(f.estimatedExpensesHkd))}${stat('占发售总额',feePercent(f.estimatedExpenseBps))}${stat('估计净募资（HKD 百万）',money(f.netHkd))}</dl></div></div></section>
 <section class="deal-section" id="execution"><header><h3>执行参考与监管</h3><button type="button" class="action-link-btn" data-open-regulatory="${escapeHtml(d.issuerId)}">同案监管进度 →</button></header>${p0RegulatoryTimeline(d.issuerId)}${d.execution.map(x=>`<article class="deal-execution"><div class="deal-exec-head"><h4><span class="exec-ref-tag">执行参考</span>${escapeHtml(x.title)}</h4><button type="button" class="exec-ref-search-btn" data-exec-search="${escapeHtml(x.title)}">检索执行先例 ⌕</button></div><p>${escapeHtml(x.fact)}</p><p class="deal-execution-action">${escapeHtml(x.action)}</p></article>`).join('')}</section>
 <details class="deal-sources-fold" id="sources"><summary><span>公告与招股章程原件</span><small>展开备查链接</small></summary><div class="deal-sources-fold-body"><div class="consolidated-source-grid"><div class="consolidated-doc-row"><strong>招股章程（${d.prospectusDate}）</strong><div class="consolidated-page-links">${feeRosterSource(d.prospectusUrl,'招股书全文 ↗')}${src(d.prospectusUrl,291,'承销佣金 p.')}${src(d.prospectusUrl,292,'保荐费 p.')}${execPages.map(p=>src(d.prospectusUrl,p,'合规与执行 p.')).join('')}</div></div><div class="consolidated-doc-row"><strong>定价及配发结果公告</strong><div class="consolidated-page-links">${feeRosterSource(d.allotmentUrl,'配发结果全文 ↗')}${src(d.allotmentUrl,3,'净额与认购 p.')}${src(d.allotmentUrl,6,'基石获配 p.')}${src(d.allotmentUrl,7,'关连豁免 p.')}${src(d.allotmentUrl,12,'获配名单 p.')}${src(d.allotmentUrl,14,'TRS 结构 p.')}${src(d.allotmentUrl,16,'公众流通 p.')}${feeRosterSource('https://www.hkexnews.hk/homeccasssearch.html','港交所 CCASS ↗')}</div></div></div></div></details></article>`;
}

function renderDossiers() {
 const root=document.getElementById('dossierCards');if(!root)return;
 renderedViewSig.dossiers=computeViewSig("dossiers");
 const round=state.roundId||state.dossierId,row=findAnyOfferingRound(round),full=eligibleOfferingDossiers().find(d=>d.roundId===round);
 document.querySelector('#dossiersView .offering-toolbar').hidden=true;document.querySelector('#dossiersView .offering-toolbar').style.display='none';document.getElementById('dossierCount').hidden=true;
 const info=p0FromUrlInfo();
 const validOrigin=Boolean(info&&info.view!=='dossiers');
 const backLabel=validOrigin
  ?(info.view==='directory'?'← 返回项目总录（已保留筛选）'
    :info.view==='pausedOfferings'?'← 返回发售搁置工作台'
    :info.view==='cornerstones'?'← 返回基石画像'
    :info.view==='tracker'?'← 返回监管节奏'
    :info.view==='sponsorLeaderboard'||info.view==='sponsorPk'?'← 返回保荐人榜单'
    :'← 返回新股与费用（已保留筛选）')
  :(row?.route==='paused_offer'?'← 返回发售搁置工作台':'← 返回新股与费用');
 document.getElementById('dossierReturn').innerHTML=`<button type="button" data-return-context>${backLabel}</button><span>${row?`本轮招股 ${row.prospectusDate||'—'}`:''}</span>`;
 root.innerHTML=full&&!full.disclosureStates?renderDossier(full):row?p0StandardDossier(row):eligibleCornerstoneCoverage().some(o=>o.roundId===round)?p0CornerstoneOnlyDossier(eligibleCornerstoneCoverage().find(o=>o.roundId===round)):'<div class="empty-state-row">未找到该发行轮次。<button type="button" data-return-context>返回发行总表</button></div>';
 if((full||row?.route==='listed_offering')&&typeof ensureCornerstoneQuotesLoaded==='function')ensureCornerstoneQuotesLoaded();
}

function openOfferingDossier(roundId, section="") {
  if(!state.data||!state.feeRosterData||!state.dossierData){
   state.roundId=roundId;state.dossierId=roundId;state.dossierSection=section;state.peek='';
   closeDetail(false);switchView('dossiers');
   return true;
  }
  if(!findAnyOfferingRound(roundId)&&!eligibleCornerstoneCoverage().some(o=>o.roundId===roundId))return false;
  state.roundId=roundId;state.dossierId=roundId;state.dossierSection=section;state.peek='';
  closeDetail(false);switchView('dossiers');
  document.querySelector('#dossierReturn button')?.focus({preventScroll:true});return true;
}

function pickNiceLadderMax(rawPeak) {
  if (!(rawPeak > 0)) return 50;
  const rough = rawPeak * 1.15;
  const steps = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250, 300, 400, 500];
  return steps.find(s => s >= rough) || Math.ceil(rough / 100) * 100;
}

function renderIpoValuationLadderModule(profile, opts = {}) {
  const ladder = profile?.valuationLadder;
  const pts = ladder?.points;
  if (!Array.isArray(pts) || pts.length < 2) return "";
  const defaultOpen = opts.defaultOpen !== false;
  const secId = opts.sectionId || "ipo-valuation-ladder";
  const W = 680, H = 198, padL = 50, padR = 40, padT = 30, padB = 50;
  const peak = Math.max(...pts.map(p => Number(p.val) || 0));
  const maxV = pickNiceLadderMax(peak);
  const tickStep = maxV <= 15 ? 5 : maxV <= 30 ? 10 : maxV <= 60 ? 15 : maxV <= 80 ? 20 : maxV <= 120 ? 30 : maxV <= 200 ? 50 : 100;
  const tickVals = [];
  for (let v = 0; v <= maxV - tickStep * 0.15; v += tickStep) tickVals.push(v);

  const xOf = idx => padL + (idx / (pts.length - 1)) * (W - padL - padR);
  const yOf = val => padT + (1 - Math.max(0, Number(val) || 0) / maxV) * (H - padT - padB);
  const grid = tickVals.map(v => `<line class="val-ladder-grid" x1="${padL}" x2="${W - padR}" y1="${yOf(v).toFixed(1)}" y2="${yOf(v).toFixed(1)}" /><text class="val-ladder-y" x="${padL - 8}" y="${(yOf(v) + 3.5).toFixed(1)}" text-anchor="end">${v}</text>`).join("");

  const solidPts = pts.slice(0, -1).map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.val).toFixed(1)}`).join(" ");
  const lastPrivate = pts.length - 2;
  const isDownRound = pts[pts.length - 1].val < pts[lastPrivate].val;
  const proposedLine = `<line class="val-ladder-proposed-line${isDownRound ? " is-down" : ""}" x1="${xOf(lastPrivate).toFixed(1)}" y1="${yOf(pts[lastPrivate].val).toFixed(1)}" x2="${xOf(pts.length - 1).toFixed(1)}" y2="${yOf(pts[pts.length - 1].val).toFixed(1)}" />`;

  const nodesSvg = pts.map((p, i) => {
    const cx = xOf(i).toFixed(1), cy = yOf(p.val).toFixed(1);
    const valNum = Number(p.val) || 0;
    const valStr = valNum < 10 || p.proposed ? valNum.toFixed(2) : valNum.toFixed(1);
    return `<g class="val-ladder-pt${p.proposed ? " is-proposed" : ""}${p.proposed && isDownRound ? " is-down" : ""}">
      <circle cx="${cx}" cy="${cy}" r="${p.proposed ? "5.5" : "4.5"}" />
      <text class="val-ladder-val" x="${cx}" y="${(Number(cy) - 10).toFixed(1)}" text-anchor="middle">${valStr}</text>
      <text class="val-ladder-lbl" x="${cx}" y="${H - 28}" text-anchor="middle">${p.proposed ? "○ " : ""}${escapeHtml(p.label)}</text>
      ${p.note ? `<text class="val-ladder-note" x="${cx}" y="${H - 12}" text-anchor="middle">${escapeHtml(p.note)}</text>` : ""}
    </g>`;
  }).join("");

  const pages = Array.isArray(ladder.prospectusPages) ? ladder.prospectusPages : [];
  const srcLinks = profile.prospectusUrl && pages.length
    ? `<span class="consolidated-page-links" style="margin-left:8px">${pages.map(pg => feeRosterSource(`${profile.prospectusUrl}#page=${pg}`, `招股书 p.${pg} ↗`)).join(" ")}</span>`
    : "";
  const propText = ladder.proposedLabel || (profile.phase === "listed" ? "最终发行估值" : "拟发行估值");
  return `<details class="deal-section offering-section offering-valuation-ladder" id="${escapeHtml(secId)}"${defaultOpen ? " open" : ""}>
    <summary><strong>历轮投后估值阶梯</strong><span>${escapeHtml(ladder.summaryText || "")}</span></summary>
    <div class="offering-section-body">
      <div class="val-ladder-head">
        <span class="val-ladder-unit">单位：${escapeHtml(ladder.unit || "RMB 亿元")}（投后估值）${srcLinks}</span>
        <span class="val-ladder-legend"><i class="is-solid"></i>历史融资轮次　<i class="is-hollow"></i>${escapeHtml(propText)}</span>
      </div>
      <svg class="val-ladder-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(profile.issuer || "")} 历轮融资及发行投后估值阶梯图">${grid}<polyline class="val-ladder-line" points="${solidPts}" fill="none" />${proposedLine}${nodesSvg}</svg>
    </div>
  </details>`;
}

function renderHemeiValuationLadder(facts, defaultOpen = false) {
  const p = resolveIpoStructureProfile(facts?.roundId, { facts });
  return renderIpoValuationLadderModule(p, { defaultOpen, sectionId: "paused-valuation" });
}

function renderOfferingSources(facts, notice, fee = null) {
  const link = (url,label) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
  const pdf = (label,pages) => (pages&&pages.length) ? `<div><b>${label}</b><div class="source-page-pills">${pages.map(page => link(`${facts.prospectusUrl}#page=${page}`, `p.${page}`)).join("")}</div></div>` : "";
  const feePages = fee ? [...new Set([...(fee.sources||[]), ...(fee.sponsorFee?.sources||[])].map(s=>s.page).filter(Boolean))] : [];
  const valPages = IPO_PILOT_PROFILES[facts.roundId]?.valuationLadder?.prospectusPages || [];
  return `<details class="deal-sources-fold offering-sources" id="sources"><summary><span>公告与招股章程原件</span><div class="consolidated-page-links">${link(notice.url, `延期公告 (${notice.date}) ↗`)}${link(facts.prospectusUrl, `招股章程 (${facts.date}) ↗`)}</div></summary><div class="deal-sources-fold-body"><div class="offering-source-list">
    <div><b>发售公告页码</b><div class="source-page-pills">${notice.pages.map(page => link(`${notice.url}#page=${page}`,`p.${page}`)).join("")}</div></div>
    ${pdf("招股书核心条款",[2])}${pdf("股本构成",facts.denominatorPages)}${facts.plannedMarketCap ? pdf("计划上市市值",facts.plannedMarketCap.pdfPages) : ""}${pdf("发售结构",facts.structurePages)}${pdf("保荐人 / CMI",facts.partyPages)}${pdf("基石投资者",facts.cornerstonePages)}${feePages.length ? pdf("佣金与保荐费",feePages) : ""}
    ${valPages.length ? pdf("历轮融资与估值", valPages) : ""}
    <div><b>OC 委任公告</b><div class="source-page-pills">${facts.ocSources.map(source => link(`${source.url}#page=3`,`${source.date} p.3`)).join("")}</div></div>
    ${facts.preIpo ? pdf("上市前投资者",facts.preIpo.sourcePages) : ""}
    ${facts.market?.sourceUrl ? `<div><b>发行窗口行情</b><div class="source-page-pills">${link(facts.market.sourceUrl, `${facts.market.sourceLabel || "市场日报"} (${facts.market.date}) ↗`)}</div></div>` : ""}
    ${(facts.cornerstones || []).filter(item => item.profileUrl).map(item => `<div><b>机构背景</b><div class="source-page-pills">${link(item.profileUrl,item.shortName + " ↗")}</div></div>`).join("")}
    ${(facts.cornerstoneGroups || []).filter(group => group.ranking).map(group => `<div><b>规模及排名出处</b><div class="source-page-pills">${link(group.ranking.sourceUrl,group.ranking.sourceLabel + " ↗")}</div></div>`).join("")}
    ${(facts.cornerstoneGroups || []).flatMap(group => group.profileSources || []).map(source => `<div><b>人物身份出处</b><div class="source-page-pills">${link(source.url,source.label + " ↗")}</div></div>`).join("")}
  </div></div></details>`;
}

function renderOfferings() {
  const root = document.getElementById("offeringCards");
  if (!root) return;
  renderedViewSig.pausedOfferings = computeViewSig("pausedOfferings");
  const all = (state.data?.records || []).map(record => ({record, notice: currentOfferingNotice(record)}))
    .filter(item => item.notice).sort((a,b) => b.notice.date.localeCompare(a.notice.date));
  const feeByRound = new Map(eligibleOfferingFees().map(f => [f.roundId, f]));
  const rosterByRound = new Map(eligibleFeeRoster().map(r => [r.id, r]));
  const query = normalizeSearchText(state.offeringQuery);
  const rows = all.filter(({record}) => !query || getRecordText(record).includes(query));
  const postponed = all.filter(item => item.notice.kind === "offeringPostponement").length;
  document.getElementById("offeringCount").textContent = `${rows.length} / ${all.length} 宗 · ${postponed} 宗延期 · ${all.length - postponed} 宗本轮不进行`;
  document.getElementById("offeringSearch").value = state.offeringQuery;

  // Top ECM Insight Strip
  const insightEl = document.getElementById("pausedInsightStrip");
  if (insightEl) {
    let lowSum = 0, highSum = 0, mechB = 0, withCs = 0, withPreIpo = 0;
    const csRates = [], cmiCounts = [];
    for (const {notice} of all) {
      const f = notice.research;
      const hi = f.offerShares * f.priceHigh;
      const lo = f.priceLow == null ? hi : f.offerShares * f.priceLow;
      lowSum += lo; highSum += hi;
      if (/机制\s*B/.test(f.mechanism || "")) mechB++;
      const groups = offeringCornerstoneGroups(f);
      if (groups.length) withCs++;
      for (const s of (f.cornerstoneScenarios || [])) csRates.push(s.shares / f.offerShares * 100);
      cmiCounts.push((f.cmis || []).length);
      if (f.preIpo) withPreIpo++;
    }
    const minRate = csRates.length ? offeringNumber(Math.min(...csRates), 1) : "—";
    const maxRate = csRates.length ? offeringNumber(Math.max(...csRates), 1) : "—";
    const minCmi = cmiCounts.length ? Math.min(...cmiCounts) : 0;
    const maxCmi = cmiCounts.length ? Math.max(...cmiCounts) : 0;
    insightEl.innerHTML = `
      <div class="stat-cell"><span class="stat-label">本轮搁置样本</span><strong class="stat-val col-num">${all.length} 宗</strong><small class="stat-sub">${postponed} 宗延期发售 · ${all.length - postponed} 宗本轮不进行</small></div>
      <div class="stat-cell"><span class="stat-label">合计计划募资（绿鞋前）</span><strong class="stat-val col-num">HKD ${offeringNumber(lowSum / 1e8, 1)}–${offeringNumber(highSum / 1e8, 1)}亿</strong><small class="stat-sub">按招股价区间 / 最高发售价汇总</small></div>
      <div class="stat-cell"><span class="stat-label">分配机制 · 机制 B 占比</span><strong class="stat-val col-num">${mechB} / ${all.length} 宗 (${Math.round(mechB / Math.max(1, all.length) * 100)}%)</strong><small class="stat-sub">无强制回拨机制 B · 另 ${all.length - mechB} 宗可重分配至 15%</small></div>
      <div class="stat-cell"><span class="stat-label">已披露基石覆盖率</span><strong class="stat-val col-num">${withCs} / ${all.length} 宗 · ${minRate}%–${maxRate}%</strong><small class="stat-sub">基石认购占发售股份比例区间</small></div>
      <div class="stat-cell"><span class="stat-label">承销团与 Pre-IPO</span><strong class="stat-val col-num">${minCmi}–${maxCmi} 家 CMI</strong><small class="stat-sub">${withPreIpo} 宗含上市前投资 / 可转债情景披露</small></div>
    `;
  }

  // Side-by-Side Comparison Matrix Table (clicking any row opens full Tear Sheet Dossier)
  const matrixWrap = document.getElementById("pausedMatrixWrap");
  if (matrixWrap) {
    matrixWrap.innerHTML = rows.length ? `<div class="table-wrap paused-matrix-wrap"><table class="paused-matrix-table">
      <thead><tr>
        <th scope="col">公司 / 公告状态</th>
        <th scope="col" class="col-num">计划募资 · 招股价</th>
        <th scope="col">分配机制</th>
        <th scope="col">保荐人 · 承销团</th>
        <th scope="col">基石与上市前投资</th>
        <th scope="col" class="col-num">约定佣金 · 保荐费</th>
        <th scope="col">发行窗口与认购披露</th>
      </tr></thead>
      <tbody>${rows.map(({record, notice}) => {
        const f = notice.research, labels = offeringNoticeLabels(notice);
        const fee = feeByRound.get(f.roundId), rosterRow = rosterByRound.get(f.roundId);
        const ocs = (f.cmis || []).filter(c => c.overallCoordinator).length;
        const groups = offeringCornerstoneGroups(f);
        const ratio = offeringCornerstoneRatio(f);
        const spHtml = (rosterRow?.institutions?.length ? rosterRow.institutions.map(i => renderSponsorJumpChip(i.displayName, i.sponsorId, i.legalName)) : f.sponsors.map(s => renderSponsorJumpChip(s.shortName, sponsorIdForName(s.name), s.name))).join(" · ");
        const csChips = groups.length
          ? groups.slice(0, 3).map(g => `<button type="button" class="cs-mini-chip" data-open-cornerstone="cs:${escapeHtml(g.id)}">${escapeHtml(g.displayName || g.name)}</button>`).join("") + (groups.length > 3 ? `<span class="cs-more-count">+${groups.length - 3}</span>` : "")
          : "";
        let preIpoHint = "";
        if (f.preIpo) {
          const p = f.preIpo;
          const totalS = p.kind === "convertible" ? offeringPreIpoScenario(p, { cost: p.totalPrincipal, shares: p.totalConversionShares }) : offeringPreIpoScenario(p, p.investors[0]);
          const mult = totalS.costHkd > 0 ? totalS.valueHkd / totalS.costHkd : 0;
          const gainTxt = formatChineseUnitAmount(totalS.gainHkd, "HKD");
          preIpoHint = `<small class="paused-preipo-pill">${p.kind === "convertible" ? `7 笔可转债 · 账面 ${offeringNumber(mult, 2)}x` : `${escapeHtml(p.investors[0].displayName.replace(/（.*）/, ""))} ${offeringNumber(totalS.postPercent, 2)}%`} · 浮盈 ${escapeHtml(gainTxt)}</small>`;
        }
        const csCellHtml = `${ratio ? `<strong class="cs-ratio-line">${escapeHtml(ratio.replace(/（.*）/, ""))}</strong>` : ""}${csChips ? `<div class="cs-chip-row">${csChips}</div>` : (!preIpoHint ? '<span class="data-missing">未披露基石</span>' : "")}${preIpoHint}`;
        const feeText = fee ? `${feePercent(fee.fixedBps)} / 上限 ${feePercent(fee.upperBps)}` : "—";
        const spFeeText = rosterRow?.sponsorFee ? formatChineseUnitAmount(rosterRow.sponsorFee.value, rosterRow.sponsorFee.currency, Boolean(rosterRow.sponsorFee.approximate)) : "—";
        const m = f.market;
        const mChg = m ? Number(m.changePercent) : null;
        const mChgStr = mChg !== null ? `${mChg > 0 ? "+" : ""}${offeringNumber(mChg, 2)}%` : "";
        const marketCellHtml = m
          ? `<div class="paused-window-cell"><strong class="col-num">恒指 ${offeringNumber(m.hsiClose, 0)} <em class="${mChg > 0 ? "is-up" : mChg < 0 ? "is-down" : ""}">(${mChgStr})</em></strong><small class="col-num">大市 HKD ${offeringNumber(m.turnoverHkd / 1e8, 0)}亿 · 近7日新股 ${m.listedLast7Days} 宗</small><div class="paused-window-tags">${f.publicSubscription ? `<span class="paused-sub-pill">${escapeHtml(f.publicSubscription)}</span>` : ""}<span class="badge ${escapeHtml(record.status)}"><b>${escapeHtml(statusLabel(record.status))}</b></span></div></div>`
          : `<span class="badge ${escapeHtml(record.status)}"><b>${escapeHtml(statusLabel(record.status))}</b></span><small>A1 ${notice.applicationDate}</small>`;
        const rlInfo = RELAUNCH_COMPARISONS[notice.stockCode];
        const rlBadge = rlInfo ? ` <button type="button" class="relaunch-jump-pill" data-jump-relaunch="${escapeHtml(rlInfo.liveRoundId)}">已于 11-23 调价重启招股 ↗</button>` : "";
        return `<tr class="paused-matrix-row" data-paused-round="${escapeHtml(f.roundId)}" tabindex="0" role="button" aria-label="打开 ${escapeHtml(f.displayName)} 完整发售档案">
          <th scope="row"><div class="paused-company-line"><a href="${escapeHtml(p0DossierUrl(f.roundId))}" data-round-id="${escapeHtml(f.roundId)}"><strong>${escapeHtml(f.displayName)}</strong></a><span class="mono-code">${notice.stockCode}.HK</span></div><small class="paused-sub-line"><span class="paused-state-tag">${escapeHtml(labels[0])}</span> · ${notice.date}${rlBadge}</small></th>
          <td class="col-num"><strong>${escapeHtml(offeringGross(f).replace(/ 百万/g, "百万"))}</strong><small>${escapeHtml(offeringPrice(f))}</small></td>
          <td><span class="mech-label">${escapeHtml(f.mechanism)}</span><small>发售 ${offeringNumber(f.offerShares / f.postShares * 100, 1)}% · 市值 HKD ${offeringNumber(f.plannedMarketCap.amountHkd / 1e8, 1)}亿</small></td>
          <td><div class="paused-sponsors-cell">${spHtml}</div><small>${ocs} OC · ${(f.cmis || []).length} CMI</small></td>
          <td>${csCellHtml}</td>
          <td class="col-num"><strong>${escapeHtml(feeText)}</strong><small>保荐费 ${escapeHtml(spFeeText)}</small></td>
          <td>${marketCellHtml}</td>
        </tr>`;
      }).join("")}</tbody></table></div>` : "";
  }

  root.innerHTML = rows.map(({record, notice}) => {
    const names = nameParts(record), labels = offeringNoticeLabels(notice), f = notice.research;
    const high = f.offerShares * f.priceHigh / 1000000;
    const low = f.priceLow === null ? null : f.offerShares * f.priceLow / 1000000;
    const cap = f.plannedMarketCap;
    const fee = feeByRound.get(f.roundId);
    const groups = offeringCornerstoneGroups(f);
    const m = f.market;
    const mChg = m ? Number(m.changePercent) : null;
    const marketLine = m ? `<div class="paused-card-market"><span class="col-num">发行窗口 (${m.date})：恒指 ${offeringNumber(m.hsiClose, 0)} (${mChg > 0 ? "+" : ""}${offeringNumber(mChg, 2)}%) · 大市成交 HKD ${offeringNumber(m.turnoverHkd / 1e8, 0)}亿 · 近7日新挂牌 ${m.listedLast7Days} 宗</span>${f.publicSubscription ? `<span class="paused-sub-pill">${escapeHtml(f.publicSubscription)}</span>` : ""}</div>` : "";
    let preIpoCardTag = "";
    if (f.preIpo) {
      const p = f.preIpo;
      const tot = p.kind === "convertible" ? offeringPreIpoScenario(p, { cost: p.totalPrincipal, shares: p.totalConversionShares }) : offeringPreIpoScenario(p, p.investors[0]);
      const mult = tot.costHkd > 0 ? tot.valueHkd / tot.costHkd : 0;
      preIpoCardTag = ` · 上市前投资 ${offeringNumber(mult, 2)}x（浮盈 ${formatChineseUnitAmount(tot.gainHkd, "HKD")}）`;
    }
    const rlCardInfo = RELAUNCH_COMPARISONS[notice.stockCode];
    const rlCardPill = rlCardInfo ? `<button type="button" class="relaunch-jump-pill" data-jump-relaunch="${escapeHtml(rlCardInfo.liveRoundId)}">已于 11-23 调价重启招股 · 对比剖析 ↗</button>` : "";
    return `<article class="offering-card paused-brief-card" data-offering-card="${escapeHtml(record.id)}" data-offer-round="${escapeHtml(f.roundId)}" tabindex="0" role="button">
      <div class="offering-overview">
        <div class="offering-overview-company">
          <h3 title="${escapeHtml(foldTraditional(names.primary))}">${escapeHtml(f.displayName)} <span class="mono-code">${notice.stockCode}.HK</span></h3>
          <div class="offering-status" title="${escapeHtml(labels[1])}"><span class="paused-state-tag">${labels[0]}</span><time datetime="${notice.date}">${notice.date}</time>${rlCardPill}</div>
          <p class="offering-reason-line">招股书 ${f.date} · 公告措辞：${escapeHtml(f.announcementWording || "现时市况")}</p>
        </div>
        <div class="offering-overview-gross"><span class="offering-mobile-label">计划发售总额 · HKD 百万</span><strong>${low === null ? `最高 ${offeringNumber(high, 1)}` : `${offeringNumber(low, 1)}–${offeringNumber(high, 1)}`}</strong>${renderOfferingRange(low,high,0,1100,offeringGross(f),["0","550","1,100"])}</div>
        <div class="offering-overview-cap"><span class="offering-mobile-label">计划上市市值</span><strong>HKD ${offeringNumber(cap.amountHkd / 1e8, 1)}亿</strong><span class="offering-cap-basis">${escapeHtml(cap.priceBasis)}</span></div>
        <div class="offering-overview-ratio"><span class="offering-mobile-label">发售比例 / 佣金</span><strong>${offeringNumber(f.offerShares / f.postShares * 100, 2)}%</strong><span class="offering-cap-basis">${fee ? `佣金 ${feePercent(fee.fixedBps)} · 上限 ${feePercent(fee.upperBps)}` : ""}</span></div>
      </div>
      ${marketLine}
      <div class="paused-card-foot">
        <span class="paused-card-meta">${escapeHtml(f.mechanism)} · ${groups.length ? `${groups.length} 组基石` : "未披露基石"}${preIpoCardTag}</span>
        <div class="paused-card-actions">
          <button type="button" class="text-button" data-offering-detail="${escapeHtml(record.id)}">监管档案</button>
          <a class="action-link-btn" href="${escapeHtml(p0DossierUrl(f.roundId))}" data-round-id="${escapeHtml(f.roundId)}">完整发售档案 →</a>
        </div>
      </div>
      <details class="offering-expand"><summary>快速展开条款 <span>${rlCardInfo ? "重启对比剖析 · " : ""}结构 · 认购与基石${f.preIpo ? " · 上市前投资者" : ""}</span></summary><div class="offering-expanded-body">
        ${rlCardInfo ? renderRelaunchComparisonPanel(notice.stockCode, { compact: true, context: "paused" }) : ""}
        ${renderOfferingResearch(f, notice)}
        ${renderOfferingSources(f, notice, fee)}
      </div></details>
    </article>`;
  }).join("") || '<p class="muted empty-state-row">没有匹配的搁置发售项目</p>';
}

// ============================================================
// 基石与机构投资者画像 (Cornerstone & Institutional Profiles)
// ============================================================
function classifyCornerstoneArchetype(tagsText, roleText = "") {
  const txt = `${tagsText} ${roleText}`;
  if (/公募|QDII/i.test(txt)) return { key: "public_fund", label: "内地公募 / QDII" };
  if (/个人|家族|恒基|周大福|私人投资/i.test(txt)) return { key: "hk_family", label: "港资家族 / 个人基石" };
  if (/产业|上市.*集团|新能源|光伏|制造|显示器件|工业/i.test(txt)) return { key: "strategic", label: "产业战投" };
  return { key: "asset_mgmt", label: "跨境私募 / 资管" };
}

let eligibleCsCoverageMemo = { dossierData: null, roster: null, rows: [] };
function eligibleCornerstoneCoverage() {
  const coverage=state.dossierData?.cornerstoneCoverage;
  if(coverage?.schemaVersion!==1)return [];
  const roster = eligibleFeeRoster();
  if (eligibleCsCoverageMemo.dossierData === state.dossierData && eligibleCsCoverageMemo.roster === roster) {
    return eligibleCsCoverageMemo.rows;
  }
  const rows=new Map(roster.filter(r=>r.route==='listed_offering').map(r=>[r.id,r]));
  const out=(coverage.offers||[]).filter(o=>{const r=rows.get(o.roundId);return o.board==='Main'&&Boolean(r)&&r.issuerId===o.issuerId&&r.code===o.code&&r.listingDate===o.listingDate&&r.prospectusDate===o.prospectusDate;});
  eligibleCsCoverageMemo = { dossierData: state.dossierData, roster, rows: out };
  return out;
}
function selectCornerstoneOfferings(criteria={}) {
 const boards=criteria.boards||[], industries=criteria.industries||[];
 return [...new Map(eligibleCornerstoneCoverage().filter(o=>(!boards.length||boards.includes(o.board))&&(!criteria.from||o.listingDate>=criteria.from)&&(!criteria.to||o.listingDate<=criteria.to)&&(!industries.length||industries.some(tag=>(o.industryTags||[]).includes(tag)))).map(o=>[o.roundId,o])).values()];
}
function summarizeCornerstoneOfferings(criteria={}) {
 const offers=selectCornerstoneOfferings(criteria),allocations=offers.flatMap(o=>o.allocations),cutoff=state.dossierData?.cornerstoneCoverage?.listingCutoff;
 const money=values=>{const cents=values.reduce((n,v)=>{const [whole,fraction='']=String(v||'0').split('.');return n+BigInt(whole)*100n+BigInt((fraction+'00').slice(0,2));},0n);return `${cents/100n}.${String(cents%100n).padStart(2,'0')}`;};
 return {listingCutoff:cutoff,outsideCutoff:Boolean(criteria.from&&criteria.from>cutoff),offeringCount:offers.length,disclosedCount:offers.filter(o=>o.status==='known').length,notDisclosedCount:offers.filter(o=>o.status==='confirmed_zero').length,unknownCount:offers.filter(o=>o.status==='unknown').length,allocationCount:allocations.length,offeringAmountHkd:money(offers.map(o=>o.amountHkd)),allocationAmountHkd:money(allocations.map(a=>a.amountHkd))};
}
function cornerstoneProfileMatch(profile,id){return profile.id===id||(profile.aliases||[]).includes(id);}
function cornerstoneUnit(unit){return unit==='HDR'?'份 HDR':'股';}
function p0IssuerInternationalPlacing(roundId) {
 const offer=ensureCornerstoneCache().coverageOfferByRound.get(roundId);
 const rows=(offer?.issuerInternationalPlacements||[]).filter(x=>x.basis==='separate_international_placing_issuer_only'&&Number.isSafeInteger(x.shares)&&x.shares>0&&Number(x.amountHkd)>0&&x.source);
 if(!rows.length)return '';
 const allocationById=new Map((offer.allocations||[]).map(x=>[x.id,x]));
 const exactPairs=rows.filter(x=>x.dualTrancheEvidence).reduce((map,x)=>{
  const e=x.dualTrancheEvidence, c=allocationById.get(e.cornerstoneAllocationId);
  const pinned=url=>typeof url==='string'&&/^https:\/\/www(?:1)?\.hkexnews\.hk\/[^#]+\.pdf#page=\d+$/i.test(url);
  if(c&&x.shares===e.ordinaryShares&&c.quantity===e.cornerstoneShares&&e.ordinarySource===x.source&&pinned(e.ordinarySource)&&pinned(e.cornerstoneSource))map.set(x.id,e);
  return map;
 },new Map());
 const pairNote=x=>{
  const e=exactPairs.get(x.id);
  return e?` <small>同一主体基石获配 ${escapeHtml(offeringNumber(e.cornerstoneShares))} ${cornerstoneUnit(offer.unit)} ${feeRosterSource(e.cornerstoneSource,"基石原件 ↗")}</small>`:'';
 };
 const extra=(offer.issuerPlacementSourceNotes||[]).filter(n=>rows.some(x=>x.id===n.relatedPlacementId&&x.shares===n.disclosedShares)&&n.manager&&n.source&&n.fundSource&&Array.isArray(n.funds)&&n.funds.length);
 const foot=extra.map(n=>`<details class="deal-light-detail"><summary>受托披露 · ${escapeHtml(n.manager)}</summary><p>${escapeHtml(n.role)} · ${escapeHtml(offeringNumber(n.disclosedShares))} 股。${escapeHtml(n.channel)} ${feeRosterSource(n.source,"承配原件 ↗")}</p><p>${n.fundGroup ? escapeHtml(n.fundGroup)+" 子基金："+escapeHtml(n.funds.slice(0,-1).join("、"))+"；另有 "+escapeHtml(n.funds.at(-1)) : "披露基金："+escapeHtml(n.funds.join("、"))}。${feeRosterSource(n.fundSource,"基金名录 ↗")}</p></details>`).join('');
 return `<section class="deal-section" id="issuer-international-placing"><details class="deal-light-detail"><summary>国际配售 · 另列承配 ${rows.length} 笔</summary><ul>${rows.map(x=>`<li>${escapeHtml(x.displayName)} · ${escapeHtml(offeringNumber(x.shares))} ${cornerstoneUnit(offer.unit)} · <strong>${escapeHtml(formatChineseUnitAmount(Number(x.amountHkd),"HKD"))}</strong> ${feeRosterSource(x.source,"配发原件 ↗")}${pairNote(x)}</li>`).join('')}</ul>${foot}</details></section>`;
}

function p0CornerstoneOnlyDossier(offer){
 if(!offer)return '';
 return `<article class="deal-sheet" data-dossier-round="${escapeHtml(offer.roundId)}"><header class="deal-header"><div><p><span class="deal-status-pill is-listed">已上市 ${offer.listingDate}</span> · ${offer.code}.HK · ${escapeHtml(offer.board)}</p><h2>${escapeHtml(offer.issuer)}</h2></div></header><dl class="deal-kpis"><div><dt>最终发售价（HKD／${offer.unit==='HDR'?'HDR':'股'}）</dt><dd>${offeringNumber(offer.priceHkd,2)}</dd></div></dl>${p0CornerstoneCoverageSection({id:offer.roundId})}${p0IssuerInternationalPlacing(offer.roundId)}<section class="deal-section deal-sources-index" id="sources"><header><h3>披露原件与页码索引</h3></header><div class="consolidated-page-links">${[...new Set([offer.listingSource,...offer.documents])].map(u=>feeRosterSource(u,'发行原件 ↗')).join('')}</div></section></article>`;
}
function formatCornerstoneAllotmentAmount(rawValue, currency = "HKD") {
 if (rawValue == null || String(rawValue).trim() === "") return "—";
 const n = Number(rawValue);
 if (!Number.isFinite(n) || n < 0) return "—";
 const prefix = currency ? currency + " " : "";
 if (n > 0 && n < 500) return prefix + "<0.1万";
 const yi = n >= 1e8;
 return prefix + (n / (yi ? 1e8 : 1e4)).toLocaleString("en-HK", {
   minimumFractionDigits: 1, maximumFractionDigits: 1
 }) + (yi ? "亿" : "万");
}

function p0CornerstoneCoverageSection(row){
 const cache=ensureCornerstoneCache();
 const offer=cache.coverageOfferByRound.get(row.id);
 if(!offer||offer.status==='unknown')return '';
 const sources=offer.sources.map(u=>feeRosterSource(u,'原件 ↗')).join(' ');
 if(offer.status==='confirmed_zero')return `<section class="deal-section" id="cornerstone-allocation"><header><h3>基石配售</h3></header><p>未披露基石配售</p><div class="consolidated-page-links">${sources}</div></section>`;
 const profiles=cache.allocProfilesByRound.get(row.id)||[];
 return `<section class="deal-section" id="cornerstone-allocation"><header><h3>基石获配 · ${offeringNumber(offer.quantity)} ${cornerstoneUnit(offer.unit)}</h3></header><dl class="deal-facts"><div><dt>${offer.allocations.length?'按最终发售价':'仅发行总额'}</dt><dd>${escapeHtml(formatCornerstoneAllotmentAmount(offer.amountHkd))}</dd></div></dl>${offer.offerStructure?`<dl class="deal-facts"><div><dt>发售结构</dt><dd>股东出售 · ${offeringNumber(offer.offerStructure.offeredQuantity)} ${cornerstoneUnit(offer.unit)}</dd></div><div><dt>发行人所得</dt><dd>HKD ${offeringNumber(offer.offerStructure.issuerGrossHkd,2)} ${feeRosterSource(offer.offerStructure.source,'原件 ↗')}</dd></div></dl>`:''}${profiles.length?`<div class="deal-allocation-list">${profiles.map(p=>`<div><button type="button" class="cs-inline-jump" data-open-cornerstone="${escapeHtml(p.id)}">${escapeHtml(p.name)} <small>画像 →</small></button><strong class="col-num">${escapeHtml(formatCornerstoneAllotmentAmount(p.deals.find(d=>d.roundId===row.id)?.cents / 100))}</strong></div>`).join('')}</div>`:''}<div class="consolidated-page-links">${sources}</div></section>`;
}

const publicCornerstoneRegistry = [{"id":"transsion","name":"传音控股","type":"strategic","label":"产业投资","description":"A+H上市公司 · 智能终端与移动互联网（688036.SH／02636.HK）；传音国际经深圳市泰衡诺科技有限公司持有。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/1104/2026110402294_c.pdf","contextSource":"https://www.transsion.com/zh-CN/about","names":["Shenzhen Transsion Holdings Co., Ltd.","深圳传音控股股份有限公司","深圳傳音控股股份有限公司"],"exactAllocations":["offering:02681:2026-10-30:cornerstone:3"]},{"id":"gf-fund","name":"广发基金","type":"public_fund","label":"内地公募管理人","description":"广发基金管理有限公司 · 旗下境内及香港管理实体","source":"https://www.gffunds.com.cn/gywm/gsjj/","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000027.pdf#page=271","names":["GF Fund Management Co., Ltd.","GF International Investment Management Limited","廣發基金管理有限公司","广发基金管理有限公司","廣發國際資產管理有限公司","广发国际资产管理有限公司"],"displayAliases":["GF Fund","GF Fund HK","GF Fund Management","GF Fund Management (Hong Kong) Co., Limited"],"exactAllocations":["offering:09856:2026-09-14:cornerstone:16"]},{"id":"fullgoal","name":"富国基金","type":"public_fund","label":"内地公募管理人","description":"富国基金管理有限公司 · 富国香港为其全资子公司","source":"https://www.fullgoal.com.cn/main/AboutFuguo/CompanyProfile/index.html","contextSource":"https://www.fullgoal.com.hk/hken/enAboutUs/index.html","names":["Fullgoal Fund Management Co., Ltd.","Fullgoal Fund Management Company Limited","Fullgoal Asset Management (HK) Limited","富國基金管理有限公司","富国基金管理有限公司","富國資產管理（香港）有限公司","富国资产管理（香港）有限公司"]},{"id":"e-fund","name":"易方达基金","type":"public_fund","label":"内地公募管理人","description":"易方达基金管理有限公司 · 旗下境内及香港管理实体","source":"https://www.efunds.com.hk/sc/aboutus/","contextSource":"https://www.efunds.com.hk/uploadfiles/files/2026_02_13/_61WakUfaMo.pdf","names":["E Fund Management Co., Ltd.","E Fund Management (Hong Kong) Co., Ltd.","E Fund Management (Hong Kong) Co., Limited","易方達基金管理有限公司","易方达基金管理有限公司","易方達資產管理（香港）有限公司","易方达资产管理（香港）有限公司"],"displayAliases":["E Fund","易方达"]},{"id":"ubs-am-sg","name":"瑞银资产管理","type":"international","label":"国际资产管理","description":"新加坡签约管理实体为 UBS Asset Management (Singapore) Ltd.，由 UBS Asset Management AG 全资持有。逐宗保留招股书披露的基金、专户和管理角色。","source":"https://eservices.mas.gov.sg/fid/institution/detail/773-UBS-ASSET-MANAGEMENT-SINGAPORE-LTD","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/12005367/2026013000021.pdf","names":["UBS Asset Management (Singapore) Ltd."],"displayAliases":["UBS Asset Management","瑞银资产管理（新加坡）","UBS AM Singapore"]},{"id":"icbc-wealth","name":"工银理财","type":"bank_wm","label":"银行理财","description":"中国工商银行全资理财子公司。","source":"https://www.icbc.com.cn/icbc/gxk_1/12861.htm","contextSource":"https://www.icbc.com.cn/icbc/%E9%87%8D%E8%A6%81%E5%85%AC%E5%91%8A/%E5%85%B3%E4%BA%8E%E5%8F%98%E6%9B%B4%E9%83%A8%E5%88%86%E7%90%86%E8%B4%A2%E4%BA%A7%E5%93%81%E7%AE%A1%E7%90%86%E4%BA%BA%E7%9A%84%E5%85%AC%E5%91%8A.htm","names":["ICBC Wealth Management Co., Ltd.","工银理财有限责任公司","工銀理財有限責任公司"]},{"id":"gic","name":"GIC（新加坡政府投资公司）","type":"sovereign","label":"主权财富管理机构","description":"新加坡政府全资拥有，受托管理新加坡外汇储备。","source":"https://www.gic.com.sg/who-we-are/faqs/","contextSource":"https://www.gic.com.sg/who-we-are/our-governance/","names":["GIC Private Limited"]},{"id":"taikang-life","name":"泰康人寿","type":"insurance","label":"保险机构","description":"泰康保险集团全资寿险子公司。","source":"https://images.taikang.com/informationFile/2025/01/15/ff74c243-e42d-43ca-9310-94d25f7dfdda.pdf","contextSource":"https://www.taikang.com/about/company-introduction","names":["Taikang Life Insurance Co., Ltd","Taikang Life Insurance Co., Ltd.","泰康人寿保险有限责任公司"]},{"id":"taikang-group","name":"泰康保险集团","type":"insurance","label":"保险集团","description":"业务涵盖保险、资产管理、医养，旗下泰康人寿为全资寿险子公司。","source":"https://www.taikang.com/about/company-introduction","contextSource":"https://images.taikang.com/informationFile/2025/01/15/ff74c243-e42d-43ca-9310-94d25f7dfdda.pdf","names":["Taikang Insurance Group Inc.","泰康保险集团股份有限公司"]},{"id":"hhlra","name":"高瓴","type":"asset_mgmt","label":"私募资产管理","description":"HHLR Advisors 与 Hillhouse Investment Management 由同一方控制。各发行的基金及专户按原件分别列示。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0227/2026022700015.pdf","contextSource":"https://reports.adviserinfo.sec.gov/reports/ADV/166112/PDF/166112.pdf","names":["HHLR Advisors, Ltd."]},{"id":"3w","name":"3W Fund Management","type":"asset_mgmt","label":"香港私募资管","description":"香港持牌资产管理公司，为私募基金提供投资顾问与管理服务。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041500011.pdf","contextSource":"https://www.sec.gov/Archives/edgar/data/1700194/000092963818000308/a71439_sc13g.htm","names":["3W Fund Management Limited"]},{"id":"jpm-am-ap","name":"摩根资产管理（亚太）","type":"international","label":"国际资产管理","description":"摩根资产管理旗下亚太投资管理机构。","source":"https://am.jpmorgan.com/content/dam/jpm-am-aem/asiapacific/hk/en/literature/offering-document/offerdoc_jf.pdf","contextSource":"https://www.sfc.hk/en/regulatory-functions/corporates/takeovers-and-mergers/exempt-status/fund-managers","names":["JPMorgan Asset Management (Asia Pacific) Limited","摩根資產管理（亞太）有限公司"]},{"id":"eastspring-sg","name":"瀚亚投资（新加坡）","type":"international","label":"国际资产管理","description":"保诚集团旗下的瀚亚投资机构，获新加坡金融管理局基金管理许可。","source":"https://eservices.mas.gov.sg/fid/institution/detail/808-EASTSPRING-INVESTMENTS-SINGAPORE-LIMITED","contextSource":"https://www.eastspring.com/hkdocs/kfs/ei_asiaesgbondfund_kfs_en.pdf","names":["Eastspring Investments (Singapore) Limited"]},{"id":"eastspring-hk","name":"瀚亚投资（香港）","type":"international","label":"国际资产管理","description":"英国保诚集团全资附属公司。","source":"https://www.eastspring.com/hk/zh-cht/funddetails/eastspring-investments-asian-equity-fund-a/lu0163747925","contextSource":"https://www.eastspring.com/hk/zh-cht/funddetails/eastspring-investments-asian-equity-fund-a/lu0163747925","names":["Eastspring Investments (Hong Kong) Limited","瀚亞投資(香港)有限公司"]},{"id":"tencent","name":"腾讯控股","type":"strategic","label":"产业投资","description":"港股上市的互联网及科技集团；Huang River 为腾讯控股全资投资载体。","source":"https://www.tencent.com/zh-cn/investors/","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0120/2026012000025.pdf#page=339","names":["Tencent Holdings Limited","Huang River Investment Limited"]},{"id":"byd","name":"比亚迪","type":"strategic","label":"产业投资","description":"A+H 上市的新能源汽车产业集团；Golden Link Worldwide 经比亚迪香港由集团全资控制。","source":"https://www.byd.com/eu/blog/Hello-we-are-BYD.html","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1007/2026100700007.pdf#page=225","names":["BYD Company Limited","BYD (H.K.) Co., Limited","Golden Link Worldwide Limited"]},{"id":"longsys","name":"江波龙","type":"strategic","label":"产业投资","description":"A+H 上市的存储产品产业集团，江波龙投资有限公司为其全资子公司。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1007/2026100700007.pdf#page=215","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000025.pdf#page=269","names":["Shenzhen Longsys Electronics Co., Ltd.","Longsys Investment Co., Limited","深圳市江波龙电子股份有限公司"]},{"id":"greenwoods-hk","name":"香港景林","type":"asset_mgmt","label":"香港私募资管","description":"景林资产管理香港有限公司，主要投资大中华区企业；与上海景林互为关联公司，获配按对应法人及账户分列。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900048_c.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040901954.pdf","names":["Greenwoods Asset Management Hong Kong Limited","景林資產管理香港有限公司","景林资产管理香港有限公司"]},{"id":"greenwoods-sh","name":"上海景林","type":"asset_mgmt","label":"内地私募资管","description":"上海景林资产管理有限公司，在中国证券投资基金业协会登记为私募基金管理人；通过掉期参与的逐笔保留交易对手和经济敞口。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0312/2026031200004_c.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0212/2026021201492.pdf","names":["Shanghai Greenwoods Asset Management Co., Ltd.","上海景林資產管理有限公司","上海景林资产管理有限公司"]},{"id":"perseverance-sg","name":"Perseverance Asset Management（新加坡）","type":"asset_mgmt","label":"私募资产管理","description":"新加坡持牌基金管理公司，与上海高毅为关联机构；认购按具名基金及独立账户披露。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0512/2025051200005.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900048_c.pdf","names":["Perseverance Asset Management International (Singapore) Pte. Ltd."],"displayAliases":["Perseverance Asset Management"]},{"id":"wt-am","name":"WT Asset Management","type":"asset_mgmt","label":"香港私募资管","description":"香港持牌资产管理机构，旗下投资基金和独立管理账户逐笔列示。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/0908/11833388/2025090800058_c.pdf","contextSource":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/0908/11833388/2025090800058_c.pdf","names":["WT Asset Management Limited"]},{"id":"gbadfm","name":"大湾区发展基金管理","type":"asset_mgmt","label":"香港资产管理","description":"大湾区发展基金管理有限公司，招股书披露可代表独立管理账户认购；账户、管理人及出资人分开标示。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400053.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400053.pdf","names":["Greater Bay Area Development Fund Management Limited","大灣區發展基金管理有限公司","大湾区发展基金管理有限公司"]},{"id":"boyu-sg","name":"博裕投资","type":"asset_mgmt","label":"私募投资管理","description":"博裕集团管理私募投资；认购可由管理实体或旗下基金载体进行，逐笔列示。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0408/2026040800017.pdf","contextSource":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0824/12295410/2026082400054.pdf#page=2","names":["Boyu Capital Management (Singapore) Pte. Ltd.","Wildlife Willow Limited"],"exactAllocations":["offering:00625:2026-08-24:cornerstone:1"],"exactAllocationProofs":{"offering:00625:2026-08-24:cornerstone:1":{"exactLabel":"Exclusive Depot","shares":24239000,"amountHkd":"1177045840.00","legalNames":["Exclusive Depot Limited"]}}},{"id":"pinpoint-hk","name":"Pinpoint Asset Management","type":"asset_mgmt","label":"香港私募资管","description":"香港持牌独立资产管理机构，为开曼基金等提供投资顾问服务。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0203/2026020300009.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0203/12010168/2026020300025.pdf","names":["Pinpoint Asset Management Limited"]},{"id":"millennium-sg","name":"Millennium Capital Management（新加坡）","type":"asset_mgmt","label":"私募资产管理","description":"新加坡持牌的 Millennium 集团投管机构；Integrated Core Strategies (Asia) 在招股书中为该机构酌情管理的基石投资主体。","source":"https://eservices.mas.gov.sg/fid/institution/detail/1739-MILLENNIUM-CAPITAL-MANAGEMENT-SINGAPORE-PTE-LTD","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0203/2026020300009.pdf","names":["Millennium Capital Management (Singapore) Pte. Ltd.","Integrated Core Strategies (Asia) Pte. Ltd."]},{"id":"harvest","name":"嘉实基金","type":"public_fund","label":"内地公募基金集团","description":"嘉实国际资产管理有限公司为嘉实基金在香港设立的全资持牌子公司，逐笔列示签约主体。","source":"https://www.jsfund.cn/main/a/20250911/483972.shtml","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1218/2025121800031.pdf","names":["Harvest Fund Management Co., Ltd.","Harvest Global Investments Limited","嘉實基金管理有限公司","嘉实基金管理有限公司","嘉實國際資產管理有限公司","嘉实国际资产管理有限公司"]},{"id":"china-amc","name":"华夏基金","type":"public_fund","label":"内地公募基金集团","description":"华夏基金管理有限公司是内地公募基金管理人，华夏基金（香港）有限公司为其全资子公司。","source":"https://www.chinaamc.com/guanyu/gailan/index.shtml","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1029/2026102900011.pdf","names":["China Asset Management Co., Ltd.","China Asset Management (Hong Kong) Limited","華夏基金管理有限公司","华夏基金管理有限公司","華夏基金(香港)有限公司","华夏基金(香港)有限公司"]},{"id":"china-universal","name":"汇添富基金","type":"public_fund","label":"内地公募基金集团","description":"汇添富基金管理股份有限公司旗下的汇添富资产管理（香港）有限公司，为全资持牌资管子公司。","source":"https://www.99fund.com/main/gywm/gsjs/index.shtml","contextSource":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0617/12205755/2026061700067_c.pdf","names":["China Universal Asset Management Co., Ltd.","China Universal Asset Management (Hong Kong) Company Limited","匯添富基金管理股份有限公司","汇添富基金管理股份有限公司","匯添富資產管理(香港)有限公司","汇添富资产管理(香港)有限公司"]},{"id":"value-partners-hk","name":"惠理基金管理香港","type":"asset_mgmt","label":"香港资产管理","description":"惠理基金管理香港有限公司，属港股上市的惠理集团（00806.HK）。","source":"https://www.valuepartners-group.com/tc/investment-solutions/institutional-funds/value-partners-multi-asset-fund-tc/","contextSource":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/0905/2025090500912.pdf","names":["Value Partners Hong Kong Limited","惠理基金管理香港有限公司"]},{"id":"value-partners-vpl","name":"惠理基金管理","type":"asset_mgmt","label":"香港资产管理","description":"惠理集团（00806.HK）旗下的独立法定管理实体，公开披露为惠理基金管理公司。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/0905/2025090500912.pdf","contextSource":"https://www.valuepartners-group.com/sc/about-us-sc/overview-sc/","names":["Value Partners Limited","惠理基金管理公司"]},{"id":"dacheng","name":"大成基金","type":"public_fund","label":"内地公募基金集团","description":"大成国际为大成基金管理有限公司的全资香港持牌资管子公司，可参与公募、私募及全权委托组合；逐笔区分基金或账户。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0227/2026022700016_c.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0108/2026010801352.pdf","names":["Da Cheng International Asset Management Company Limited","Dacheng Fund Management Company Limited","大成基金管理有限公司"]},{"id":"bosera-international","name":"博时国际","type":"public_fund","label":"公募基金系香港资管","description":"博时基金及招商基金分别持股55%及45%的香港持牌管理机构。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0430/2025043003531.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0120/2026012000025.pdf","names":["Bosera Asset Management (International) Co., Limited"]},{"id":"ivyrock-hk","name":"常春藤资产管理（香港）","type":"asset_mgmt","label":"香港私募资管","description":"香港持牌资产管理机构，在基石协议中可作为投资者的酌情资产管理人。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041500011.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100037.pdf","names":["IvyRock Asset Management (HK) Limited","常春藤資產管理(香港)有限公司","常春藤资产管理(香港)有限公司"]},{"id":"temasek","name":"淡马锡","type":"sovereign","label":"政府全资投资公司","description":"新加坡政府全资持有的商业投资公司，拥有自身投资资产。太白投资为其间接全资子公司。","source":"https://www.temasek.com.sg/zh/about-us/faqs","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=265","names":["Temasek Holdings (Private) Limited","Taibai Investments Pte. Ltd."],"exactAllocations":["offering:09980:2026-01-26:cornerstone:2"],"exactAllocationProofs":{"offering:09980:2026-01-26:cornerstone:2":{"exactLabel":"Taibai Investments Pte. Ltd.","shares":1760600,"amountHkd":"436628800.00","legalNames":["Taibai Investments Pte. Ltd."]}}},{"id":"true-light-i","name":"True Light Fund I","type":"asset_mgmt","label":"私募投资基金","description":"True Light Investments H 为基金投资载体，管理人 True Light Capital 由淡马锡间接全资持有；该基金亦有其他投资者。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=266","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=482","names":["True Light Investments H Pte. Ltd."],"exactAllocations":["offering:03308:2026-07-22:cornerstone:2","offering:09980:2026-01-26:cornerstone:3"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:2":{"exactLabel":"True Light","shares":473900,"amountHkd":"464422000.00","legalNames":["True Light Investments H Pte. Ltd."]},"offering:09980:2026-01-26:cornerstone:3":{"exactLabel":"True Light Investments H Pte. Ltd.","shares":440100,"amountHkd":"109144800.00","legalNames":["True Light Investments H Pte. Ltd."]}}},{"id":"psbc-wealth","name":"中邮理财","type":"bank_wm","label":"银行理财","description":"中国邮政储蓄银行全资理财子公司；如通过QDII认购，按发行文件列示对应通道。","source":"https://www.psbc.com/cn/gsfw/tyjr/tylc_801/","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502076.pdf#page=7","names":["PSBC Wealth Management Co., Ltd.","中郵理財有限責任公司","中邮理财有限责任公司"]},{"id":"cloudalpha","name":"CloudAlpha Capital","type":"asset_mgmt","label":"香港对冲基金管理","description":"总部在香港，管理以科技股为重点的股票多空基金。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100035.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf","names":["CloudAlpha Capital Management Limited","CloudAlpha Capital"]},{"id":"mirae-securities-hk","name":"未来资产证券（香港）","type":"securities","label":"外资券商系资管","description":"韩国上市券商未来资产证券（006800.KS）的全资香港子公司，在所引机构认购中作为酌情管理人。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0227/2026022700015.pdf","names":["Mirae Asset Securities (HK) Limited","Mirae Asset Securities HK"]},{"id":"mirae-securities-kr","name":"未来资产证券（韩国）","type":"securities","label":"外资证券公司","description":"于韩国交易所上市的证券公司（006800.KS），香港资管子公司与韩国上市法人分别记录。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900025.pdf","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf","names":["Mirae Asset Securities Co., Ltd.","Mirae Asset Securities Co., Ltd"]},{"id":"ninety-one-asia","name":"晋达投资（亚洲）","type":"international","label":"国际资产管理","description":"晋达旗下在新加坡获基金管理牌照的投资管理机构。","source":"https://eservices.mas.gov.sg/fid/institution/detail/415561-NINETY-ONE-ASIA-PTE-LIMITED","contextSource":"https://ninetyone.com/zh/hong-kong/newsroom/ninety-one-appoints-andrea-ng-as-head-of-southeast-asia-advisor-business","names":["Ninety One Asia Pte. Limited"]},{"id":"first-sentier-hk","name":"首源投资（香港）","type":"international","label":"国际资产管理","description":"首源投资的香港机构，最终所属集团为三菱日联金融集团；不据此推断个别投资资金。","source":"https://www.firstsentierinvestors.com/hk/en/retail/footer/important-information.html","contextSource":"https://www.firstsentierinvestors.com/content/dam/cfsgam/uploadedFiles/Content/UploadedLiterature/manual/Asia/PdfForms/fsi-hkut-application-form.pdf","names":["First Sentier Investors (Hong Kong) Limited","首源投資（香港）有限公司","首源投资（香港）有限公司"]},{"id":"rime-capital","name":"RIME Capital","type":"asset_mgmt","label":"香港私募资管","description":"香港持牌管理机构，在招股书披露的认购中管理独立基金组合。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900025.pdf","contextSource":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092801977.pdf","names":["RIME Capital Limited"]},{"id":"cpp-sma-hhlra","name":"加拿大养老基金投资公司（HHLRA 管理专户）","type":"pension","label":"养老金专户","description":"HHLRA作为CPP Investments独立账户的投资管理人。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=266","contextSource":"https://www.cppinvestments.com/wp-content/uploads/2024/12/PVPGs-2024-Nov-2024-FINAL-SIMPLIFIED-CHINESE.pdf","names":[],"exactAllocations":["offering:02475:2026-06-30:cornerstone:4","offering:03661:2026-06-17:cornerstone:13"],"exactAllocationProofs":{"offering:02475:2026-06-30:cornerstone:4":{"code":"02475","allocationId":"offering:02475:2026-06-30:cornerstone:4","exactLabel":"HHLRA (CPP Investments SMA)","shares":1857300,"amountHkd":"117529944.00","legalNames":["HHLR Advisors, Ltd."],"id":"cpp-sma-hhlra","name":"加拿大养老基金投资公司（HHLRA 管理专户）","type":"pension","label":"养老金专户","description":"HHLRA作为CPP Investments独立账户的投资管理人。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=266","contextSource":"https://www.cppinvestments.com/wp-content/uploads/2024/12/PVPGs-2024-Nov-2024-FINAL-SIMPLIFIED-CHINESE.pdf"},"offering:03661:2026-06-17:cornerstone:13":{"code":"03661","allocationId":"offering:03661:2026-06-17:cornerstone:13","exactLabel":"HHLRA (CPP Investments SMA)","shares":919500,"amountHkd":"78341400.00","legalNames":["HHLR Advisors, Ltd."],"id":"cpp-sma-hhlra","name":"加拿大养老基金投资公司（HHLRA 管理专户）","type":"pension","label":"养老金专户","description":"HHLRA作为CPP Investments独立账户的投资管理人。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502076.pdf#page=6","contextSource":"https://www.cppinvestments.com/wp-content/uploads/2024/12/PVPGs-2024-Nov-2024-FINAL-SIMPLIFIED-CHINESE.pdf"}}},{"id":"cpf","name":"正大食品（Charoen Pokphand Foods）","type":"strategic","label":"产业投资","description":"泰国上市综合农牧食品集团（SET: CPF）。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0129/2026012900023.pdf","names":["Charoen Pokphand Foods Public Company Limited"]},{"id":"jsc-qizhi","name":"环泉启智","type":"asset_mgmt","label":"国资背景私募基金","description":"环泉启智（北京）股权投资基金间接全资持有认购载体；普通合伙人由北京金融控股集团控制。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000017.pdf#page=302","names":["JSC International Investment Fund SPC (acting for and on behalf of Qizhi SP)"]},{"id":"aspex-master","name":"Aspex Master Fund","type":"asset_mgmt","label":"香港管理的私募基金","description":"开曼基金，由获香港证监会第9类牌照的 Aspex Management (HK) Limited 全权管理。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0203/12010169/2026020300037_c.pdf","names":["Aspex Master Fund","Aspex Management (HK) Limited"]},{"id":"qia-rayyan","name":"卡塔尔投资局","type":"sovereign","label":"主权投资机构","description":"Al-Rayyan Holding LLC 为卡塔尔投资局间接持有的投资载体。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf#page=329","names":["Al-Rayyan Holding LLC"]},{"id":"blackrock-managed-03308","name":"贝莱德管理体系 · 联合获配","type":"international","label":"国际资产管理","description":"相关基金、机构或账户按该发行轮次合列。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=290","names":[],"exactAllocations":["offering:03308:2026-07-22:cornerstone:6"]},{"id":"blackrock-managed-07666","name":"贝莱德管理体系 · 联合获配","type":"international","label":"国际资产管理","description":"相关基金、机构或账户按该发行轮次合列。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0505/2026050500020_c.pdf#page=242","names":[],"exactAllocations":["offering:07666:2026-05-05:cornerstone:1"]},{"id":"tiger-global","name":"老虎环球基金（Tiger Global）","type":"asset_mgmt","label":"私募投资管理","description":"Internet Fund IIIA 的最终控股股东是 Tiger Global Singapore。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0824/12295410/2026082400054.pdf#page=3","names":[],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0831/2026083102409.pdf#page=6","exactAllocations":["offering:00625:2026-08-24:cornerstone:2"],"exactAllocationProofs":{"offering:00625:2026-08-24:cornerstone:2":{"exactLabel":"Internet Fund IIIA","shares":8564400,"amountHkd":"415887264.00","legalNames":["Internet Fund IIIA Pte. Ltd."]}}},{"id":"general-atlantic","name":"泛大西洋投资集团（General Atlantic）","type":"asset_mgmt","label":"成长型私募投资","description":"General Atlantic 新加坡基金全资持有本轮签约载体。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0824/12295410/2026082400054.pdf#page=3","names":[],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0831/2026083102409.pdf#page=6","exactAllocations":["offering:00625:2026-08-24:cornerstone:3"],"exactAllocationProofs":{"offering:00625:2026-08-24:cornerstone:3":{"exactLabel":"General Atlantic","shares":8079600,"amountHkd":"392345376.00","legalNames":["General Atlantic Singapore EDL Pte. Ltd."]}}},{"id":"jpm-imi-us","name":"摩根资产管理（美国）","type":"international","label":"国际资产管理","description":"J.P. Morgan Investment Management Inc. 为基金及独立委托账户提供投资管理。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/12005367/2026013000021.pdf","names":["J.P. Morgan Investment Management Inc."],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=289","exactAllocations":["offering:03308:2026-07-22:cornerstone:4"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:4":{"exactLabel":"JPMIMI","shares":1212400,"amountHkd":"1188152000.00","legalNames":[]}}},{"id":"fidelity-hk","name":"富达国际（香港）","type":"international","label":"国际资产管理","description":"FIL Investment Management (Hong Kong) Limited 为富达国际的香港主体；资金及账户安排按各轮披露。","source":"https://www.sfc.hk/en/Regulatory-functions/Products/List-of-Eligible-Collective-Investment-Schemes-under-new-CIES","names":["FIL Investment Management (Hong Kong) Limited"],"contextSource":"https://www.fidelityinternational.com/legal/documents/FF2/HK-en/pr.ff2.HK-en.HK.pdf"},{"id":"yonggang-fairshore-swap","name":"江苏永钢集团","type":"strategic","label":"产业资本","description":"钢铁冶炼、加工及销售企业；本笔基石由江苏永钢全额出资并承担全部投资盈亏。Aurora SF 为法律持股载体，由 Fairshore 管理，经华侨银行跨境掉期安排取得敞口。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000017.pdf#page=290","names":[],"contextSource":"https://di.hkex.com.hk/di/NSForm2.aspx?fn=CS20261104E00396&lang=EN&sa1=cl&sa2=ns&sc=02384","exactAllocations":["offering:02384:2026-10-20:cornerstone:1"],"exactAllocationProofs":{"offering:02384:2026-10-20:cornerstone:1":{"exactLabel":"Aurora SF","shares":13562000,"amountHkd":"1177181600.00","legalNames":["Aurora SF (sub-fund of EasternGate Investments VCC)"]}},"displayAliases":["江苏永钢","Jiangsu Yonggang Group Co., Ltd.","Aurora SF","Fairshore"]},{"id":"adia","name":"阿布扎比投资局（ADIA）","type":"sovereign","label":"主权投资机构","description":"由阿布扎比政府设立的独立投资机构。","source":"https://www.adia.ae/en/investments/governance","names":["Abu Dhabi Investment Authority"]},{"id":"schroders","name":"施罗德投资","type":"international","label":"国际资产管理","description":"施罗德旗下香港和新加坡分别持牌的投管主体；联合获配保留两名法律主体及披露总量。","source":"https://api.schroders.com/document-store/SISF-PRS-SGEN-2025-04-08.pdf","contextSource":"https://www.schroders.com/en-hk/hk/institutional/about-us/schroders-in-hong-kong/","names":["Schroder Investment Management (Singapore) Ltd","Schroder Investment Management (Singapore) Limited","Schroder Investment Management (Hong Kong) Limited"]},{"id":"janchor","name":"Janchor Partners","type":"asset_mgmt","label":"私募资产管理","description":"Janchor Partners Limited 管理其泛亚洲基金；获配主体及管理身份逐笔保留。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=188","names":["Janchor Partners Limited","Janchor Partners Pan-Asian Master Fund"]},{"id":"cpe-gof2","name":"CPE Global Opportunities Fund II","type":"asset_mgmt","label":"私募基金","description":"基金旗下认购载体单列；其报价和获配以各轮披露为准。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=188","names":["CPE Rosewood Investment Limited","CPE Global Opportunities Fund II, L.P."]},{"id":"xiamen-advanced","name":"厦门先进制造业基金","type":"asset_mgmt","label":"国资背景产业基金","description":"厦门先进制造业股权投资基金全资持有本轮认购载体；普通合伙人包括厦门海翼投资。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0320/2026032000029.pdf#page=217","names":[],"exactAllocations":["offering:02726:2026-03-20:cornerstone:1"],"exactAllocationProofs":{"offering:02726:2026-03-20:cornerstone:1":{"exactLabel":"Xiamen Advanced Intelligent Manufacturing Industry Investment Limited","shares":10058500,"amountHkd":"767061210.00","legalNames":["Xiamen Advanced Intelligent Manufacturing Industry Investment Limited"]}}},{"id":"victory-giant","name":"胜宏科技","type":"strategic","label":"产业投资","description":"印制电路板企业（300476.SZ／02476.HK）；全资附属公司宏兴国际为本轮认购载体。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0129/2026012900019.pdf#page=319","contextSource":"https://static.cninfo.com.cn/finalpage/2026-05-18/1225314110.PDF","names":[],"exactAllocations":["offering:03200:2026-01-29:cornerstone:1"],"exactAllocationProofs":{"offering:03200:2026-01-29:cornerstone:1":{"exactLabel":"Hongxing International Technology Limited","shares":4884200,"amountHkd":"467906360.00","legalNames":["Hongxing International Technology Limited"]}}},{"id":"baillie-gifford","name":"柏基投资（Baillie Gifford）","type":"international","label":"国际资产管理","description":"英国持牌酌情管理机构，代表具名基金及投资信托参与；保留不同法律主体。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082400017.pdf#page=248","names":["Baillie Gifford Overseas Limited","Baillie Gifford & Co"]},{"id":"ngs-super","name":"NGS Super","type":"pension","label":"澳洲养老金基金","description":"服务教育及社区从业者的澳洲退休金基金；NGS Super Pty Limited 为受托人。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082400017.pdf#page=249","names":["NGS Super Pty Limited"],"exactAllocations":["offering:03308:2026-07-22:cornerstone:14"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:14":{"exactLabel":"NGS Super Fund","shares":789850,"amountHkd":"774053000.00","legalNames":[]}}},{"id":"sinochem","name":"中国中化","type":"strategic","label":"国有产业集团","description":"中化香港是中国中化的全资境外投资控股平台；签约人为中化香港。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0129/2026012900024_c.pdf#page=342","names":[],"exactAllocations":["offering:02714:2026-01-29:cornerstone:4"],"exactAllocationProofs":{"offering:02714:2026-01-29:cornerstone:4":{"exactLabel":"Sinochem Hong Kong (Group) Company Limited","shares":12997400,"amountHkd":"506898600.00","legalNames":["Sinochem Hong Kong (Group) Company Limited"]}}},{"id":"yunfeng-capital","name":"云锋资本","type":"asset_mgmt","label":"私募股权投资","description":"New Alternative Limited 与 New Golden Future Limited 为云锋全资认购载体，逐轮保留获配主体。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf","names":["New Alternative Limited","New Golden Future Limited"],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/2026013000007.pdf"},{"id":"yf-joint-03308","name":"云锋相关载体与 Interlux Fund","type":"asset_mgmt","label":"基金联合获配","description":"中际旭创以 YF Capital 同组披露：New Alternative Limited 由云锋全资拥有，Interlux Fund, L.P. 同列，按披露总金额列示。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=291","names":[],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0729/2026072901629.pdf#page=4","exactAllocations":["offering:03308:2026-07-22:cornerstone:7"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:7":{"exactLabel":"YF Capital","shares":1184750,"amountHkd":"1161055000.00","legalNames":[]}}},{"id":"hao-advisors","name":"Hao 资产管理","type":"asset_mgmt","label":"私募资产管理","description":"Hao Capital Management Limited 为 Hao Great China Focus Fund 的投资管理人；香港持牌机构 Hao Advisors 为投资顾问。中际旭创同列 Hao Great China Focus Fund 与 Hao Fund I。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0313/12050446/2026031300060.pdf#page=43","names":["Hao Great China Focus Fund"],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=296","exactAllocations":["offering:03308:2026-07-22:cornerstone:23"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:23":{"exactLabel":"Hao Funds","shares":789850,"amountHkd":"774053000.00","legalNames":[]}}},{"id":"indus-capital","name":"Indus Capital Partners","type":"international","label":"国际资产管理","description":"独立亚太股票投资管理机构；Indus Select Master Fund 与 Vitruvius SICAV–Asian Equity 按各轮披露合列。","source":"https://www.induscap.com/","names":["Indus Select Master Fund, Ltd.","Vitruvius SICAV-Asian Equity"],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2021/0126/9597262/2021012600191.pdf","exactAllocations":["offering:03308:2026-07-22:cornerstone:12"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:12":{"exactLabel":"Indus Funds","shares":789850,"amountHkd":"774053000.00","legalNames":[]}}},{"id":"alibaba-alisoft","name":"阿里巴巴集团（Alisoft）","type":"strategic","label":"产业投资","description":"阿里巴巴集团（09988.HK／BABA.US）旗下 Alisoft China Holding Limited 持有部分云计算业务实体，亦为本组获配主体。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0930/2026093002173.pdf","names":["Alisoft China Holding Limited"],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2024/1016/11405812/2024101600043.pdf"},{"id":"deliante-tsai-family","name":"蔡衍明家族信托（Deliante）","type":"hk_family","label":"家族信托投资","description":"旺旺集团董事长蔡衍明设立家族信托，Deliante Holdings Co., Ltd. 为持有金融资产的投资载体。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf","names":["Deliante Holdings Co., Ltd."]},{"id":"hans-cnc-mason","name":"大族数控（香港麦瑟）","type":"strategic","label":"产业投资","description":"大族数控（301200.SZ／03200.HK）的全资子公司香港麦瑟，经营印制电路板检测设备及零部件。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf","names":["Hong Kong Mason Electronics Co., Ltd."]},{"id":"barings-hk","name":"霸菱资产管理（亚洲）","type":"international","label":"国际资产管理","description":"霸菱香港持牌投资管理主体，按实际获配逐宗列示。","source":"https://www.barings.com/globalassets/hong-kong-only/barings_firm_overview_en_hk.pdf","names":["Baring Asset Management (Asia) Limited"]},{"id":"aberdeen-asia","name":"安本投资（abrdn Asia）","type":"international","label":"国际资产管理","description":"新加坡注册的 Aberdeen Group 全资资产管理公司。","source":"https://www.aberdeeninvestments.com/docs?editionId=18ba1ac8-fafd-4e11-b285-57e763e8b55a","names":["abrdn Asia Limited"]},{"id":"bain-credit-03308","name":"贝恩资本信贷（BCC Asia Aggregator）","type":"international","label":"另类资产管理","description":"中际旭创披露的认购载体为 BCC Asia Aggregator, L.P.；Bain Capital Credit, LP 为投资顾问。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=293","names":[],"contextSource":"https://www.baincapitalcredit.com/about","exactAllocations":["offering:03308:2026-07-22:cornerstone:15"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:15":{"exactLabel":"Bain Capital","shares":789850,"amountHkd":"774053000.00","legalNames":[]}}},{"id":"foresight-hk","name":"睿远基金（香港）","type":"asset_mgmt","label":"私募及公募基金管理","description":"披露的获配包括受管理的 SPC 独立投资组合和中国股票基金；各发行按公告的获配主体和合计金额列示。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf","names":[],"contextSource":"https://www.sfc.hk/en/Regulatory-functions/Products/List-of-Eligible-Collective-Investment-Schemes-under-new-CIES","exactAllocations":["offering:02384:2026-10-20:cornerstone:7","offering:02475:2026-06-30:cornerstone:8","offering:06132:2026-06-12:cornerstone:1","offering:02476:2026-04-13:cornerstone:8","offering:01779:2026-05-28:cornerstone:7","offering:01779:2026-05-28:cornerstone:8","offering:01779:2026-05-28:cornerstone:9","offering:01779:2026-05-28:cornerstone:10"],"exactAllocationProofs":{"offering:02384:2026-10-20:cornerstone:7":{"exactLabel":"Foresight Funds","shares":2712400,"amountHkd":"235436320.00","legalNames":["Foresight Global Superior Choice SPC — Global Superior Choice Fund 1 SP","Foresight Global Superior Choice SPC — Vision Fund 1 SP","Foresight Global Superior Choice SPC — Vision Fund 3 SP","Foresight Global Superior Choice SPC — Horizon Fund 1 SP","Foresight Global Superior Choice SPC — Horizon Next Fund SP"]},"offering:02475:2026-06-30:cornerstone:8":{"exactLabel":"Foresight Funds","shares":8667800,"amountHkd":"548498384.00","legalNames":["Foresight Global Superior Choice SPC — Global Superior Choice Fund 1 SP","Foresight Global Superior Choice SPC — Vision Fund 1 SP","Foresight Global Superior Choice SPC — Horizon Fund 1 SP","Foresight Global Superior Choice SPC — Horizon Next Fund SP","Foresight China Equity Fund"]},"offering:06132:2026-06-12:cornerstone:1":{"exactLabel":"Foresight Funds","shares":2395400,"amountHkd":"195943720.00","legalNames":["Foresight Global Superior Choice SPC — Global Superior Choice Fund 1 SP","Foresight Global Superior Choice SPC — Vision Fund 1 SP","Foresight Global Superior Choice SPC — Horizon Fund 1 SP","Foresight Global Superior Choice SPC — Horizon Next Fund SP","Foresight International Series — Foresight China Equity Fund"]},"offering:02476:2026-04-13:cornerstone:8":{"exactLabel":"Foresight combined 3 portfolios","shares":1120300,"amountHkd":"235128564.00","legalNames":[]},"offering:01779:2026-05-28:cornerstone:7":{"exactLabel":"Foresight Global Superior Choice SPC — Vision Fund 1 SP","shares":474650,"amountHkd":"45594879.00","legalNames":["Foresight Global Superior Choice SPC"]},"offering:01779:2026-05-28:cornerstone:8":{"exactLabel":"Foresight Global Superior Choice SPC — Global Superior Choice Fund 1 SP","shares":258900,"amountHkd":"24869934.00","legalNames":["Foresight Global Superior Choice SPC"]},"offering:01779:2026-05-28:cornerstone:9":{"exactLabel":"Foresight Global Superior Choice SPC — Horizon Fund 1 SP","shares":40750,"amountHkd":"3914445.00","legalNames":["Foresight Global Superior Choice SPC"]},"offering:01779:2026-05-28:cornerstone:10":{"exactLabel":"Foresight Global Superior Choice SPC — Horizon Next Fund SP","shares":40750,"amountHkd":"3914445.00","legalNames":["Foresight Global Superior Choice SPC"]}}},{"id":"tairen-alpha","name":"Tairen Alpha Fund","type":"asset_mgmt","label":"私募投资基金","description":"开曼基金 Tairen Alpha Fund Limited，Tairen Capital Limited 担任管理人。","source":"https://reports.adviserinfo.sec.gov/reports/ADV/300911/PDF/300911.pdf","names":["Tairen Alpha Fund Limited"],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=296","exactAllocations":["offering:03308:2026-07-22:cornerstone:22"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:22":{"exactLabel":"Tairen","shares":789850,"amountHkd":"774053000.00","legalNames":[]}}},{"id":"wellington-03308","name":"惠灵顿管理（Wellington）","type":"international","label":"国际资产管理","description":"美国注册投资顾问 Wellington Management Company LLP 在中际旭创一轮担任酌情投资顾问。","source":"https://www.wellington.com/en/legal/important-disclosure","names":[],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=292","exactAllocations":["offering:03308:2026-07-22:cornerstone:10"],"exactAllocationProofs":{"offering:03308:2026-07-22:cornerstone:10":{"exactLabel":"Wellington","shares":789850,"amountHkd":"774053000.00","legalNames":[]}}},{"id":"emerald-chuangke","name":"上海创客天地（Emerald Prime）","type":"asset_mgmt","label":"股权投资","description":"上海创客天地伊号企业发展中心（有限合伙）全资持有北京君正本轮认购载体 Emerald Prime Group Limited。","source":"https://di.hkex.com.hk/di/NSForm2.aspx?fn=CS20260903E00175","names":["Emerald Prime Group Limited"],"contextSource":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082401907.pdf#page=6"},{"id":"blackrock-managed-09980","name":"贝莱德管理体系 · 东鹏饮料","type":"international","label":"国际资产管理","description":"东鹏饮料合计披露由贝莱德旗下机构酌情管理的基金和专户获配，各具名账户保留。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf","names":[],"contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0202/2026020203212.pdf#page=5","exactAllocations":["offering:09980:2026-01-26:cornerstone:4"],"exactAllocationProofs":{"offering:09980:2026-01-26:cornerstone:4":{"exactLabel":"BlackRock Funds","shares":1886300,"amountHkd":"467802400.00","legalNames":["Government Employees Pension Fund","National Pension Service, Republic of Korea","The 32 Capital Master Fund SPC Ltd.","Pan Asia Opportunities Master Fund Ltd.","BLACKROCK STRATEGIC FUNDS — BlackRock Systematic Asia Pacific Equity Absolute Return Fund","BlackRock Global Equity Market Neutral Fund of BlackRock Funds","Baldr Bayes Fund Inc.","BlackRock Systematic Total Alpha Master Fund Ltd.","EMN BNH Fund, LP","Global Alpha Opportunities Master Fund Ltd.","SAE Liquidity Fund LP","Emerging Markets Alpha Master Fund Ltd.","BlackRock Global Funds — Emerging Markets Equity Income Fund","BlackRock Global Funds — Emerging Markets Sustainable Equity Fund","BlackRock Global Funds — Emerging Markets Fund","BlackRock Emerging Markets Fund, Inc.","BlackRock Emerging Markets Collective Fund","BlackRock Emerging Markets Fund","BLACKROCK STRATEGIC FUNDS — BlackRock Systematic Global Equity Absolute Return Fund","Public Sector Pension Investment Board","BlackRock Systematic China Absolute Return Master Fund Ltd.","All China Opportunities Fund"]}}},{"id":"shanghai-jingshi-xcmg","name":"上海经石（徐工产业资本）","type":"strategic","label":"产业资本","description":"上海经石为出资及承担盈亏的最终客户。徐工机械通过徐州徐工产业投资合伙企业间接持有绝大部分有限合伙权益。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900135.pdf#page=260","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0707/2026070702043.pdf#page=5","names":[],"displayAliases":["上海经石","XCMG","徐工机械","Aurora SF","Fairshore"],"exactAllocations":["offering:07687:2026-06-29:cornerstone:2"],"exactAllocationProofs":{"offering:07687:2026-06-29:cornerstone:2":{"exactLabel":"Aurora SF (Arrangement)","shares":1336800,"amountHkd":"117531456.00","legalNames":["EasternGate Investments VCC — Aurora SF"]}},"verifiedVehicle":"EasternGate Investments VCC — Aurora SF"},{"id":"haikou-lanxin-zhitong","name":"海口澜鑫志同","type":"asset_mgmt","label":"投资合伙企业","description":"海口澜鑫志同投资中心合伙企业（有限合伙）全额出资并承担盈亏，主要关注医疗健康与消费领域。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0706/2026070602117.pdf#page=10","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0706/2026070602117.pdf#page=7","names":[],"displayAliases":["海口澜鑫","Haikou Lanxin Zhitong","Aurora SF","Fairshore"],"exactAllocations":["offering:02667:2026-06-26:cornerstone:2"],"exactAllocationProofs":{"offering:02667:2026-06-26:cornerstone:2":{"exactLabel":"Aurora SF","shares":9010500,"amountHkd":"49557750.00","legalNames":["EasternGate Investments VCC — Aurora SF"]}},"verifiedVehicle":"EasternGate Investments VCC — Aurora SF"},{"id":"binzhou-guotou-investment","name":"滨州国投","type":"strategic","label":"地方国资","description":"滨州国投投资管理集团有限公司全额出资并承担盈亏；滨州国有资本投资运营集团全资持有，由滨州市国资委最终控制。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000101.pdf#page=221","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0709/2026070901273.pdf#page=5","names":[],"displayAliases":["滨州国投投资管理集团有限公司","Binzhou Guotou","Aurora SF","Fairshore"],"exactAllocations":["offering:06745:2026-06-30:cornerstone:3"],"exactAllocationProofs":{"offering:06745:2026-06-30:cornerstone:3":{"exactLabel":"Aurora SF","shares":13219000,"amountHkd":"46002120.00","legalNames":[]}},"verifiedVehicle":"EasternGate Investments VCC — Aurora SF"},{"id":"nexchip-industrial","name":"晶合集成","type":"strategic","label":"产业资本","description":"合肥晶合集成电路股份有限公司（688249.SH）是全额出资并承担盈亏的最终客户，招股书披露由合肥市国资委实际控制。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041500011.pdf#page=275","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0422/2026042202072.pdf#page=6","names":[],"displayAliases":["Nexchip Semiconductor Corporation","合肥晶合集成","Aurora SF","Fairshore"],"exactAllocations":["offering:03296:2026-04-15:cornerstone:11"],"exactAllocationProofs":{"offering:03296:2026-04-15:cornerstone:11":{"exactLabel":"Aurora SF (Arrangement)","shares":2521600,"amountHkd":"195928320.00","legalNames":[]}},"verifiedVehicle":"EasternGate Investments VCC — Aurora SF"},{"id":"beijing-yian-befar-scheme","name":"北京益安管理的投资计划","type":"asset_mgmt","label":"私募投资计划","description":"本笔由北京益安管理的投资计划全额出资并承担投资盈亏；华泰资本投资以非酌情方式持有股份。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000101.pdf#page=219","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0709/2026070901273.pdf#page=5","names":[],"displayAliases":["北京益安","Beijing Yian"],"exactAllocations":["offering:06745:2026-06-30:cornerstone:1"],"exactAllocationProofs":{"offering:06745:2026-06-30:cornerstone:1":{"exactLabel":"Beijing Yian and HTCI (Beijing Yian OTC swaps)","shares":33774000,"amountHkd":"117533520.00","legalNames":["Huatai Capital Investment Limited"]}}},{"id":"luhua-daosheng","name":"鲁花道生集团","type":"strategic","label":"产业资本","description":"鲁花控股全资投资平台，本笔由鲁花道生全额出资并承担投资盈亏；华泰资本投资以非酌情方式持有股份。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000101.pdf#page=220","contextSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0709/2026070901273.pdf#page=5","names":[],"displayAliases":["鲁花控股","Luhua Daosheng"],"exactAllocations":["offering:06745:2026-06-30:cornerstone:2"],"exactAllocationProofs":{"offering:06745:2026-06-30:cornerstone:2":{"exactLabel":"Luhua Daosheng and HTCI (Luhua Daosheng OTC swaps)","shares":13509000,"amountHkd":"47011320.00","legalNames":["Huatai Capital Investment Limited"]}}}];
const publicCornerstoneKey=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[.,，。]/g,"").replace(/\s+/g," ").trim();
const publicCornerstoneRegistryByName=new Map(publicCornerstoneRegistry.flatMap(e=>e.names.map(n=>[publicCornerstoneKey(n),e])));
const publicCornerstoneRegistryByAllocation=new Map(publicCornerstoneRegistry.flatMap(e=>(e.exactAllocations||[]).map(n=>[n,e])));
const cornerstoneManagerRole=/^(?:投資|投资|基金|酌情|簽約|签约|相關|相关|代表基金|主要|受委託|受委托|副投資|副投资).*(?:管理人|管理機構|管理机构|管理代理人)$/;
const verifiedCornerstoneBrandRows = {"offering:03308:2026-07-22:cornerstone:3":{"entity":"hhlra","label":"HHLRA","shares":2369550,"amount":"2322159000.00","bucket":"合计披露","detail":"HACF, L.P.；加拿大养老基金投资公司、阿布扎比投资局独立专户","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=289"},"offering:02475:2026-06-30:cornerstone:3":{"entity":"hhlra","label":"HHLRA (fund account)","shares":24765100,"amount":"1567135528.00","bucket":"管理基金","detail":"HACF, L.P.（招股书列名载体）","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=266"},"offering:02475:2026-06-30:cornerstone:4":{"entity":"hhlra","label":"HHLRA (CPP Investments SMA)","shares":1857300,"amount":"117529944.00","bucket":"独立专户","detail":"加拿大养老基金投资公司专户","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070801342.pdf#page=6"},"offering:03661:2026-06-17:cornerstone:12":{"entity":"hhlra","label":"HHLRA (fund allocation)","shares":3586200,"amount":"305544240.00","bucket":"管理基金","detail":"HACF, L.P.（权益披露列名）","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502076.pdf#page=6"},"offering:03661:2026-06-17:cornerstone:13":{"entity":"hhlra","label":"HHLRA (CPP Investments SMA)","shares":919500,"amount":"78341400.00","bucket":"独立专户","detail":"加拿大养老基金投资公司专户","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502076.pdf#page=6"},"offering:03308:2026-07-22:cornerstone:6":{"entity":"blackrock-brand","label":"BlackRock","shares":1974600,"amount":"1935108000.00","bucket":"合计披露","detail":"贝莱德旗下投资管理子公司酌情管理的基金及独立专户","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=290"},"offering:07666:2026-05-05:cornerstone:1":{"entity":"blackrock-brand","label":"BlackRock","shares":37304500,"amount":"391697250.00","bucket":"合计披露","detail":"协议列名基金及机构包括英国矿工养老金、韩国国民年金及加拿大公共部门养老金投资委员会","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0505/2026050500020_c.pdf#page=383"},"offering:06880:2026-06-29:cornerstone:3":{"entity":"blackrock-brand","label":"BlackRock","shares":662680,"amount":"195888208.00","bucket":"合计披露","detail":"协议列名基金及机构包括 Future of Transport Fund、韩国国民年金及 Government Employees Pension Fund","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf#page=424"},"offering:01879:2026-04-20:cornerstone:4":{"entity":"blackrock-brand","label":"BlackRock","shares":641355,"amount":"117496236.00","bucket":"合计披露","detail":"协议列名基金及机构包括 China Fund、加拿大公共部门养老金投资委员会及韩国国民年金","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf"},"offering:01768:2026-01-20:cornerstone:3":{"entity":"blackrock-brand","label":"BlackRock","shares":1153000,"amount":"272799800.00","bucket":"合计披露","detail":"协议列名基金及机构包括 IBERCAJA EMERGENTES、China Fund 和韩国国民年金","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0120/2026012000025.pdf"},"offering:06715:2026-06-22:cornerstone:1":{"entity":"blackrock-brand","label":"BlackRock Funds","shares":3113300,"amount":"235054150.00","bucket":"合计披露","detail":"贝莱德旗下投资管理公司酌情管理的基金及独立专户","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062200025.pdf#page=258"},"offering:09980:2026-01-26:cornerstone:4":{"entity":"blackrock-brand","label":"BlackRock Funds","shares":1886300,"amount":"467802400.00","bucket":"合计披露","detail":"贝莱德旗下投资管理公司酌情管理的基金及独立专户","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf"},"offering:07666:2026-05-05:cornerstone:5":{"entity":"hhlra","label":"HHLRA","shares":5968500,"amount":"62669250.00","bucket":"管理基金","detail":"HHLR Advisors 代表开曼有限合伙基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0505/2026050500020_c.pdf#page=243"},"offering:01879:2026-04-20:cornerstone:9":{"entity":"hhlra","label":"HHLRA FUNDS","shares":427560,"amount":"78328992.00","bucket":"管理基金","detail":"HHLR Advisors 代表基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf"},"offering:01081:2026-05-28:cornerstone:2":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":2948200,"amount":"195760480.00","bucket":"管理基金","detail":"HHLR Advisors 代表基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800019.pdf#page=205"},"offering:01081:2026-05-28:cornerstone:3":{"entity":"hhlra","label":"Hillhouse Investment Management, Ltd.","shares":2948200,"amount":"195760480.00","bucket":"管理基金","detail":"Hillhouse Investment Management 代表基金认购；招股书拟用载体 HH RSV-XVII Holdings Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800019.pdf#page=205"},"offering:06656:2026-04-08:cornerstone:4":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":338200,"amount":"109644440.00","bucket":"管理基金","detail":"HHLR Advisors 代表其管理的开曼有限合伙基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0408/2026040800017.pdf#page=218"},"offering:06656:2026-04-08:cornerstone:5":{"entity":"hhlra","label":"Hillhouse Investment Management, Ltd.","shares":169100,"amount":"54822220.00","bucket":"管理基金","detail":"Hillhouse Investment Management 代表其管理的开曼有限合伙基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0408/2026040800017.pdf#page=218"},"offering:01021:2026-03-20:cornerstone:1":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":13802400,"amount":"234640800.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0320/2026032000035.pdf#page=238"},"offering:03277:2026-04-09:cornerstone:2":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":2945900,"amount":"117482492.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900047.pdf#page=224"},"offering:02692:2026-02-27:cornerstone:1":{"entity":"hhlra","label":"HHLRA","shares":1644800,"amount":"117241344.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0227/2026022700016_c.pdf"},"offering:03200:2026-01-29:cornerstone:4":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":2035000,"amount":"194953000.00","bucket":"管理基金","detail":"HHLR Advisors 代表其管理的开曼有限合伙基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0129/2026012900019.pdf#page=320"},"offering:00668:2026-06-23:cornerstone:6":{"entity":"hhlra","label":"HACF, L.P.","shares":1577700,"amount":"156697164.00","bucket":"管理基金","detail":"HACF, L.P. 直接认购，由 HHLR Advisors 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0623/2026062300037.pdf#page=212"},"offering:07688:2026-05-12:cornerstone:4":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":2969200,"amount":"78357188.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0512/2026051200017.pdf#page=226"},"offering:06106:2026-06-15:cornerstone:1":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":1156650,"amount":"117515640.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0615/2026061500013.pdf#page=265"},"offering:02476:2026-04-13:cornerstone:9":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":1120300,"amount":"235128564.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=189"},"offering:01377:2026-06-30:cornerstone:2":{"entity":"hhlra","label":"HHLR ADVISORS, LTD.","shares":618600,"amount":"235068000.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000041.pdf#page=256"},"offering:02249:2026-06-30:cornerstone:12":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":3639400,"amount":"117552620.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=234"},"offering:00537:2026-06-30:cornerstone:1":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":4261300,"amount":"195934574.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购；招股书拟用载体 HACF, L.P.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000023.pdf#page=221"},"offering:09630:2026-06-17:cornerstone:9":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":371950,"amount":"94002923.50","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700039.pdf#page=225"},"offering:09981:2026-02-05:cornerstone:1":{"entity":"hhlra","label":"HHLR Advisors, Ltd.","shares":9703000,"amount":"194933270.00","bucket":"管理基金","detail":"HHLR Advisors 代表管理基金认购","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0205/2026020500055.pdf#page=219"},"offering:03308:2026-07-22:cornerstone:8":{"entity":"aspex-master","label":"Aspex","shares":1184750,"amount":"1161055000.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=291"},"offering:01377:2026-06-30:cornerstone:3":{"entity":"aspex-master","label":"ASPEX MASTER FUND","shares":618600,"amount":"235068000.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000041.pdf#page=257"},"offering:00668:2026-06-23:cornerstone:2":{"entity":"aspex-master","label":"Aspex Master Fund","shares":3944400,"amount":"391757808.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0623/2026062300037.pdf#page=211"},"offering:01879:2026-04-20:cornerstone:12":{"entity":"aspex-master","label":"Aspex","shares":427560,"amount":"78328992.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf#page=237"},"offering:00470:2026-02-03:cornerstone:3":{"entity":"aspex-master","label":"Aspex Master Fund","shares":17020700,"amount":"779548060.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0203/2026020300009.pdf#page=355"},"offering:06809:2026-01-30:cornerstone:6":{"entity":"aspex-master","label":"Aspex Master Fund","shares":3064000,"amount":"327510960.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/2026013000007.pdf#page=265"},"offering:00100:2025-12-31:cornerstone:3":{"entity":"aspex-master","label":"Aspex Master Fund","shares":1650400,"amount":"272316000.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100025.pdf#page=395"},"offering:06082:2025-12-22:cornerstone:4":{"entity":"aspex-master","label":"Aspex Master Fund","shares":11913600,"amount":"233506560.00","bucket":"管理基金","detail":"Aspex Master Fund 签约认购；Aspex Management (HK) Limited 管理","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1222/2025122200019.pdf#page=344"},"offering:02384:2026-10-20:cornerstone:3":{"entity":"jpm-am-brand","label":"JPMAMAPL","shares":6781000,"amount":"588590800.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan China Pioneer A-Share Fund","JPMorgan China A-Share Opportunities Fund","JPMorgan Funds – China A-Share Opportunities Fund","JPMorgan China Growth and Income PLC","JPMorgan Funds – China Fund","JPMorgan Funds – Greater China Fund","JPMorgan SAR Greater China Fund"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000017.pdf#page=291"},"offering:03228:2026-09-21:cornerstone:13":{"entity":"jpm-am-brand","label":"JPMAMAPL","shares":561100,"amount":"39209668.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan China Growth and Income PLC"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0921/2026092100035.pdf#page=207"},"offering:03308:2026-07-22:cornerstone:4":{"entity":"jpm-am-brand","label":"JPMIMI","shares":1212400,"amount":"1188152000.00","bucket":"合计披露","detail":"J.P. Morgan Investment Management Inc. · 代表所管理的基金及账户","legalName":"J.P. Morgan Investment Management Inc.","accounts":["JP Morgan Chase Retirement Plan – GEM Discovery","JPM Emerging Markets Equity Fund (US Mutual Fund)","JPM Emerging Markets Equity Fund (Lux SICAV Fund)","JPM Emerging Markets Fund"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=289"},"offering:03308:2026-07-22:cornerstone:5":{"entity":"jpm-am-brand","label":"JPMAMAPL","shares":762200,"amount":"746956000.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan China Pioneer A-Share Fund","JPMorgan China A-Share Opportunities Fund","JPMorgan Funds – China A-Share Opportunities Fund","JPMorgan China Growth and Income PLC","JPMorgan Funds – China Fund"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=290"},"offering:06951:2026-06-30:cornerstone:2":{"entity":"jpm-am-brand","label":"JPMorgan Asset Management (Asia Pacific) Limited","shares":3906700,"amount":"391842010.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan Funds-China A-share Opportunities","JPMorgan China Pioneer A-share Funds","JPMorgan China A-share Opportunities","JPMorgan Funds – China Fund","JPMorgan China Growth and Income"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000323.pdf#page=267"},"offering:07687:2026-06-29:cornerstone:4":{"entity":"jpm-am-brand","label":"JPMorgan Asset Management (Asia Pacific) Limited","shares":2228050,"amount":"195890156.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan China","JPMorgan China Growth and Income","JPMorgan Asian Smaller Companies Fund","JPMorgan Asia Growth and Income PLC"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900135.pdf#page=261"},"offering:09630:2026-06-17:cornerstone:4":{"entity":"jpm-am-brand","label":"JPMorgan Asset Management (Asia Pacific) Limited","shares":619950,"amount":"156679963.50","bucket":"管理基金","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan Funds-China A share Opportunities","JPMorgan China Pioneer-A","JPMorgan China A share Opportunities"],"otherMandates":false,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700039.pdf#page=222"},"offering:03661:2026-06-17:cornerstone:2":{"entity":"jpm-am-brand","label":"JPMorgan Asset Management (Asia Pacific) Limited","shares":4505700,"amount":"383885640.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan Funds-China A-share Opportunities","JPMorgan China Pioneer A-share Funds","JPMorgan China A-share Opportunities","JPMorgan Funds – China Fund","JPMorgan China Growth and Income"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700041.pdf#page=250"},"offering:03296:2026-04-15:cornerstone:1":{"entity":"jpm-am-brand","label":"JPMAMAPL","shares":6858800,"amount":"532928760.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan Funds-China A-Share Opportunities Fund","JPMorgan Funds – China Fund","JPMorgan Asia Equity Dividend Fund","JPMorgan Asia Equity High Income","JPMorgan China Pioneer A-Share Fund","JPMorgan Funds – Asia Pacific Income Fund","JPMorgan China Growth and Income PLC"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041500011.pdf#page=271"},"offering:06809:2026-01-30:cornerstone:1":{"entity":"jpm-am-brand","label":"J.P. Morgan Investment Management Inc.","shares":4814800,"amount":"514653972.00","bucket":"合计披露","detail":"J.P. Morgan Investment Management Inc. · 代表所管理的基金及账户","legalName":"J.P. Morgan Investment Management Inc.","accounts":["JPMorgan Funds – Emerging Markets Opportunities Fund","JPMorgan Funds – Emerging Markets Equity Fund","JPMorgan Emerging Markets Equity Fund","JPMorgan Fund ICVC – JPM Emerging Markets Fund","Global Emerging Markets Discovery Fund, LLC"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/2026013000007.pdf#page=263"},"offering:09980:2026-01-26:cornerstone:8":{"entity":"jpm-am-brand","label":"JPMorgan Asset Management (Asia Pacific) Limited","shares":943100,"amount":"233888800.00","bucket":"合计披露","detail":"JPMorgan Asset Management (Asia Pacific) Limited · 代表所管理的基金及账户","legalName":"JPMorgan Asset Management (Asia Pacific) Limited","accounts":["JPMorgan China Pioneer A-Share Fund","JPMorgan China A-Share Opportunities Fund","JPMorgan Funds – China A-Share Opportunities Fund"],"otherMandates":true,"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf#page=332"},"offering:03308:2026-07-22:cornerstone:1":{"entity":"temasek","label":"Taibai","shares":1895650,"amount":"1857737000.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=288"},"offering:06951:2026-06-30:cornerstone:1":{"entity":"temasek","label":"Temasek","shares":3906700,"amount":"391842010.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000323.pdf#page=267"},"offering:02475:2026-06-30:cornerstone:1":{"entity":"temasek","label":"Taibai Investments Pte. Ltd.","shares":19812100,"amount":"1253709688.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=265"},"offering:01879:2026-04-20:cornerstone:7":{"entity":"temasek","label":"Temasek","shares":641355,"amount":"117496236.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf#page=236"},"offering:09980:2026-01-26:cornerstone:2":{"entity":"temasek","label":"Taibai Investments Pte. Ltd.","shares":1760600,"amount":"436628800.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf#page=329"},"offering:01768:2026-01-20:cornerstone:2":{"entity":"temasek","label":"Temasek","shares":1482400,"amount":"350735840.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0120/2026012000025.pdf#page=339"},"offering:02384:2026-10-20:cornerstone:5":{"entity":"cpe-gof2","label":"CPE Bodhi","shares":3435700,"amount":"298218760.00","bucket":"Global Opportunities Fund II","detail":"CPE Bodhi Investment Limited 签约认购；基金控制","legalName":"CPE Bodhi Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000017.pdf#page=291"},"offering:03228:2026-09-21:cornerstone:1":{"entity":"cpe-gof2","label":"CPE Redwood","shares":5611100,"amount":"392103668.00","bucket":"Global Opportunities Fund II","detail":"CPE Redwood Investment Limited 签约认购；基金控制","legalName":"CPE Redwood Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0921/2026092100035.pdf#page=204"},"offering:03308:2026-07-22:cornerstone:16":{"entity":"cpe-gof2","label":"CPE","shares":789850,"amount":"774053000.00","bucket":"Global Opportunities Fund II","detail":"CPE Hawthorn Investment Limited 签约认购；基金控制","legalName":"CPE Hawthorn Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=294"},"offering:06951:2026-06-30:cornerstone:3":{"entity":"cpe-gof2","label":"CPE River Investment Limited","shares":3906700,"amount":"391842010.00","bucket":"Global Opportunities Fund II","detail":"CPE River Investment Limited 签约认购；基金附属公司","legalName":"CPE River Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000323.pdf#page=267"},"offering:02475:2026-06-30:cornerstone:6":{"entity":"cpe-gof2","label":"CPE Neem Investment Limited","shares":9286900,"amount":"587675032.00","bucket":"Global Opportunities Fund II","detail":"CPE Neem Investment Limited 签约认购；基金附属公司","legalName":"CPE Neem Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=266"},"offering:01377:2026-06-30:cornerstone:5":{"entity":"cpe-gof2","label":"CPE INVESTMENT XV LIMITED","shares":412400,"amount":"156712000.00","bucket":"Global Opportunities Fund II","detail":"CPE Investment XV Limited 签约认购；基金附属公司","legalName":"CPE Investment XV Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000041.pdf#page=257"},"offering:00537:2026-06-30:cornerstone:2":{"entity":"cpe-gof2","label":"CPE Hemlock Investment Limited","shares":2130600,"amount":"97964988.00","bucket":"Global Opportunities Fund II","detail":"CPE Hemlock Investment Limited 签约认购；基金附属公司","legalName":"CPE Hemlock Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000023.pdf#page=223"},"offering:09630:2026-06-17:cornerstone:6":{"entity":"cpe-gof2","label":"CPE Chestnut Investment Limited","shares":557950,"amount":"141010703.50","bucket":"Global Opportunities Fund II","detail":"CPE Chestnut Investment Limited 签约认购；基金附属公司","legalName":"CPE Chestnut Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700039.pdf#page=222"},"offering:03661:2026-06-17:cornerstone:3":{"entity":"cpe-gof2","label":"CPE Ginkgo Investment Limited","shares":3494200,"amount":"297705840.00","bucket":"Global Opportunities Fund II","detail":"CPE Ginkgo Investment Limited 签约认购；基金附属公司","legalName":"CPE Ginkgo Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700041.pdf#page=250"},"offering:01081:2026-05-28:cornerstone:4":{"entity":"cpe-gof2","label":"CPE Juniper Investment Limited","shares":4716000,"amount":"313142400.00","bucket":"Global Opportunities Fund II","detail":"CPE Juniper Investment Limited 签约认购；基金附属公司","legalName":"CPE Juniper Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800019.pdf#page=206"},"offering:02476:2026-04-13:cornerstone:1":{"entity":"cpe-gof2","label":"CPE Rosewood Investment Limited","shares":2800700,"amount":"587810916.00","bucket":"Global Opportunities Fund II","detail":"CPE Rosewood Investment Limited 签约认购；基金附属公司","legalName":"CPE Rosewood Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=187"},"offering:03277:2026-04-09:cornerstone:1":{"entity":"cpe-gof2","label":"CPE Peepal Investment Limited","shares":2945900,"amount":"117482492.00","bucket":"Global Opportunities Fund II","detail":"CPE Peepal Investment Limited 签约认购；基金附属公司","legalName":"CPE Peepal Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900047.pdf#page=224"},"offering:06656:2026-04-08:cornerstone:8":{"entity":"cpe-gof2","label":"CPE Energy Investment Limited","shares":362300,"amount":"117457660.00","bucket":"Global Opportunities Fund II","detail":"CPE Energy Investment Limited 签约认购；基金附属公司","legalName":"CPE Energy Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0408/2026040800017.pdf#page=219"},"offering:02636:2026-10-07:cornerstone:1":{"entity":"gic","label":"GIC","shares":3777000,"amount":"133328100.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1007/2026100700007.pdf#page=224"},"offering:02475:2026-06-30:cornerstone:5":{"entity":"gic","label":"GIC Private Limited","shares":18573800,"amount":"1175350064.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=266"},"offering:06880:2026-06-29:cornerstone:1":{"entity":"gic","label":"GIC","shares":2650760,"amount":"783564656.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf#page=246"},"offering:09637:2026-06-18:cornerstone:1":{"entity":"gic","label":"GIC Private Limited","shares":7627200,"amount":"172374720.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0618/2026061800025.pdf#page=248"},"offering:03661:2026-06-17:cornerstone:1":{"entity":"gic","label":"GIC Private Limited","shares":4597700,"amount":"391724040.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700041.pdf#page=249"},"offering:01081:2026-05-28:cornerstone:1":{"entity":"gic","label":"GIC Private Limited","shares":9434400,"amount":"626444160.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800019.pdf#page=205"},"offering:01879:2026-04-20:cornerstone:2":{"entity":"gic","label":"GIC","shares":855135,"amount":"156660732.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf#page=234"},"offering:03200:2026-01-29:cornerstone:2":{"entity":"gic","label":"GIC Private Limited","shares":7326300,"amount":"701859540.00","bucket":"储备管理机构","detail":"GIC Private Limited 签约认购","legalName":"GIC Private Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0129/2026012900019.pdf#page=319"},"offering:03308:2026-07-22:cornerstone:9":{"entity":"adia","label":"ADIA","shares":789850,"amount":"774053000.00","bucket":"直接认购","detail":"阿布扎比投资局直接签约认购","legalName":"Abu Dhabi Investment Authority","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=291"},"offering:02475:2026-06-30:cornerstone:9":{"entity":"adia","label":"Abu Dhabi Investment Authority","shares":5572100,"amount":"352602488.00","bucket":"直接认购","detail":"阿布扎比投资局直接签约认购","legalName":"Abu Dhabi Investment Authority","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=267"},"offering:00100:2025-12-31:cornerstone:1":{"entity":"adia","label":"Abu Dhabi Investment Authority","shares":3065040,"amount":"505731600.00","bucket":"直接认购","detail":"阿布扎比投资局直接签约认购","legalName":"Abu Dhabi Investment Authority","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100025.pdf#page=395"},"offering:02675:2025-12-30:cornerstone:1":{"entity":"adia","label":"Abu Dhabi Investment Authority","shares":2699000,"amount":"116704760.00","bucket":"直接认购","detail":"阿布扎比投资局直接签约认购","legalName":"Abu Dhabi Investment Authority","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000029.pdf#page=501"},"offering:09980:2026-01-26:cornerstone:1":{"entity":"qia-rayyan","label":"Al-Rayyan Holding LLC","shares":4715900,"amount":"1169543200.00","bucket":"全资投资载体","detail":"Al-Rayyan Holding LLC 签约认购；卡塔尔投资局间接全资持有","legalName":"Al-Rayyan Holding LLC","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf#page=329"},"offering:03308:2026-07-22:cornerstone:24":{"entity":"janchor","label":"Janchor Funds","shares":789850,"amount":"774053000.00","bucket":"合计披露","detail":"Janchor Partners Limited 管理；两只基金合计获配","legalNames":["Janchor Partners Pan-Asian Master Fund","Janchor Industrialist Investing Master Fund"],"accounts":["Janchor Partners Pan-Asian Master Fund","Janchor Industrialist Investing Master Fund"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=296"},"offering:02476:2026-04-13:cornerstone:2":{"entity":"janchor","label":"Janchor Partners Pan-Asian Master Fund","shares":2800700,"amount":"587810916.00","bucket":"管理基金","detail":"Janchor Partners Limited 管理；Janchor Partners Pan-Asian Master Fund 认购","legalNames":["Janchor Partners Pan-Asian Master Fund"],"accounts":[],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=188"},"offering:06809:2026-01-30:cornerstone:7":{"entity":"janchor","label":"Janchor Partners Pan-Asian Master Fund","shares":3064000,"amount":"327510960.00","bucket":"管理基金","detail":"Janchor Partners Limited 管理；Janchor Partners Pan-Asian Master Fund 认购","legalNames":["Janchor Partners Pan-Asian Master Fund"],"accounts":[],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/2026013000007.pdf#page=265"},"offering:00100:2025-12-31:cornerstone:9":{"entity":"janchor","label":"Janchor Partners Pan-Asian Master Fund and Janchor Partners Opportunities Master Fund III","shares":1650400,"amount":"272316000.00","bucket":"合计披露","detail":"Janchor Partners Limited 管理；两只基金合计获配","legalNames":["Janchor Partners Pan-Asian Master Fund","Janchor Partners Opportunities Master Fund III"],"accounts":["Janchor Partners Pan-Asian Master Fund","Janchor Partners Opportunities Master Fund III"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100025.pdf#page=397"},"offering:01256:2026-09-28:cornerstone:5":{"entity":"gba-homeland","label":"GBAHIL — Mega Prime","shares":37962000,"amount":"58841100.00","bucket":"管理基金","detail":"大湾区共同家园投资经全资链持有 Mega Prime；由大湾区发展基金管理酌情管理","legalNames":["Mega Prime Development Limited"],"accounts":[],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092800035.pdf#page=246"},"offering:01256:2026-09-28:cornerstone:6":{"entity":"gba-homeland","label":"GBAHIL — Poly Platinum","shares":37962000,"amount":"58841100.00","bucket":"管理基金","detail":"Poly Platinum 由大湾区共同家园发展基金控制；大湾区发展基金管理酌情管理","legalNames":["Poly Platinum Enterprises Limited"],"accounts":[],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092800035.pdf#page=246"},"offering:09856:2026-09-14:cornerstone:2":{"entity":"gba-homeland","label":"Mega Prime","shares":3568100,"amount":"117604576.00","bucket":"管理基金","detail":"大湾区共同家园投资经全资链持有 Mega Prime；由大湾区发展基金管理酌情管理","legalNames":["Mega Prime Development Limited"],"accounts":[],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=284"},"offering:09856:2026-09-14:cornerstone:3":{"entity":"gba-homeland","label":"Poly Platinum","shares":3568100,"amount":"117604576.00","bucket":"管理基金","detail":"Poly Platinum 由大湾区共同家园发展基金控制；由大湾区发展基金管理管理","legalNames":["Poly Platinum Enterprises Limited"],"accounts":[],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=284"},"offering:03388:2026-05-20:cornerstone:6":{"entity":"gba-homeland","label":"Greater Bay Area Homeland Investments Limited","shares":2081700,"amount":"39135960.00","bucket":"合计披露","detail":"Mega Prime 与 GIGA 由 GBA Homeland Limited 全资持有；Poly Platinum 由大湾区共同家园发展基金控制","legalNames":["Mega Prime Development Limited","Poly Platinum Enterprises Limited","GIGA Industries Limited"],"accounts":["Mega Prime Development Limited","Poly Platinum Enterprises Limited","GIGA Industries Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0520/2026052000023.pdf#page=274"},"offering:01879:2026-04-20:cornerstone:13":{"entity":"cpe-gof2","label":"CPE Fir","shares":213780,"amount":"39164496.00","bucket":"集团控制载体","detail":"CPE Investment Holdings Limited 控制；其唯一股东为 CPE Management International Limited","legalName":"CPE Fir Investment Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042000021.pdf#page=237"},"offering:03388:2026-05-20:cornerstone:3":{"entity":"cpe-gof2","label":"CPE Greater China Enterprises Growth Fund","shares":4163550,"amount":"78274740.00","bucket":"大中华成长基金","detail":"源峰基金管理有限公司（China Pinnacle Equity Management Limited）管理并控制基金表决权","legalName":"CPE Greater China Enterprises Growth Fund","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0520/2026052000023.pdf#page=273"},"offering:02384:2026-10-20:cornerstone:9":{"entity":"dongfanghong","label":"Orient Asset Management","shares":1808200,"amount":"156951760.00","bucket":"独立专户","detail":"东方资产管理（香港）代表酌情管理客户账户认购；招股书列名 Ancient Leaves Limited、Quwan (HK) Limited。","strictLegalNames":["Orient Asset Management (Hong Kong) Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000017.pdf#page=292","accounts":["Ancient Leaves Limited","Quwan (HK) Limited"]},"offering:09856:2026-09-14:cornerstone:6":{"entity":"dongfanghong","label":"Orient Asset Management","shares":3568100,"amount":"117604576.00","bucket":"合计披露","detail":"东方资产管理（香港）代表基金和酌情管理客户账户认购；配发结果按管理人合计。","strictLegalNames":["Orient Asset Management (Hong Kong) Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=285","accounts":["ORIENT DONGSHENG NO.1 FUND SP（ORIENT SUN RISE FUND SERIES SPC）","Robinia Global Limited","Renzhu Asset Management Pte. Ltd.","Andon Hong Kong Co., Limited（九安医疗全资境外子公司）","Win Growth (Hong Kong) Limited","Apex Mix Limited","王艳"]},"offering:06872:2026-05-14:cornerstone:4":{"entity":"dongfanghong","label":"Orient Asset Management (Hong Kong) Limited","shares":310500,"amount":"23504850.00","bucket":"独立专户","detail":"东方资产管理（香港）代表 Panda Capital Management Limited 的酌情管理账户认购。","strictLegalNames":["Orient Asset Management (Hong Kong) Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0514/2026051400013.pdf#page=290","accounts":["Panda Capital Management Limited"]},"offering:01956:2026-06-17:cornerstone:1":{"entity":"china-orient-amc","label":"China Orient Enhanced Income Fund","shares":774400,"amount":"47006080.00","bucket":"管理基金","detail":"开曼全权委托基金，由中国东方国际资产管理有限公司管理；唯一管理股东与管理人同为中国东方资产管理（国际）控股全资附属。","strictLegalNames":["China Orient Enhanced Income Fund"],"source":"https://ir.wenge.com/media/pomj1vcc/global-offering-cn.pdf#page=263"},"offering:06810:2026-04-21:cornerstone:1":{"entity":"china-orient-amc","label":"China Orient Enhanced Income Fund","shares":1575100,"amount":"39156986.00","bucket":"管理基金","detail":"China Orient Enhanced Income Fund；管理人为中国东方国际资产管理有限公司。","strictLegalNames":["China Orient Enhanced Income Fund"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0421/2026042100017.pdf#page=202"},"offering:03277:2026-04-09:cornerstone:29":{"entity":"china-orient-amc","label":"China Orient International Asset Management Limited — China Orient Multi-Strategy Master Fund","shares":340000,"amount":"13559200.00","bucket":"管理基金","detail":"China Orient Multi-Strategy Master Fund；管理人为中国东方国际资产管理有限公司。","strictLegalNames":["China Orient Multi-Strategy Master Fund"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900047.pdf#page=233"},"offering:09903:2025-12-30:cornerstone:15":{"entity":"china-orient-amc","label":"China Orient International Asset Management Limited — China Orient Enhanced Income Fund","shares":376600,"amount":"54456360.00","bucket":"管理基金","detail":"China Orient Enhanced Income Fund；配发结果单独列示。","strictLegalNames":["China Orient International Asset Management Limited (for China Orient Enhanced Income Fund)"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000019.pdf#page=357"},"offering:09903:2025-12-30:cornerstone:16":{"entity":"china-orient-amc","label":"China Orient International Asset Management Limited — China Orient Multi-Strategy Master Fund","shares":161400,"amount":"23338440.00","bucket":"管理基金","detail":"China Orient Multi-Strategy Master Fund；配发结果单独列示。","strictLegalNames":["China Orient International Asset Management Limited (for China Orient Multi-Strategy Master Fund)"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000019.pdf#page=357"},"offering:02701:2026-03-13:cornerstone:2":{"entity":"hgci","label":"Harvest Oriental II SP","shares":3703600,"amount":"39998880.00","bucket":"管理基金","detail":"Harvest International Capital (Secondary Market) Fund SPC 代表 Harvest Oriental II SP；酌情管理人为 HGCI。","strictLegalNames":["Harvest International Capital (Secondary Market) Fund SPC"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0313/2026031300049.pdf#page=271"},"offering:03268:2026-02-27:cornerstone:4":{"entity":"hgci","label":"Harvest International Premium Value (Secondary Market) Fund SPC on behalf of Harvest Oriental SP","shares":1732500,"amount":"49999950.00","bucket":"管理基金","detail":"Harvest International Premium Value (Secondary Market) Fund SPC 代表 Harvest Oriental SP；酌情管理人为 HGCI。","strictLegalNames":["Harvest International Premium Value (Secondary Market) Fund SPC"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0227/2026022700019.pdf#page=386"},"offering:02715:2026-02-27:cornerstone:1":{"entity":"hgci","label":"Harvest International Premium Value (Secondary Market) Fund SPC acting on behalf of and for the account of Harvest Oriental SP","shares":10177200,"amount":"156321792.00","bucket":"管理基金","detail":"认购方代表Harvest Oriental SP。基金管理股份由嘉实国际资产管理（91%）和嘉实国际投资（9%）持有；组合的酌情投资管理人为后者。","strictLegalNames":["Harvest International Premium Value (Secondary Market) Fund SPC"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0227/2026022700017.pdf#page=396"},"offering:06067:2026-06-12:cornerstone:4":{"entity":"hgci","label":"Harvest International Premium Value (Secondary Market) Fund SPC — Harvest Synergy SP","shares":4922500,"amount":"44204050.00","bucket":"管理基金","detail":"Harvest International Premium Value (Secondary Market) Fund SPC 代表 Harvest Synergy SP；酌情管理人为 HGCI。","strictLegalNames":["Harvest International Premium Value (Secondary Market) Fund SPC"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0612/2026061200031.pdf#page=226"},"offering:01256:2026-09-28:cornerstone:9":{"entity":"orix-asia-am","label":"Orix","shares":21258000,"amount":"32949900.00","bucket":"管理基金","detail":"Eurus Holdings SPC 代表 OAAM Diversified Opportunities VI S.P.；酌情管理人为 ORIX Asia AM。","strictLegalNames":["Eurus Holdings SPC, for and on behalf of OAAM Diversified Opportunities VI S.P."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092800035.pdf#page=247"},"offering:06228:2026-06-17:cornerstone:9":{"entity":"orix-asia-am","label":"ORIX","shares":1473000,"amount":"39181800.00","bucket":"管理基金","detail":"Eurus Holdings SPC 代表 OAAM Diversified Opportunities III S.P.；本宗以香港预托证券（HDR）配发。","strictLegalNames":["Eurus Holdings SPC"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700075.pdf#page=295"},"offering:09856:2026-09-14:cornerstone:14":{"entity":"orix-asia-am","label":"Turquoise Hime (ORIX)","shares":2378700,"amount":"78401952.00","bucket":"管理基金","detail":"Turquoise Hime, L.P.；普通合伙人为 Hime Investment Limited；酌情管理人为 ORIX Asia AM。","strictLegalNames":["TURQUOISE HIME, L.P."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=288"},"offering:07666:2026-05-05:cornerstone:18":{"entity":"orix-asia-am","label":"ORIX Asia AM","shares":1492000,"amount":"15666000.00","bucket":"管理基金","detail":"Lazurite Hime L.P.；普通合伙人为 Akoya Hime Investment Limited；酌情管理人为 ORIX Asia AM。","strictLegalNames":["Lazurite Hime L.P."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0505/2026050500019.pdf#page=248"},"offering:06656:2026-04-08:cornerstone:9":{"entity":"orix-asia-am","label":"Lazurite Hime L.P.","shares":362300,"amount":"117457660.00","bucket":"管理基金","detail":"Lazurite Hime L.P.；普通合伙人为 Akoya Hime Investment Limited；酌情管理人为 ORIX Asia AM。","strictLegalNames":["Lazurite Hime L.P."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0408/2026040800017.pdf#page=219"},"offering:02475:2026-06-30:cornerstone:21":{"entity":"value-partners-group","label":"Value Partners Hong Kong Limited","shares":3231800,"amount":"204508304.00","bucket":"管理基金","detail":"惠理基金管理香港有限公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Hong Kong Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=271"},"offering:02475:2026-06-30:cornerstone:22":{"entity":"value-partners-group","label":"Value Partners Limited","shares":482900,"amount":"30557912.00","bucket":"管理基金","detail":"惠理基金管理公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000097.pdf#page=271"},"offering:00668:2026-06-23:cornerstone:12":{"entity":"value-partners-group","label":"Value Partners","shares":788800,"amount":"78343616.00","bucket":"合计披露","detail":"惠理基金管理香港有限公司与惠理基金管理公司代表基金认购；配发结果合计列示。","strictLegalNames":["Value Partners Hong Kong Limited","Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0623/2026062300037.pdf#page=214"},"offering:03661:2026-06-17:cornerstone:25":{"entity":"value-partners-group","label":"Value Partners Hong Kong Limited","shares":928700,"amount":"79125240.00","bucket":"管理基金","detail":"惠理基金管理香港有限公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Hong Kong Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700041.pdf#page=257"},"offering:03661:2026-06-17:cornerstone:26":{"entity":"value-partners-group","label":"Value Partners Limited","shares":174700,"amount":"14884440.00","bucket":"管理基金","detail":"惠理基金管理公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700041.pdf#page=257"},"offering:01688:2026-06-17:cornerstone:6":{"entity":"value-partners-group","label":"Value Partners Hong Kong Limited","shares":18860820,"amount":"192003147.60","bucket":"管理基金","detail":"惠理基金管理香港有限公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Hong Kong Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700029.pdf#page=228"},"offering:01688:2026-06-17:cornerstone:7":{"entity":"value-partners-group","label":"Value Partners Limited","shares":4233900,"amount":"43101102.00","bucket":"管理基金","detail":"惠理基金管理公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700029.pdf#page=228"},"offering:01779:2026-05-28:cornerstone:13":{"entity":"value-partners-group","label":"Value Partners Hong Kong Limited","shares":570400,"amount":"54792624.00","bucket":"管理基金","detail":"惠理基金管理香港有限公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Hong Kong Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800023.pdf#page=265"},"offering:01779:2026-05-28:cornerstone:14":{"entity":"value-partners-group","label":"Value Partners Limited","shares":81500,"amount":"7828890.00","bucket":"管理基金","detail":"惠理基金管理公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800023.pdf#page=265"},"offering:03277:2026-04-09:cornerstone:27":{"entity":"value-partners-group","label":"Value Partners Hong Kong Limited","shares":343600,"amount":"13702768.00","bucket":"管理基金","detail":"惠理基金管理香港有限公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Hong Kong Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900047.pdf#page=233"},"offering:03277:2026-04-09:cornerstone:28":{"entity":"value-partners-group","label":"Value Partners Limited","shares":49000,"amount":"1954120.00","bucket":"管理基金","detail":"惠理基金管理公司代表所管理或提供投资顾问服务的基金；配发结果单独列示。","strictLegalNames":["Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040900047.pdf#page=233"},"offering:01989:2026-03-12:cornerstone:6":{"entity":"value-partners-group","label":"Value Partners Hong Kong Limited and Value Partners Limited","shares":3264500,"amount":"234652260.00","bucket":"合计披露","detail":"惠理基金管理香港有限公司与惠理基金管理公司代表基金认购；配发结果合计列示。","strictLegalNames":["Value Partners Hong Kong Limited","Value Partners Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0312/2026031200003.pdf#page=265"},"offering:03752:2026-06-30:cornerstone:1":{"entity":"gf-fund","label":"GF combined","shares":1031000,"amount":"39178000.00","bucket":"合计披露","detail":"广发基金管理有限公司与广发国际资产管理有限公司代表所管理基金认购；配发结果合计列示。","strictLegalNames":["GF Management Co., Ltd.","GF International Investment Management Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000033.pdf#page=272"},"offering:01021:2026-03-20:cornerstone:2":{"entity":"gf-fund","label":"GF Fund","shares":13802200,"amount":"234637400.00","bucket":"合计披露","detail":"广发基金管理有限公司与广发国际资产管理有限公司代表所管理基金认购；配发结果合计列示。","strictLegalNames":["GF Management Co., Ltd.","GF International Investment Management Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0320/2026032000035.pdf#page=238"},"offering:02513:2025-12-30:cornerstone:7":{"entity":"gf-fund","label":"GF Fund","shares":2812300,"amount":"326789260.00","bucket":"合计披露","detail":"广发基金管理有限公司与广发国际资产管理有限公司代表所管理基金认购；配发结果合计列示。","strictLegalNames":["GF Management Co., Ltd.","GF International Investment Management Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000017.pdf#page=305"},"offering:09621:2026-10-30:cornerstone:1":{"entity":"cdh-global","label":"CDH Global","shares":3209500,"amount":"31388910.00","bucket":"管理基金","detail":"认购载体为 CDH Global Frontier Ventures Limited；CDH Vision Holdings 持有管理股份，Nexus Management 担任投资管理人。","strictLegalNames":["CDH Global Frontier Ventures Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000021.pdf#page=278"},"offering:03952:2026-06-22:cornerstone:4":{"entity":"cdh-global","label":"CDH Global Frontier Ventures Limited","shares":641400,"amount":"54839700.00","bucket":"管理基金","detail":"认购载体为 CDH Global Frontier Ventures Limited；CDH Vision Holdings 持有其管理股份，招股书披露由鼎晖管理。","strictLegalNames":["CDH Global Frontier Ventures Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062200047.pdf#page=214"},"offering:07688:2026-05-12:cornerstone:6":{"entity":"cdh-global","label":"CDH Global Frontier Ventures Limited","shares":2969200,"amount":"78357188.00","bucket":"管理基金","detail":"认购载体为 CDH Global Frontier Ventures Limited；招股书披露由鼎晖旗下 Nexus Management 管理。","strictLegalNames":["CDH Global Frontier Ventures Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0512/2026051200017.pdf#page=227"},"offering:06951:2026-06-30:cornerstone:10":{"entity":"china-universal","label":"China Universal Investors","shares":1562600,"amount":"156728780.00","bucket":"合计披露","detail":"汇添富基金与其全资香港资管分别签约，代表所管理基金及客户账户；配发合计列示。","strictLegalNames":["China Universal Asset Management Company Limited","China Universal Asset Management (Hong Kong) Company Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000323.pdf#page=270"},"offering:01609:2026-04-24:cornerstone:3":{"entity":"gba-homeland","label":"Greater Bay Area Development Fund Management Limited on behalf of the managed account of Mega Prime Development Limited","shares":318100,"amount":"31332850.00","bucket":"全资投资载体","detail":"大湾区发展基金管理代表 Mega Prime 管理账户。Mega Prime Development Limited 是大湾区共同家园投资的间接全资子公司。","strictLegalNames":["Mega Prime Development Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400053.pdf#page=229"},"offering:01609:2026-04-24:cornerstone:4":{"entity":"gba-homeland","label":"Greater Bay Area Development Fund Management Limited on behalf of the managed account of Poly Platinum Enterprises Limited","shares":238600,"amount":"23502100.00","bucket":"基金控制载体","detail":"大湾区发展基金管理代表 Poly Platinum 管理账户。Poly Platinum Enterprises Limited 由大湾区共同家园发展基金控制；集团控制该基金的普通合伙人。","strictLegalNames":["Poly Platinum Enterprises Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400053.pdf#page=229"},"offering:02476:2026-04-13:cornerstone:20":{"entity":"gba-homeland","label":"Mega Prime Development Limited","shares":466700,"amount":"97950996.00","bucket":"全资投资载体","detail":"通过 Mega Prime 的酌情管理账户认购。Mega Prime Development Limited 是大湾区共同家园投资的间接全资子公司。","strictLegalNames":["Mega Prime Development Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=193"},"offering:02476:2026-04-13:cornerstone:21":{"entity":"gba-homeland","label":"Poly Platinum Enterprises Limited","shares":280000,"amount":"58766400.00","bucket":"基金控制载体","detail":"Poly Platinum Enterprises Limited 由大湾区共同家园发展基金控制；集团控制该基金的普通合伙人。","strictLegalNames":["Poly Platinum Enterprises Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0413/2026041300005.pdf#page=193"},"offering:02706:2026-02-05:cornerstone:4":{"entity":"gba-homeland","label":"Mega Prime Development Limited","shares":864400,"amount":"23390664.00","bucket":"全资投资载体","detail":"Mega Prime Development Limited 是大湾区共同家园投资的间接全资子公司。","strictLegalNames":["Mega Prime Development Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0205/2026020500037.pdf#page=424"},"offering:03986:2025-12-31:cornerstone:17":{"entity":"gba-homeland","label":"Greater Bay Area Development Fund Management Limited","shares":480300,"amount":"77808600.00","bucket":"全资投资载体","detail":"大湾区发展基金管理代表 Mega Prime 管理账户。Mega Prime Development Limited 是大湾区共同家园投资的间接全资子公司。","strictLegalNames":["Greater Bay Area Development Fund Management Limited (for and on behalf of the managed account of Mega Prime Development Limited)"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100035.pdf#page=341"},"offering:02675:2025-12-30:cornerstone:6":{"entity":"gba-homeland","label":"Poly Platinum Enterprises Limited","shares":539800,"amount":"23340952.00","bucket":"基金控制载体","detail":"Poly Platinum Enterprises Limited 由大湾区共同家园发展基金控制；集团控制该基金的普通合伙人。","strictLegalNames":["Poly Platinum Enterprises Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000029.pdf#page=503"},"offering:02675:2025-12-30:cornerstone:7":{"entity":"gba-homeland","label":"Mega Prime Development Limited","shares":359800,"amount":"15557752.00","bucket":"全资投资载体","detail":"大湾区发展基金管理代表 Mega Prime 管理账户。Mega Prime Development Limited 是大湾区共同家园投资的间接全资子公司。","strictLegalNames":["Mega Prime Development Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000029.pdf#page=503"},"offering:03952:2026-06-22:cornerstone:6":{"entity":"orix-asia-am","label":"Eurus Holdings SPC — OAAM Diversified Opportunities IV S.P.","shares":274900,"amount":"23503950.00","bucket":"管理基金","detail":"Eurus Holdings SPC 代表 OAAM Diversified Opportunities IV S.P.；酌情管理人为 ORIX Asia AM。","strictLegalNames":["Eurus Holdings SPC — OAAM Diversified Opportunities IV S.P."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062200047.pdf#page=215"},"offering:03757:2026-09-21:cornerstone:1":{"entity":"temasek","label":"Temasek","shares":809350,"amount":"352876600.00","bucket":"全资投资载体","detail":"Taibai Investments Pte. Ltd. 签约认购；淡马锡间接全资持有","legalName":"Taibai Investments Pte. Ltd.","strictLegalNames":["Taibai Investments Pte. Ltd."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0921/2026092100017.pdf#page=259"},"offering:02249:2026-06-30:cornerstone:2":{"entity":"jadestone-vc","label":"Puxin Technology Limited","shares":12213000,"amount":"394479900.00","bucket":"合肥璞新专项基金","detail":"兰璞创投管理；广钢气体为持有逾 30% 合伙权益的有限合伙人。","legalName":"Puxin Technology Limited","strictLegalNames":["Puxin Technology Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=230"},"offering:02249:2026-06-30:cornerstone:1":{"entity":"beijing-chipone","label":"Chipone","shares":12460800,"amount":"402483840.00","bucket":"产业投资","detail":"合肥集创（香港）1,060.45 万股／HK$3.43 亿；集创北方（香港）185.63 万股／HK$5,996 万。分项按签约金额与最终发行价倒算，合计与配发公告一致。","legalName":"合肥集创（香港）及集创北方（香港）","strictLegalNames":["Hefei Chipone (Hong Kong) Co., Limited","Chipone (Hong Kong) Co., Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=446"},"offering:02249:2026-06-30:cornerstone:3":{"entity":"smartsens-cn","label":"Smartsens Technology (HK) Co., Limited","shares":12010400,"amount":"387935920.00","bucket":"产业投资","strictLegalNames":["Smartsens Technology (HK) Co., Limited"],"legalName":"Smartsens Technology (HK) Co., Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=230","detail":"CMOS 图像传感器设计企业；签约载体为其全资香港子公司。另获 1,179,900 股国际配售的是思特威最终实益拥有人个人；该配售与公司认购分列。"},"offering:02249:2026-06-30:cornerstone:4":{"entity":"chery-auto","label":"Chery Automobile HongKong Trade Co., Limited","shares":10569100,"amount":"341381930.00","bucket":"产业投资","strictLegalNames":["Chery Automobile HongKong Trade Co., Limited"],"legalName":"Chery Automobile HongKong Trade Co., Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=231","detail":"港股上市乘用车制造商；签约载体为其全资香港子公司。同一签约主体另获国际配售 3,238,400 股，与中报披露直接持股 13,807,500 股对平。"},"offering:02249:2026-06-30:cornerstone:5":{"entity":"goertek-inc","label":"Goertek (HongKong) Co., Limited","shares":7278900,"amount":"235108470.00","bucket":"产业投资","strictLegalNames":["Goertek (HongKong) Co., Limited"],"legalName":"Goertek (HongKong) Co., Limited","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=231","detail":"精密零组件、智能声学整机及智能硬件厂商；经潍坊歌尔贸易全资持有香港签约实体。"},"offering:02249:2026-06-30:cornerstone:6":{"entity":"taikang-life","label":"Taikang Life Insurance Co., Ltd","shares":8734700,"amount":"282130810.00","bucket":"寿险公司","detail":"另获 2,038,000 股国际配售，单独列示。","legalName":"Taikang Life Insurance Co., Ltd","strictLegalNames":["Taikang Life Insurance Co., Ltd"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=231"},"offering:02249:2026-06-30:cornerstone:8":{"entity":"gaoyi-am","label":"Shanghai Gaoyi and CICC FT equity swaps","shares":2668900,"amount":"86205470.00","bucket":"场外股权掉期","detail":"中金金融交易有限公司按非酌情方式持股对冲；中金公司为掉期中介。","legalName":"CICC Financial Trading Limited","strictLegalNames":["CICC Financial Trading Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=233"},"offering:02249:2026-06-30:cornerstone:11":{"entity":"ngs-super","label":"NGS Super Pty Limited","shares":3639400,"amount":"117552620.00","bucket":"澳大利亚退休金基金","detail":"另获 1,091,000 股国际配售，单独列示。","legalName":"NGS Super Pty Limited","strictLegalNames":["NGS Super Pty Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=234"},"offering:00600:2026-01-30:cornerstone:4":{"entity":"ngs-super","label":"NGS Super Pty Limited","shares":5530400,"amount":"155957280.00","bucket":"退休金基金","detail":"NGS Super Pty Limited 仅以 NGS Super 受托人身份签约。","legalName":"NGS Super Pty Limited (as the trustee for NGS Super)","strictLegalNames":["NGS Super Pty Limited (as the trustee for NGS Super)"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0130/2026013000009.pdf#page=507"},"offering:09615:2026-08-24:cornerstone:7":{"entity":"ngs-super","label":"NGS Super Fund","shares":771570,"amount":"78468669.00","bucket":"退休金基金","detail":"NGS Super Pty Limited 仅以 NGS Super 受托人身份签约。","legalName":"NGS Super Pty Limited acting as trustee of NGS Super","strictLegalNames":["NGS Super Pty Limited acting as trustee of NGS Super"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082400018_c.pdf#page=409"},"offering:03296:2026-04-15:cornerstone:3":{"entity":"gaoyi-am","label":"Shanghai Gaoyi and CICC FT (Gaoyi OTC Swaps)","shares":1230500,"amount":"95609850.00","bucket":"场外股权掉期","detail":"另获 286,600 股国际配售，单独列示；基石为 1,230,500 股。","legalName":"CICC Financial Trading Limited","strictLegalNames":["CICC Financial Trading Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041500011.pdf#page=272"},"offering:02513:2025-12-30:cornerstone:4":{"entity":"gaoyi-am","label":"Shanghai Gaoyi and CICC Financial Trading Limited (Gaoyi OTC Swaps)","shares":602600,"amount":"70022120.00","bucket":"场外股权掉期","detail":"同一持股中介另有其他客户获配 92,300 股，为另一笔国际配售。","legalName":"CICC Financial Trading Limited","strictLegalNames":["CICC Financial Trading Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000018_c.pdf#page=304"},"offering:01779:2026-05-28:cornerstone:5":{"entity":"gaoyi-am","label":"Shanghai Gaoyi and HTCI (Huatai Back-to-back TRS and Client TRS)","shares":978050,"amount":"93951483.00","bucket":"场外股权掉期","detail":"高毅管理基金 978,050 股；同一华泰持股对手方另有睿郡管理基金 652,000 股，按公告分列。","legalName":"Huatai Capital Investment Limited","strictLegalNames":["Huatai Capital Investment Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052800024_c.pdf#page=264"},"offering:02714:2026-01-29:cornerstone:9":{"entity":"gaoyi-am","label":"Shanghai Gaoyi and HTCI (Gaoyi OTC Swaps)","shares":5478900,"amount":"213677100.00","bucket":"场外股权掉期","detail":"高毅管理基金通过华泰掉期获配 5,478,900 股基石，另获 190,300 股国际配售；与新加坡 Perseverance 分项保留。","legalName":"Huatai Capital Investment Limited","strictLegalNames":["Huatai Capital Investment Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0129/2026012900024_c.pdf#page=344"},"offering:03223:2026-08-17:cornerstone:4":{"entity":"gaoyi-am","label":"Shanghai Gaoyi and HTCI","shares":784400,"amount":"78440000.00","bucket":"场外股权掉期","detail":"高毅管理的基金承担经济收益及风险，华泰资本投资持股对冲；公告中的 Perseverance 另列。","legalName":"Huatai Capital Investment Limited","strictLegalNames":["Huatai Capital Investment Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0817/2026081700003.pdf#page=265"},"offering:06880:2026-06-29:cornerstone:9":{"entity":"gaoyi-am","label":"Gaoyi Entities","shares":265060,"amount":"78351736.00","bucket":"发行人合并披露","detail":"掉期分项 143,140 股／HK$4,231 万（公告单列）；Perseverance 121,920 股／HK$3,604 万（按公告合计扣除掉期分项）。","legalName":"Perseverance Asset Management International (Singapore) Pte. Ltd.；CICC Financial Trading Limited","strictLegalNames":["Perseverance Asset Management International (Singapore) Pte. Ltd.","CICC Financial Trading Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0707/2026070701963.pdf#page=14"},"offering:02768:2026-01-27:cornerstone:5":{"entity":"first-seafront-am","label":"First Seafront Fund Series SPC","shares":3055400,"amount":"109994400.00","bucket":"基金认购","detail":"First Seafront Fund Series SPC 代表 Capital Ascent Fund SP 签约，由前海国际酌情管理。","legalName":"First Seafront Fund Series SPC (acting for First Seafront Capital Ascent Fund SP)","strictLegalNames":["First Seafront Fund Series SPC (acting for First Seafront Capital Ascent Fund SP)"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0127/12001750/2026012700102_c.pdf#page=1"},"offering:09856:2026-09-14:cornerstone:20":{"entity":"first-seafront-am","label":"First Seafront Asset Management Limited","shares":2378700,"amount":"78401952.00","bucket":"两项基金组合","detail":"First Seafront Fund Series SPC 代表 Capital Ascent 与 Capital Ascent II 组合认购；配发结果按前海国际合计。","legalName":"First Seafront Asset Management Limited","strictLegalNames":["First Seafront Asset Management Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=291","accounts":["First Seafront Capital Ascent Fund SP","First Seafront Capital Ascent II Fund SP"]},"offering:01956:2026-06-17:cornerstone:3":{"entity":"first-seafront-am","label":"First Seafront Asset Management Limited","shares":645200,"amount":"39163640.00","bucket":"两项基金组合","detail":"前海国际基金管理签约，以酌情管理的First Seafront Fund Series SPC及两个投资组合参与；配发公告列合计。","legalName":"First Seafront Asset Management Limited","strictLegalNames":["First Seafront Asset Management Limited"],"source":"https://ir.wenge.com/media/pomj1vcc/global-offering-cn.pdf#page=264","accounts":["First Seafront Capital Ascent Fund SP","First Seafront Capital Ascent II Fund SP"]},"offering:01956:2026-06-17:cornerstone:2":{"entity":"harvest","label":"Harvest Global Investments Limited","shares":774400,"amount":"47006080.00","bucket":"受托基金及专户","detail":"嘉实国际资产管理代表独立基金和全权委托账户认购；嘉实基金通过Harvest Financial Group全资持有该管理人。","legalName":"Harvest Global Investments Limited","strictLegalNames":["Harvest Global Investments Limited"],"source":"https://ir.wenge.com/media/pomj1vcc/global-offering-cn.pdf#page=264"},"offering:00501:2025-12-31:cornerstone:3":{"entity":"formosa-opportunity","label":"Formosa Opportunity Limited","shares":2500000,"amount":"262000000.00","bucket":"基金认购","detail":"Formosa Opportunity Limited 以基金名义认购；UG Investment Advisers Ltd. 提供非全权委托投资顾问服务。","legalName":"Formosa Opportunity Limited","strictLegalNames":["Formosa Opportunity Limited"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/2026010901581.pdf#page=6"},"offering:00501:2025-12-31:cornerstone:6":{"entity":"pudong-cayman-pst","label":"Pudong Science and Technology (Cayman) Co., Ltd.","shares":1855900,"amount":"194498320.00","bucket":"投资载体认购","detail":"Pudong Science and Technology (Cayman) Co., Ltd. 为海外投资载体，招股书披露主要由浦东新区国资委持有。","legalName":"Pudong Science and Technology (Cayman) Co., Ltd.","strictLegalNames":["Pudong Science and Technology (Cayman) Co., Ltd."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/2026010901581.pdf#page=6"},"offering:00501:2025-12-31:cornerstone:7":{"entity":"jsc-yongxin-i","label":"JSC International Investment Fund SPC (acting for and on behalf of Yongxin I SP)","shares":1484700,"amount":"155596560.00","bucket":"专项基金认购","detail":"JSC International Investment Fund SPC 代表 Yongxin I SP 签约；招股书分别列明境内基金两名有限合伙人及普通合伙人。","legalName":"JSC International Investment Fund SPC (acting for and on behalf of Yongxin I SP)","strictLegalNames":["JSC International Investment Fund SPC (acting for and on behalf of Yongxin I SP)"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/2026010901581.pdf#page=6"},"offering:00501:2025-12-31:cornerstone:8":{"entity":"ghisallo-master-00501","label":"Ghisallo Fund Master Ltd","shares":1113500,"amount":"116694800.00","bucket":"基金认购","detail":"Ghisallo Fund Master Ltd 为母基金全资认购载体，由香港与美国两家关联管理机构全权管理。","legalName":"Ghisallo Fund Master Ltd","strictLegalNames":["Ghisallo Fund Master Ltd"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/2026010901581.pdf#page=6"},"offering:00501:2025-12-31:cornerstone:9":{"entity":"dajia-life","label":"Dajia Life Insurance Co., Ltd.","shares":742300,"amount":"77793040.00","bucket":"保险机构认购","detail":"大家保险集团旗下寿险公司。招股书披露集团最终由中国保险保障基金有限责任公司控制。","legalName":"Dajia Life Insurance Co., Ltd.","strictLegalNames":["Dajia Life Insurance Co., Ltd."],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/2026010901581.pdf#page=6"}};
const verifiedCornerstoneBrands = {
 "ghisallo-master-00501":{"id":"ghisallo-master-00501","name":"Ghisallo Master Fund","type":"fund_vehicle","label":"开曼集合投资基金","names":["Ghisallo Master Fund","Ghisallo Fund Master Ltd"],"description":"Ghisallo Fund Master Ltd 为母基金全资认购载体，由香港与美国两家关联管理机构全权管理。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100090_c.pdf#page=295"},
 "dajia-life":{"id":"dajia-life","name":"大家人寿","type":"insurance","label":"寿险公司","names":["大家人寿","Dajia Life Insurance Co., Ltd."],"description":"大家保险集团旗下寿险公司。招股书披露集团最终由中国保险保障基金有限责任公司控制。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100090_c.pdf#page=295"},
 "formosa-opportunity":{"id":"formosa-opportunity","name":"Formosa Opportunity","type":"fund_vehicle","label":"开曼互惠基金","names":["Formosa Opportunity","Formosa Opportunity Limited"],"description":"Formosa Opportunity Limited 以基金名义认购；UG Investment Advisers Ltd. 提供非全权委托投资顾问服务。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100090_c.pdf#page=293"},
 "pudong-cayman-pst":{"id":"pudong-cayman-pst","name":"浦东新区国资投资载体（PST）","type":"strategic","label":"地方国资投资载体","names":["浦东新区国资投资载体（PST）","Pudong Science and Technology (Cayman) Co., Ltd."],"description":"Pudong Science and Technology (Cayman) Co., Ltd. 为海外投资载体，招股书披露主要由浦东新区国资委持有。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100090_c.pdf#page=294"},
 "jsc-yongxin-i":{"id":"jsc-yongxin-i","name":"璟泉甬欣镇芯一期","type":"fund_vehicle","label":"半导体产业投资基金","names":["璟泉甬欣镇芯一期","JSC International Investment Fund SPC (acting for and on behalf of Yongxin I SP)"],"description":"JSC International Investment Fund SPC 代表 Yongxin I SP 签约；招股书分别列明境内基金两名有限合伙人及普通合伙人。","source":"https://www.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123100090_c.pdf#page=294"},
 harvest:publicCornerstoneRegistry.find(x=>x.id==="harvest"),
 "first-seafront-am":{"id":"first-seafront-am","name":"前海国际基金管理","type":"asset_mgmt","label":"香港资产管理","names":["前海国际基金管理","First Seafront Asset Management Limited","First Seafront Fund Series SPC"],"description":"香港资产管理机构，按已披露的受托基金归集；各认购组合在项目下列示。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=291"},
 "taikang-life":{"id":"taikang-life","name":"泰康人寿","type":"insurance","label":"寿险公司","names":["泰康人寿","Taikang Life Insurance Co., Ltd"],"description":"泰康保险集团全资寿险子公司，由泰康人寿签约。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=231"},
 "gaoyi-am":{"id":"gaoyi-am","name":"高毅资产","type":"asset_mgmt","label":"私募基金管理人","names":["高毅资产","Shanghai Gaoyi Asset Management"],"description":"按项目列出高毅管理基金的掉期认购。发行人合并披露高毅与关联机构认购时，另列两个分项。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=233"},
 "ngs-super":{"id":"ngs-super","name":"NGS Super","type":"pension","label":"澳大利亚退休金基金","names":["NGS Super","NGS Super Pty Limited"],"description":"面向教育及社区服务从业者的澳大利亚退休金基金。NGS Super Pty Limited 仅以受托人身份签约。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=234"},

 "smartsens-cn":{"id":"smartsens-cn","name":"思特威","type":"strategic","label":"产业投资","names":["思特威","思特威（上海）电子科技股份有限公司（688213.SH）","Smartsens Technology (HK) Co., Limited"],"description":"CMOS 图像传感器设计企业；签约载体为其全资香港子公司。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=230"},
 "chery-auto":{"id":"chery-auto","name":"奇瑞汽车","type":"strategic","label":"产业投资","names":["奇瑞汽车","奇瑞汽车股份有限公司（09973.HK）","Chery Automobile HongKong Trade Co., Limited"],"description":"港股上市乘用车制造商；签约载体为其全资香港子公司。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=231"},
 "goertek-inc":{"id":"goertek-inc","name":"歌尔股份","type":"strategic","label":"产业投资","names":["歌尔股份","歌尔股份有限公司（002241.SZ）","Goertek (HongKong) Co., Limited"],"description":"精密零组件、智能声学整机及智能硬件厂商；经潍坊歌尔贸易全资持有香港签约实体。","source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=231"},

 "beijing-chipone":{id:"beijing-chipone",name:"集创北方",type:"strategic",label:"产业投资",names:["北京集创北方科技股份有限公司","Chipone","集创北方"],description:"显示芯片设计企业。晶合集成基石认购由其直接及间接全资持有的两个香港载体签约。",source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=230"},
 "jadestone-vc":{id:"jadestone-vc",name:"兰璞创投",type:"asset_mgmt",label:"硬科技私募基金管理人",names:["兰璞创投","Jade Stone Venture Capital","合肥璞新","璞新科技","Puxin Technology Limited"],description:"专注于半导体等硬科技投资。晶合集成基石认购由其管理的合肥璞新专项基金通过全资载体完成。",source:"https://www.jadestonevc.cn/",contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000123.pdf#page=230"},
"cdh-global":{"id": "cdh-global", "name": "鼎晖投资", "type": "asset_mgmt", "label": "私募与另类投资管理", "names": ["鼎晖投资", "CDH Investments", "CDH Global Frontier Ventures Limited", "Nexus Management Company Limited", "CDH Vision Holdings Limited"], "description": "鼎晖投资的另类资产管理平台。以下按 CDH Global Frontier Ventures Limited 名下的实际获配列示。", "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000021.pdf#page=278", "contextSource": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062200047.pdf#page=214"},
 "china-universal":publicCornerstoneRegistry.find(e=>e.id==="china-universal"),

"value-partners-group":{"id": "value-partners-group", "name": "惠理集团", "type": "asset_mgmt", "label": "香港资产管理", "names": ["惠理集团", "Value Partners Group Limited", "Value Partners Hong Kong Limited", "Value Partners Limited", "惠理基金管理香港有限公司", "惠理基金管理公司"], "description": "香港上市资产管理集团（00806.HK）。惠理基金管理香港有限公司及惠理基金管理公司均为集团全资子公司。下列按最终配发保留单独与合计披露。", "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0623/2026062300037.pdf#page=214", "contextSource": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0312/2026031200003.pdf#page=265"},
 "gf-fund":publicCornerstoneRegistry.find(e=>e.id==="gf-fund"),


  "dongfanghong": {
    "name": "东方红资产管理",
    "label": "券商系资产管理",
    "names": [
      "东方红",
      "上海东方证券资产管理有限公司",
      "东方资产管理（香港）有限公司",
      "Orient Asset Management (Hong Kong) Limited",
      "Orient Securities Asset Management"
    ],
    "description": "东方证券的资产管理品牌，上海东证资管与东方资产管理（香港）分别为境内、境外平台。以下为香港平台代表基金或酌情管理账户的获配。",
    "source": "https://www.dfzq.com.hk/main/mainbusiness/assetmanagement/product-and-service/commission/index.shtml",
    "contextSource": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000017.pdf#page=292",
    "id": "dongfanghong",
    "type": "asset_mgmt"
  },
  "china-orient-amc": {
    "name": "中国东方资产管理（AMC）",
    "label": "国有金融资产管理集团",
    "names": [
      "中国东方资管",
      "中国东方国际资产管理有限公司",
      "China Orient Asset Management",
      "China Orient International Asset Management Limited",
      "China Orient Enhanced Income Fund",
      "China Orient Multi-Strategy Master Fund"
    ],
    "description": "由中国东方国际资产管理有限公司管理的基金参与认购，逐宗保留基金名称和配发数量。",
    "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0421/2026042100017.pdf#page=202",
    "contextSource": "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000019.pdf#page=357",
    "id": "china-orient-amc",
    "type": "asset_mgmt"
  },
  "hgci": {
    "name": "嘉实国际投资（HGCI）",
    "label": "香港资产管理",
    "names": [
      "嘉实国际投资有限公司",
      "Harvest Global Capital Investments Limited",
      "HGCI",
      "Harvest Oriental SP",
      "Harvest Oriental II SP",
      "Harvest Synergy SP"
    ],
    "description": "香港持牌资产管理机构。以下按其酌情管理的基金分列；招股书分别披露管理人及签约基金。",
    "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0313/2026031300049.pdf#page=271",
    "contextSource": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0612/2026061200031.pdf#page=226",
    "id": "hgci",
    "type": "asset_mgmt"
  },
  "orix-asia-am": {
    "name": "ORIX 亚洲资产管理",
    "label": "国际资产管理",
    "names": [
      "ORIX Asia Asset Management Limited",
      "ORIX",
      "Eurus Holdings SPC",
      "Lazurite Hime L.P.",
      "Turquoise Hime, L.P."
    ],
    "description": "欧力士（ORIX）在亚太的资产管理平台。以下按其酌情管理的基金和组合分列。",
    "source": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092800035.pdf#page=247",
    "contextSource": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0914/2026091400007.pdf#page=288",
    "id": "orix-asia-am",
    "type": "asset_mgmt"
  }
,

 "gba-homeland":{id:"gba-homeland",name:"大湾区共同家园投资",type:"asset_mgmt",label:"产业投资与基金管理",names:["Greater Bay Area Homeland Investments Limited","GBAHIL","Mega Prime Development Limited","Poly Platinum Enterprises Limited","GIGA Industries Limited"],
  description:"集团通过不同投资载体参与。Mega Prime 与 GIGA 经全资子公司持有；Poly Platinum 由大湾区共同家园发展基金控制。以下是逐宗已核实的获配。",
  source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0520/2026052000023.pdf#page=274",contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0520/2026052000023.pdf#page=508"},

 janchor:{id:"janchor",name:"Janchor Partners",type:"asset_mgmt",label:"香港私募资产管理",names:["Janchor Partners Limited","Janchor Partners Pan-Asian Master Fund","Janchor Industrialist Investing Master Fund","Janchor Partners Opportunities Master Fund III"],
  description:"由 John Ho 创办及控制的香港持牌资产管理机构。各宗列示由其管理的签约基金；同组披露保留配发公告的合计金额。",
  source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=296"},

 adia:{id:"adia",name:"阿布扎比投资局（ADIA）",type:"sovereign",label:"主权投资机构",names:["Abu Dhabi Investment Authority","ADIA","阿布扎比投资局"],
  description:"阿布扎比政府设立的投资机构。以下金额为直接签约获配；中际旭创招股书另列高瓴管理的 ADIA 专户，配发公告按高瓴合计披露。",
  source:"https://www.adia.ae/en/investments/governance",contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=289"},
 "qia-rayyan":{id:"qia-rayyan",name:"卡塔尔投资局（QIA）",type:"sovereign",label:"主权财富基金",names:["Qatar Investment Authority","Al-Rayyan Holding LLC","卡塔尔投资局"],
  description:"卡塔尔主权财富基金。东鹏饮料的签约载体 Al-Rayyan Holding LLC 由卡塔尔投资局间接全资持有。",
  source:"https://www.qia.qa/en/About/pages/default.aspx",contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf#page=329"},

 gic:{id:"gic",name:"GIC（新加坡政府投资公司）",type:"sovereign",label:"主权储备管理机构",names:["GIC Private Limited","GIC","新加坡政府投资公司"],
  description:"新加坡政府全资持有，受托投资和管理新加坡外汇储备。下列获配按 GIC Private Limited 在各宗发行的签约记录列示。",
  source:"https://www.gic.com.sg/who-we-are/faqs/"},

 "cpe-gof2":{id:"cpe-gof2",name:"CPE 源峰",type:"asset_mgmt",label:"私募资产管理",names:["CPE 源峰","CPE Global Opportunities Fund II, L.P.","CPE GOF II","CPE Management International Limited","China Pinnacle Equity Management Limited","源峰基金管理有限公司"],
  description:"按基金和签约载体分列。Global Opportunities Fund II 的普通合伙人由 CPE Management International Limited 全资持有；大中华成长基金另由源峰基金管理有限公司管理。",
  source:"https://www.cpe-fund.com/abt_firm.html",contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=294"},

 temasek:{id:"temasek",name:"淡马锡",type:"sovereign",label:"政府全资投资公司",names:["Temasek Holdings (Private) Limited","Taibai Investments Pte. Ltd.","淡马锡"],
  description:"新加坡政府全资持有的投资公司。下列项目均由淡马锡间接全资持有的太白投资（Taibai Investments Pte. Ltd.）认购。",
  source:"https://www.temasek.com.sg/en/about-us/faqs",contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=288"},

 "jpm-am-brand":{id:"jpm-am-brand",name:"摩根资产管理",type:"international",label:"国际资产管理",names:["J.P. Morgan Investment Management Inc.","JPMorgan Asset Management (Asia Pacific) Limited","JPMIMI","JPMAMAPL","J.P. Morgan Asset Management"],
  description:"摩根大通集团的资产管理品牌。美国与亚太管理实体代表不同基金及受托账户签约，按每笔配发分别列示。",
  source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=290"},

 "aspex-master":{id:"aspex-master",name:"Aspex Master Fund",type:"asset_mgmt",label:"香港管理的私募基金",names:["Aspex Master Fund","Aspex Management (HK) Limited"],
  description:"开曼注册基金，由香港持牌机构 Aspex Management (HK) Limited 管理。招股书披露，Li Ho Kei 经持股实体最终持有管理公司，并控制基金表决权。",
  source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=291"},

 hhlra:{id:"hhlra",name:"高瓴",type:"asset_mgmt",label:"基金及专户管理",names:["HHLR Advisors, Ltd.","Hillhouse Investment Management, Ltd.","HACF, L.P.","高瓴"],
  description:"HHLR Advisors 与 Hillhouse Investment Management 由同一方控制。以下按每宗获配的基金、专户或合计披露金额列示。",
  source:"https://www.sec.gov/Archives/edgar/data/1762304/000091957426003551/xslForm13F_X01/primary_doc.xml",
  contextSource:"https://reports.adviserinfo.sec.gov/reports/ADV/166112/PDF/166112.pdf"},
 "blackrock-brand":{id:"blackrock-brand",name:"贝莱德",type:"international",label:"国际资产管理",names:["BlackRock, Inc.","BlackRock Funds","贝莱德"],
  description:"旗下投资管理公司代表基金及客户专户管理。逐宗列示配发公告的合计与招股文件中列名的参与方。",
  source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=290"}
};
function cornerstoneBrandProof(a){
 const v=verifiedCornerstoneBrandRows[a?.id];
 return v&&a.label===v.label&&a.quantity===v.shares&&a.amountHkd===v.amount&&(!v.strictLegalNames||JSON.stringify(a.legalNames)===JSON.stringify(v.strictLegalNames))?v:null;
}
function cornerstoneAllocationIdentity(a){
 const brand=cornerstoneBrandProof(a);
 if(brand)return verifiedCornerstoneBrands[brand.entity];
 const exact=publicCornerstoneRegistryByAllocation.get(a.id);
 if(exact){
  if(["jpm-imi-us","jpm-am-ap","temasek"].includes(exact.id))return null;
  const proof=exact.exactAllocationProofs?.[a.id];
  if(!proof)return exact;
  return a.label===proof.exactLabel&&a.quantity===proof.shares&&a.amountHkd===proof.amountHkd&&
   JSON.stringify(a.legalNames)===JSON.stringify(proof.legalNames)?exact:null;
 }
 if(a.id==="offering:03308:2026-07-22:cornerstone:27"&&a.label==="CPP Investments"&&a.quantity===394900&&a.amountHkd==="387002000.00"
    &&a.legalNames?.length===1&&a.legalNames[0]==="Canada Pension Plan Investment Board"){
  return {id:"cpp-investments",name:"加拿大养老基金投资公司（CPP Investments）",type:"pension",label:"养老金投资机构",
   names:["Canada Pension Plan Investment Board","CPP Investments"],description:"管理加拿大退休金计划基金。本宗为配发公告独立列示的基石认购。",
   source:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0729/2026072901629.pdf#page=5",
   contextSource:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=297"};
 }
 const legal=a.legalNames||[], rel=a.relationships||[];
 const managers=rel.filter(r=>cornerstoneManagerRole.test(r.role)&&!/(?:僅|仅|掉期|部分|非認購人|非认购人)/.test(r.role));
 const managerKeys=new Set(managers.map(r=>publicCornerstoneKey(r.name)));
 const trusted=managers.map(r=>publicCornerstoneRegistryByName.get(publicCornerstoneKey(r.name)));
 const identified=legal.map(n=>publicCornerstoneRegistryByName.get(publicCornerstoneKey(n)));
 const set=new Set([...trusted,...identified].filter(Boolean));
 const unassigned=legal.some((n,i)=>!identified[i]&&!managerKeys.has(publicCornerstoneKey(n)));
 // Unknown jointly allocated parties must not be assigned wholly to a known umbrella.
 if(set.size!==1||trusted.some(x=>!x)||unassigned)return null;
 // A covered mixed swap or explicit unaffiliated customer must retain its separate presentation.
 if(rel.some(r=>/掉期|TRS|经济敞口|經濟敞口/.test(r.role)))return null;
 const candidate=[...set][0];
 if(["hhlra","aspex-master","jpm-am-ap","jpm-imi-us","temasek","cpe-gof2","gic","adia","qia-rayyan","janchor"].includes(candidate.id))return null;
 return candidate;
}
function cornerstoneFallbackClass(members){
 const roles=members.flatMap(a=>(a.relationships||[]).map(r=>r.role));
 if(roles.some(x=>/^(个人认购方|個人認購方)$/.test(x)))return ["individual","个人认购"];
 return ["disclosed",""];
}
const cornerstoneMoneyCents=v=>{const [a,b=""]=String(v||"0").split(".");return BigInt(a)*100n+BigInt((b+"00").slice(0,2));};
const cornerstoneNumberFromCents=c=>Number(c)/100;
const cornerstoneUniq=(a,key)=>[...new Map(a.map(x=>[key(x),x])).values()];
function cornerstoneMergeProfiles(rows){
 const grouped=new Map(), ungrouped=[];
 for(const p of rows){
  if(!p.entity){ungrouped.push(p);continue;}
  (grouped.get(p.entity.id)||grouped.set(p.entity.id,[]).get(p.entity.id)).push(p);
 }
 for(const parts of grouped.values()){
  const first=parts[0],entity=first.entity;
  const allocations=cornerstoneUniq(parts.flatMap(x=>x.allocations),a=>a.id);
  const byRound=new Map();
  for(const row of parts)for(const d of row.deals){
   const existing=byRound.get(d.roundId);
   if(!existing)byRound.set(d.roundId,{...d});
   else {
    existing.cents+=d.cents;existing.units+=d.units;
    existing.shares=existing.unit==="HDR"?null:existing.units;
   }
  }
  const deals=[...byRound.values()].sort((a,b)=>a.cents===b.cents?b.date.localeCompare(a.date):a.cents>b.cents?-1:1);
  for(const d of deals) {
   d.commitmentText=formatChineseUnitAmount(cornerstoneNumberFromCents(d.cents),"HKD");
   d.rawCommitment=`按最终发售价折算 · ${offeringNumber(d.units)} ${cornerstoneUnit(d.unit)}`;
   d.ratioText=d.offeredQuantity?`${offeringNumber(d.units/d.offeredQuantity*100,2)}% 发售${d.unit==="HDR"?" HDR":"股"}`:"";
  }
  const cents=allocations.reduce((n,a)=>n+cornerstoneMoneyCents(a.amountHkd),0n);
  const sources=cornerstoneUniq([{label:"机构背景与分类",url:entity.source},...(entity.contextSource?[{label:"机构关系原件",url:entity.contextSource}]:[]),...parts.flatMap(x=>x.sources)],s=>s.url);
  ungrouped.push({...first,id:`cs:institution:${entity.id}`,aliases:[...new Set([...parts.flatMap(x=>[x.id,...x.aliases]),...(entity.id==="jpm-am-brand"?["cs:institution:jpm-am-ap","cs:institution:jpm-imi-us"]:[]),...(entity.id==="value-partners-group"?["cs:institution:value-partners-hk","cs:institution:value-partners-vpl"]:[])])],
   searchNames:[...new Set(parts.flatMap(x=>[x.name,...x.searchNames]))],
   name:entity.name, roleLabel:entity.id==="transsion"?"上市母公司":entity.label,
   archetype:entity.type,archetypeLabel:entity.label,profile:entity.description,
   signatories:cornerstoneUniq(parts.flatMap(x=>x.signatories),s=>s.name.normalize("NFKC").trim().toLowerCase()), allocations,
   allocationIds:allocations.map(a=>a.id),relationships:cornerstoneUniq(parts.flatMap(x=>x.relationships),r=>[r.role,r.name,r.source].join("\n")),
   deals,coSponsors:cornerstoneUniq(parts.flatMap(x=>x.coSponsors),s=>s.sponsorId||s.name),sources,
   commitmentAmount:cornerstoneNumberFromCents(cents),commitmentText:formatChineseUnitAmount(cornerstoneNumberFromCents(cents),"HKD")});
 }
 return ungrouped;
}
function cornerstoneSortProfiles(rows){
 const amount=p=>Number(p.commitmentAmount||0);
 const final=p=>p.deals[0]?.status==="listed"&&p.currency==="HKD"&&amount(p)>0;
 return [...rows].sort((a,b)=>{
  const ra=final(a)?0:a.deals[0]?.status==="listed"?1:a.currency==="HKD"?2:a.currency==="USD"?3:4;
  const rb=final(b)?0:b.deals[0]?.status==="listed"?1:b.currency==="HKD"?2:b.currency==="USD"?3:4;
  return ra-rb||amount(b)-amount(a)||a.id.localeCompare(b.id);
 });
}

let csMemoState = null;

function ensureCornerstoneCache() {
  if (csMemoState && csMemoState.dossierData === state.dossierData && csMemoState.feeRosterData === state.feeRosterData) {
    return csMemoState;
  }
  const coverage = eligibleCornerstoneCoverage();
  const coverageOfferByRound = new Map(coverage.map((o) => [o.roundId, o]));
  const profiles = computeCornerstoneProfilesRaw(coverage);
  const allocProfilesByRound = new Map();
  for (const p of profiles) {
    if (!p.allocationIds?.length) continue;
    for (const d of p.deals) {
      if (!allocProfilesByRound.has(d.roundId)) allocProfilesByRound.set(d.roundId, []);
      allocProfilesByRound.get(d.roundId).push(p);
    }
  }
  const offerMetaByRound = new Map();
  for (const o of coverage) {
    const px = Number(o.priceHkd);
    const lockupMonths = Number.isInteger(o.lockupMonths) && o.lockupMonths > 0 ? o.lockupMonths : 6;
    const lockupEndDate = o.lockupEndDate || csAddMonthsIso(o.listingDate, lockupMonths);
    offerMetaByRound.set(o.roundId, {
      roundId: o.roundId,
      code: String(o.code || "").replace(/\.HK$/i, "").padStart(5, "0"),
      listingDate: o.listingDate || "",
      offerPriceHkd: Number.isFinite(px) && px > 0 ? px : null,
      lockupEndDate,
      lockupPriceCutoff: o.lockupLastRestrictedDate || lockupEndDate,
      lockupDisclosed: Boolean(o.lockupDateSourceUrl),
      trackingCloseHkd: o.trackingCloseHkd != null && Number.isFinite(Number(o.trackingCloseHkd)) ? Number(o.trackingCloseHkd) : null,
      trackingPriceDate: o.trackingPriceDate || "",
      trackingBasis: o.trackingBasis || "",
    });
  }
  for (const d of eligibleOfferingDossiers()) {
    if (offerMetaByRound.has(d.roundId)) continue;
    const px = Number(d.offer?.final);
    offerMetaByRound.set(d.roundId, {
      roundId: d.roundId,
      code: String(d.code || "").replace(/\.HK$/i, "").padStart(5, "0"),
      listingDate: d.listingDate || "",
      offerPriceHkd: Number.isFinite(px) && px > 0 ? px : null,
      lockupEndDate: csAddMonthsIso(d.listingDate, 6),
      trackingCloseHkd: null,
      trackingPriceDate: "",
      trackingBasis: "",
    });
  }
  const quoteMetaByKey = new Map(offerMetaByRound);
  for (const o of coverage) {
    if (o.lockupPolicy !== "per_allocation") continue;
    const base = offerMetaByRound.get(o.roundId);
    const tranchesByAllocation = csRegisterLockupTranches(o, base, quoteMetaByKey);
    offerMetaByRound.set(o.roundId, {...base, tranchesByAllocation});
  }
  const bankIndex = cornerstoneBankIndex();
  csMemoState = {
    dossierData: state.dossierData,
    feeRosterData: state.feeRosterData,
    coverage,
    coverageOfferByRound,
    profiles,
    allocProfilesByRound,
    offerMetaByRound,
    quoteMetaByKey,
    bankIndex,
  };
  return csMemoState;
}

function buildCornerstoneProfiles() {
  return ensureCornerstoneCache().profiles;
}

function accountEligibleForCornerstoneProfile(dossier, account) {
  return dossier.disclosureStates?.cornerstones?.state !== "confirmed_zero" && account.investmentRole !== "international_placing";
}

function computeCornerstoneProfilesRaw(coverage = eligibleCornerstoneCoverage()) {
  const profiles = [];
  const rosterByRound = new Map(eligibleFeeRoster().map(r => [r.id, r]));
  const coveredRounds=new Set(coverage.map(o=>o.roundId));

  // 1. Paused offerings verified cornerstone groups (00054, 03275, 06700)
  for (const notice of offeringNoticeEvidence) {
    const f = notice.research;
    const groups = offeringCornerstoneGroups(f);
    if (!groups.length) continue;
    const rosterRow = rosterByRound.get(f.roundId);
    const dealSponsors = (rosterRow?.institutions?.length ? rosterRow.institutions.map(i => ({ name: i.displayName, sponsorId: i.sponsorId })) : f.sponsors.map(s => ({ name: s.shortName, sponsorId: sponsorIdForName(s.name) })));
    const ratio = offeringCornerstoneRatio(f);
    const noticeLabels = offeringNoticeLabels(notice);
    for (const group of groups) {
      const tagsText = (group.tags || []).map(t => t.label).join(" ");
      const arch = classifyCornerstoneArchetype(tagsText, `${group.displayRole || ""} ${group.profile || ""}`);
      const cur = group.members[0]?.commitmentCurrency || "HKD";
      const totalAmt = group.amount;
      const commitmentText = `${cur} ${offeringNumber(totalAmt)}（${formatChineseUnitAmount(totalAmt, cur)}）`;
      const sources = [];
      const seenUrl = new Set();
      const pushSrc = (label, url) => { if (url && !seenUrl.has(url)) { seenUrl.add(url); sources.push({ label, url }); } };
      for (const p of (group.pdfPages || [])) pushSrc(`${f.displayName} 招股书 p.${p}`, `${f.prospectusUrl}#page=${p}`);
      if (group.ranking?.sourceUrl) pushSrc(group.ranking.sourceLabel || "规模及排名出处", group.ranking.sourceUrl);
      for (const s of (group.profileSources || [])) pushSrc(s.label, s.url);
      for (const m of group.members) if (m.profileUrl) pushSrc(`${m.shortName} 官方简介`, m.profileUrl);

      profiles.push({
        id: `cs:${group.id}`,
        name: group.displayName || group.name,
        roleLabel: group.displayRole || (group.tags?.find(t => t.dimension === "身份")?.label || arch.label),
        archetype: arch.key,
        archetypeLabel: arch.label,
        channel: group.tags?.find(t => t.dimension === "认购")?.label || group.members[0]?.capacity || "基石认购协议",
        profile: group.profile || group.tags?.map(t => t.label).join(" · ") || "",
        ownership: group.ownership || "",
        ranking: group.ranking || null,
        signatories: group.members.map(m => ({
          id: m.id,
          name: m.name,
          shortName: m.shortName,
          type: m.type,
          capacity: m.capacity,
          currency: m.commitmentCurrency,
          amount: m.commitmentAmount,
          feesIncluded: Boolean(m.feesIncluded),
          manager: m.manager || ""
        })),
        currency: cur,
        commitmentAmount: totalAmt,
        commitmentText,
        deals: [{
          roundId: f.roundId,
          code: notice.stockCode,
          issuer: f.displayName,
          status: "paused",
          statusLabel: noticeLabels[0],
          date: notice.date,
          commitmentText: formatChineseUnitAmount(totalAmt, cur),
          rawCommitment: `${cur} ${offeringNumber(totalAmt)}`,
          shares: null,
          ratioText: ratio,
          roleTag: "基石投资者",
          sponsors: dealSponsors
        }],
        coSponsors: dealSponsors,
        sources
      });
    }
  }

  // 2. Listed offering dossiers (06935 国星宇航: cornerstones + disclosed institutional anchor/TRS accounts)
  for (const d of eligibleOfferingDossiers()) {
    const rosterRow = rosterByRound.get(d.roundId);
    const dealSponsors = (rosterRow?.institutions?.length ? rosterRow.institutions.map(i => ({ name: i.displayName, sponsorId: i.sponsorId })) : d.sponsors.map(s => ({ name: s.name, sponsorId: sponsorIdForName(s.name) })));
    const finalPrice = Number(d.offer?.final || 0);
    for (const [idx, c] of (coveredRounds.has(d.roundId) ? [] : (d.cornerstones || [])).entries()) {
      const approxHkd = finalPrice ? c.shares * finalPrice : null;
      const arch = !d.disclosureStates && /能源|晶科|制造|科技/.test(c.name) ? { key: "strategic", label: "产业战投" } : { key: "strategic", label: "基石投资者" };
      profiles.push({
        id: `cs:${d.code}-cs-${idx}`,
        name: c.name,
        roleLabel: "已上市基石获配方",
        archetype: arch.key,
        archetypeLabel: arch.label,
        channel: d.disclosureStates ? "基石配售" : "基石配售 · 上市起 6 个月禁售",
        profile: `${d.issuer} (${d.code}.HK) 招股及配发结果披露之基石获配主体。`,
        ownership: "",
        ranking: null,
        signatories: [{ id: `${d.code}-cs-${idx}`, name: c.name, shortName: c.name, type: "基石投资者", capacity: `最终获配 ${offeringNumber(c.shares)} 股`, currency: "HKD", amount: approxHkd, feesIncluded: false, manager: "" }],
        currency: approxHkd ? "HKD" : "",
        commitmentAmount: approxHkd,
        commitmentText: `${offeringNumber(c.shares)} 股${approxHkd ? `（约 ${formatChineseUnitAmount(approxHkd, "HKD")}）` : ""}`,
        deals: [{
          roundId: d.roundId,
          code: d.code,
          issuer: d.issuer,
          status: "listed",
          statusLabel: "已挂牌上市",
          date: d.listingDate,
          commitmentText: `${offeringNumber(c.shares)} 股`,
          rawCommitment: approxHkd ? `HKD ${offeringNumber(approxHkd, 0)}（按发售价）` : `${offeringNumber(c.shares)} 股`,
          shares: c.shares,
          ratioText: `${offeringNumber(c.shares / d.offer.shares * 100, 2)}% 发售股`,
          roleTag: "基石获配",
          sponsors: dealSponsors
        }],
        coSponsors: dealSponsors,
        sources: d.disclosureStates ? [{ label: `${d.issuer} 基石获配原件`, url: c.source }] : [
          { label: `${d.issuer} 配发结果公告 · 基石获配 p.6`, url: `${d.allotmentUrl}#page=6` },
          { label: `${d.issuer} 招股章程全文`, url: d.prospectusUrl }
        ]
      });
    }
    for (const [idx, a] of (d.float?.accounts || []).entries()) {
      if (!accountEligibleForCornerstoneProfile(d, a)) continue;
      const approxHkd = finalPrice ? a.shares * finalPrice : null;
      profiles.push({
        id: `cs:${d.code}-acct-${idx}`,
        name: a.displayName,
        roleLabel: a.structure,
        archetype: "asset_mgmt",
        archetypeLabel: d.disclosureStates ? "资管账户" : "跨境私募 / 资管",
        channel: a.structure,
        profile: [a.ownershipFact, a.fundingFact, a.rightsFact].filter(Boolean).join(" · "),
        ownership: a.fund ? `账户：${a.fund}` : `经济敞口：${a.economicParty}`,
        ranking: null,
        signatories: [{ id: a.id, name: a.legalHolder, shortName: a.displayName, type: a.structure, capacity: `法律获配 ${offeringNumber(a.shares)} 股`, currency: "HKD", amount: approxHkd, feesIncluded: false, manager: d.disclosureStates ? (a.manager || "") : (a.economicParty || "") }],
        currency: approxHkd ? "HKD" : "",
        commitmentAmount: approxHkd,
        commitmentText: `${offeringNumber(a.shares)} 股${approxHkd ? `（约 ${formatChineseUnitAmount(approxHkd, "HKD")}）` : ""}`,
        deals: [{
          roundId: d.roundId,
          code: d.code,
          issuer: d.issuer,
          status: "listed",
          statusLabel: "已挂牌上市",
          date: d.listingDate,
          commitmentText: `${offeringNumber(a.shares)} 股`,
          rawCommitment: approxHkd ? `HKD ${offeringNumber(approxHkd, 0)}（按发售价）` : `${offeringNumber(a.shares)} 股`,
          shares: a.shares,
          ratioText: `${offeringNumber(a.shares / d.offer.shares * 100, 2)}% 发售股`,
          roleTag: a.structure,
          sponsors: dealSponsors
        }],
        coSponsors: dealSponsors,
        sources: d.disclosureStates ? [{ label: `${d.issuer} 获配账户原件`, url: a.source }, ...(a.structureSource ? [{ label: "账户结构原件", url: a.structureSource }] : [])] : [
          { label: `${d.issuer} 配发结果公告 · 获配名单 p.12`, url: `${d.allotmentUrl}#page=12` },
          { label: `${d.issuer} 配发结果公告 · TRS/架构 p.14`, url: `${d.allotmentUrl}#page=14` }
        ]
      });
    }
  }
  for(const offer of coverage){
    const row=rosterByRound.get(offer.roundId), sponsorList=(row?.institutions||[]).map(i=>({name:i.displayName,sponsorId:i.sponsorId}));
    const allocations=new Map(offer.allocations.map(a=>[a.id,a]));
    for(const group of offer.groups.flatMap(g=>{
      const classes=g.allocationIds.map(id=>cornerstoneAllocationIdentity(allocations.get(id))?.id);
      if(g.allocationIds.length<2 || classes.every(c=>c===classes[0]) || !g.allocationIds.some(id=>cornerstoneBrandProof(allocations.get(id))))return [g];
      return g.allocationIds.map((id,i)=>({...g,id:i?g.id+":"+i:g.id,aliases:i?[]:g.aliases,
        allocationIds:[id],name:allocations.get(id).label}));
    })){
      const members=group.allocationIds.map(id=>allocations.get(id)), quantity=members.reduce((n,a)=>n+a.quantity,0), amount=members.reduce((n,a)=>n+Number(a.amountHkd),0);
      const names=[...new Set(members.flatMap(a=>{const v=cornerstoneBrandProof(a);const vehicle=cornerstoneAllocationIdentity(a)?.verifiedVehicle;return v?.legalNames||(v?.legalName?[v.legalName]:a.legalNames.length?a.legalNames:vehicle?[vehicle]:[]);}))], relations=[...new Map(members.flatMap(a=>a.relationships).map(r=>[`${r.role}\n${r.name}\n${r.source}`,r])).values()];
      if(members.some(m=>m.id==="offering:03308:2026-07-22:cornerstone:3"&&cornerstoneAllocationIdentity(m)?.id==="hhlra")){
        const source="https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=289";
        relations.push(
          {role:"开曼私募基金 · 招股书拟用",name:"HACF, L.P.",source},
          {role:"养老金机构 · 招股书拟用独立专户",name:"加拿大养老基金投资公司（CPP Investments）",source},
          {role:"主权投资机构 · 招股书拟用独立专户",name:"阿布扎比投资局（ADIA）",source}
        );
      }
      const src=[...new Set([...members.flatMap(a=>a.sources),...relations.map(r=>r.source)])];
      const id=group.aliases[0]?.id||group.id;
      const classes=members.map(cornerstoneAllocationIdentity);
      const entity=classes[0]&&classes.every(x=>x?.id===classes[0].id)?classes[0]:null;
      const [archetype,archetypeLabel]=entity?[entity.type,entity.label]:cornerstoneFallbackClass(members);
      const searchNames=[group.name,...(entity?.names||[]),...(entity?.displayAliases||[])];
      profiles.push({id,aliases:[group.id,...group.aliases.map(a=>a.id)],name:group.name,searchNames,entity,roleLabel:group.roleLabel,archetype,archetypeLabel,channel:'基石最终配售',profile:relations.slice(0,2).map(r=>`${r.role}：${r.name}`).join(' · '),ownership:'',ranking:null,
        signatories:names.map(name=>({id:name,name,shortName:name,type:'法律认购名',capacity:'',currency:'HKD',amount:null,manager:''})),
        allocations:members,allocationIds:group.allocationIds,relationships:relations,currency:'HKD',commitmentAmount:amount,commitmentText:`${offeringNumber(quantity)} ${cornerstoneUnit(offer.unit)} · ${formatChineseUnitAmount(amount,'HKD')}`,
        deals:[{roundId:offer.roundId,code:offer.code,issuer:offer.issuer,status:'listed',statusLabel:'已挂牌上市',date:offer.listingDate,cents:Math.round(amount*100),offeredQuantity:offer.offeredQuantity,commitmentText:formatChineseUnitAmount(amount,'HKD'),rawCommitment:`按最终发售价折算 · ${offeringNumber(quantity)} ${cornerstoneUnit(offer.unit)}`,shares:offer.unit==='HDR'?null:quantity,units:quantity,unit:offer.unit,ratioText:offer.offeredQuantity?`${offeringNumber(quantity/offer.offeredQuantity*100,2)}% 发售${offer.unit==='HDR'?' HDR':'股'}`:'',roleTag:'基石获配',sponsors:sponsorList}],coSponsors:sponsorList,sources:src.map(url=>({label:`${offer.issuer} ${url.includes('#page=')?'p.'+url.split('#page=')[1]:'披露原件'}`,url}))});
    }
  }
  return cornerstoneSortProfiles(cornerstoneMergeProfiles(profiles));
}


const CS_HKD_PER_USD = USD_HKD_PEG;
const CS_PAGE_SIZE = 40;
const csQuoteStore = new Map();
let csQuotesFetchPromise = null;
let csQuotesSessionHydratedDay = "";

function csAddMonthsIso(isoDate, months = 6) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(isoDate || ""))) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const targetIdx = (m - 1) + months;
  const ty = y + Math.floor(targetIdx / 12);
  const tm = ((targetIdx % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(ty, tm + 1, 0)).getUTCDate();
  const td = Math.min(d, lastDay);
  return `${ty}-${String(tm + 1).padStart(2, "0")}-${String(td).padStart(2, "0")}`;
}

function csAddDaysIso(isoDate, days) {
  const ms = Date.parse(`${isoDate}T00:00:00Z`);
  if (!Number.isFinite(ms)) return "";
  return new Date(ms + days * 86400000).toISOString().slice(0, 10);
}

function csTodayHkt() {
  try {
    const iso = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  } catch {}
  return state.dossierData?.cornerstoneCoverage?.listingCutoff || "2026-11-24";
}

function formatCsUsd(usd, prefix = "US$") {
  if (!Number.isFinite(usd) || usd <= 0) return "—";
  if (usd >= 1e8) return `${prefix}${offeringNumber(usd / 1e8, 2)}亿`;
  if (usd >= 1e6) return `${prefix}${offeringNumber(Math.round(usd / 1e4), 0)}万`;
  if (usd >= 1e4) return `${prefix}${offeringNumber(usd / 1e4, 1)}万`;
  return `${prefix}${offeringNumber(usd, 0)}`;
}

function formatCsUsdSigned(usd) {
  if (!Number.isFinite(usd)) return "—";
  if (Math.abs(usd) < 500) return "US$0";
  const sign = usd > 0 ? "+" : "−";
  return `${sign}${formatCsUsd(Math.abs(usd), "US$")}`;
}

function csDealAmounts(p, d) {
  if (d?.cents != null && Number(d.cents) > 0) {
    const hkd = Number(d.cents) / 100;
    return { hkd, usd: hkd / CS_HKD_PER_USD };
  }
  if (p?.deals?.length === 1 && Number.isFinite(p.commitmentAmount) && p.commitmentAmount > 0) {
    if (p.currency === "USD") {
      return { usd: p.commitmentAmount, hkd: p.commitmentAmount * CS_HKD_PER_USD };
    }
    return { hkd: p.commitmentAmount, usd: p.commitmentAmount / CS_HKD_PER_USD };
  }
  return { hkd: null, usd: null };
}

function csProfileTicketMetrics(p) {
  const usdVals = [];
  const hkdVals = [];
  for (const d of p.deals || []) {
    const { hkd, usd } = csDealAmounts(p, d);
    if (Number.isFinite(usd) && usd > 0) usdVals.push(usd);
    if (Number.isFinite(hkd) && hkd > 0) hkdVals.push(hkd);
  }
  usdVals.sort((a, b) => a - b);
  const n = usdVals.length;
  if (!n) {
    return { n: 0, minUsd: null, medianUsd: null, maxUsd: null, totalUsd: null, totalHkd: null };
  }
  const mid = Math.floor(n / 2);
  const medianUsd = n % 2 ? usdVals[mid] : (usdVals[mid - 1] + usdVals[mid]) / 2;
  const totalUsd = usdVals.reduce((s, v) => s + v, 0);
  const totalHkd = hkdVals.reduce((s, v) => s + v, 0);
  return {
    n,
    minUsd: usdVals[0],
    medianUsd,
    maxUsd: usdVals[n - 1],
    totalUsd,
    totalHkd,
  };
}

function renderCsTicketWhisker(tm, wide = false) {
  if (!tm || !tm.n || !Number.isFinite(tm.medianUsd)) return "";
  const w = wide ? 176 : 138;
  const pad = 6;
  const span = w - pad * 2;
  const minLog = Math.log10(1e6);
  const maxLog = Math.log10(3.5e8);
  const xOf = (usd) => {
    const clamped = Math.min(3.5e8, Math.max(1e6, usd));
    return Number((pad + ((Math.log10(clamped) - minLog) / (maxLog - minLog)) * span).toFixed(1));
  };
  const ticks = [5e6, 2e7, 5e7, 1e8].map((t) => `<line x1="${xOf(t)}" y1="6" x2="${xOf(t)}" y2="12" class="cs-whisker-grid"/>`).join("");
  const cxMed = xOf(tm.medianUsd);
  if (tm.n >= 2 && Number.isFinite(tm.minUsd) && Number.isFinite(tm.maxUsd)) {
    const xMin = xOf(tm.minUsd);
    const xMax = xOf(tm.maxUsd);
    return `<svg class="cs-whisker-svg" viewBox="0 0 ${w} 18" width="${w}" height="18" aria-hidden="true">
      <line x1="${pad}" y1="9" x2="${w - pad}" y2="9" class="cs-whisker-track"/>
      ${ticks}
      <line x1="${xMin}" y1="9" x2="${xMax}" y2="9" class="cs-whisker-range"/>
      <line x1="${xMin}" y1="4.5" x2="${xMin}" y2="13.5" class="cs-whisker-cap"/>
      <line x1="${xMax}" y1="4.5" x2="${xMax}" y2="13.5" class="cs-whisker-cap"/>
      <circle cx="${cxMed}" cy="9" r="3.4" class="cs-whisker-dot"/>
    </svg>`;
  }
  return `<svg class="cs-whisker-svg" viewBox="0 0 ${w} 18" width="${w}" height="18" aria-hidden="true">
    <line x1="${pad}" y1="9" x2="${w - pad}" y2="9" class="cs-whisker-track"/>
    ${ticks}
    <circle cx="${cxMed}" cy="9" r="3.2" class="cs-whisker-dot is-single"/>
  </svg>`;
}

// Historical 6-month lockup-expiry session closes (per original IPO share, adjusted for any post-IPO bonus/split shares)
// for rounds whose lockup has already expired. Backend `trackingCloseHkd` / `lockupCloseHkd` overrides these when present.
const CS_VERIFIED_LOCKUP_CLOSES = {"offering:03388:2026-05-20":[7.065,"2026-11-27","2026-11-29"],"offering:03636:2025-12-31|lockup:2026-07-10:2026-07-09":[13.43,"2026-07-09","2026-07-10"],"offering:03310:2026-05-18":[13.42,"2026-11-26","2026-11-27"],"offering:00501:2025-12-31":[78.65,"2026-07-10","2026-07-12"],"offering:06872:2026-05-14":[73.3,"2026-11-20","2026-11-22"],"offering:07688:2026-05-12":[12.01,"2026-11-19","2026-11-20"],"offering:01511:2026-05-12":[42.64,"2026-11-19","2026-11-20"],"offering:06871:2026-05-08":[17.16,"2026-11-18","2026-11-18"],"offering:07666:2026-05-05":[10.41,"2026-11-12","2026-11-13"],"offering:07630:2026-05-05":[8.39,"2026-11-12","2026-11-13"],"offering:01236:2026-04-30":[20.86,"2026-11-10","2026-11-11"],"offering:01187:2026-04-27":[27.50,"2026-11-05","2026-11-06"],"offering:01609:2026-04-24":[51,"2026-11-04","2026-11-05"],"offering:06810:2026-04-21":[76.0,"2026-10-29","2026-10-29"],"offering:02493:2026-04-20":[18.48,"2026-10-27","2026-10-28"],"offering:01879:2026-04-20":[185.5,"2026-10-27","2026-10-28"],"offering:03296:2026-04-15":[49.98,"2026-10-22","2026-10-23"],"offering:02476:2026-04-13":[156.5,"2026-10-20","2026-10-21"],"offering:03277:2026-04-09":[55.85,"2026-10-16","2026-10-17"],"offering:00068:2026-04-09":[4.77,"2026-10-16","2026-10-17"],"offering:06656:2026-04-08":[206.2,"2026-10-15","2026-10-16"],"offering:03625:2026-03-23":[51.2,"2026-09-30","2026-09-30"],"offering:00664:2026-03-23":[11.43,"2026-09-30","2026-10-01"],"offering:06636:2026-03-20":[71.5,"2026-09-30","2026-09-30"],"offering:02726:2026-03-20":[89.8,"2026-09-30","2026-09-30"],"offering:02526:2026-03-20":[254.0,"2026-09-30","2026-09-30"],"offering:01021:2026-03-20":[8.26,"2026-09-29","2026-09-30"],"offering:02729:2026-03-16":[28.08,"2026-09-24","2026-09-24"],"offering:02632:2026-03-16":[61.80,"2026-09-23","2026-09-24"],"offering:03355:2026-03-13":[40.80,"2026-09-22","2026-09-23"],"offering:02701:2026-03-13":[8.81,"2026-09-22","2026-09-23"],"offering:01989:2026-03-12":[107.6,"2026-09-18","2026-09-20"],"offering:03268:2026-02-27":[20.5,"2026-09-09","2026-09-10"],"offering:02715:2026-02-27":[15.91,"2026-09-08","2026-09-09"],"offering:02692:2026-02-27":[38.74,"2026-09-08","2026-09-09"],"offering:02649:2026-02-27":[3.9,"2026-09-09","2026-09-09"],"offering:09981:2026-02-05":[11.2,"2026-08-12","2026-08-13"],"offering:02706:2026-02-05|lockup:2026-08-13:2026-08-12":[44.92,"2026-08-12","2026-08-13"],"offering:00470:2026-02-03":[31.46,"2026-08-10","2026-08-11"],"offering:02720:2026-01-30":[24.14,"2026-08-10","2026-08-10"],"offering:00600:2026-01-30":[14.22,"2026-08-07","2026-08-10"],"offering:06809:2026-01-30":[269.2,"2026-08-07","2026-08-09"],"offering:03200:2026-01-29":[108.6,"2026-08-05","2026-08-06"],"offering:02714:2026-01-29":[31.4,"2026-08-05","2026-08-06"],"offering:02677:2026-01-29":[22.86,"2026-08-05","2026-08-06"],"offering:02768:2026-01-27":[32.08,"2026-08-03","2026-08-04"],"offering:09980:2026-01-26":[125,"2026-07-31","2026-08-03",{"oldShares":10,"newShares":13,"effectiveDate":"2026-06-29","actionSource":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900826.pdf#page=1","priceSource":"https://www.hkex.com.hk/eng/stat/smstat/mthbull/p_rpt_data_trade_summary_equity_2607.htm"}],"offering:01768:2026-01-20":[343.4,"2026-07-27","2026-07-28"],"offering:09611:2026-01-14":[21.92,"2026-07-21","2026-07-22"],"offering:03986:2025-12-31":[742.5,"2026-07-10","2026-07-13"],"offering:01641:2025-12-31":[4.45,"2026-07-10","2026-07-13"],"offering:06938:2025-12-31":[55.6,"2026-07-08","2026-07-09"],"offering:03636:2025-12-31":[13.43,"2026-07-09","2026-07-09"],"offering:00100:2025-12-31":[362.6,"2026-07-08","2026-07-09"],"offering:09903:2025-12-30":[539.5,"2026-07-07","2026-07-08"],"offering:02675:2025-12-30":[39.98,"2026-07-08","2026-07-09"],"offering:02513:2025-12-30":[1610,"2026-07-07","2026-07-08"],"offering:06082:2025-12-22":[61.2,"2026-06-30","2026-07-02"]};
const CS_POST_IPO_SPLITS = { "offering:02723:2026-05-18": 10 };

function csRegisterLockupTranches(offer, base, quoteMeta) {
  quoteMeta.delete(offer.roundId);
  const byAllocation = new Map();
  for (const a of offer.allocations || []) {
    const split = Array.isArray(a.lockupSlices);
    const parts = split ? a.lockupSlices : [a];
    if (!parts.length || !parts.every(t => t.lockupDateSourceUrl && t.lockupLastRestrictedDate &&
      csAddDaysIso(t.lockupLastRestrictedDate, 1) === t.lockupEndDate && Number(t.amountHkd) > 0)) continue;
    if (split && (!parts.every(t => Number.isSafeInteger(t.quantity) && t.quantity > 0 &&
      Math.abs(Number(t.amountHkd) - t.quantity * base.offerPriceHkd) < 0.005) ||
      parts.reduce((n,t) => n + t.quantity, 0) !== a.quantity ||
      Math.abs(parts.reduce((n,t) => n + Number(t.amountHkd), 0) - Number(a.amountHkd)) >= 0.005)) continue;
    const entries = parts.map(t => {
      const last = t.lockupLastRestrictedDate;
      const end = t.lockupEndDate;
      const key = `${offer.roundId}|lockup:${end}:${last}`;
      const meta = {...base, roundId:offer.roundId, lockupEndDate:end, lockupPriceCutoff:last,
        lockupDisclosed:true, trackingCloseHkd:base.trackingBasis === "daily_unadjusted_hkd_close" ? base.trackingCloseHkd : null, trackingPriceDate:base.trackingBasis === "daily_unadjusted_hkd_close" ? base.trackingPriceDate : ""};
      quoteMeta.set(key, meta);
      return {key, meta, hkd:Number(t.amountHkd), quantity:t.quantity, split};
    });
    byAllocation.set(a.id, split ? entries : entries[0]);
  }
  return byAllocation;
}

function csTrancheReturn(meta, allocationIds, today) {
  const matched = [...new Set(allocationIds)].map(id => meta.tranchesByAllocation.get(id));
  const empty = {state:"unavailable", unlocked:false, lockupEndDate:"", lockupDisclosed:false,
    offerPriceHkd:meta.offerPriceHkd, closeHkd:null, priceDate:"", retPct:null, pnlHkd:null, pnlUsd:null, costHkd:0, distinctLockups:[]};
  if (!matched.length || matched.some(t => !t)) return empty;
  const list = matched.flat();
  const dates = [...new Set(list.map(t => t.meta.lockupEndDate))].sort();
  const out = {...empty, unlocked:dates.every(end=>today>=end), lockupEndDate:dates.at(-1), lockupDisclosed:true, distinctLockups:dates};
  if (list.some(t => t.split)) out.splitDetails = list.map(t => ({date:t.meta.lockupEndDate, quantity:t.quantity}));
  let totalCost = 0, weightedPrice = 0;
  const priceDates = new Set();
  let capitalAction = null;
  for (const t of list) {
    const q = csQuoteStore.get(t.key);
    if (!q || !csQuoteMatchesTerm(q,t.meta,today)) return {...out,state:"loading"};
    if (q.status !== "ready" || !Number.isFinite(q.closeHkd) || q.closeHkd <= 0) return out;
    priceDates.add(q.priceDate);
    if (q.capitalAction) capitalAction = {...q.capitalAction, rawCloseHkd:q.rawCloseHkd};
    totalCost += t.hkd;
    weightedPrice += t.hkd*q.closeHkd;
  }
  if (!(meta.offerPriceHkd > 0)) return out;
  const closeHkd = weightedPrice/totalCost;
  const ret = closeHkd/meta.offerPriceHkd-1;
  return {...out,state:"ready",closeHkd,...(capitalAction ? {capitalAction} : {}),priceDate:priceDates.size===1?[...priceDates][0]:"",
    retPct:ret*100,pnlHkd:totalCost*ret,pnlUsd:totalCost*ret/CS_HKD_PER_USD,costHkd:totalCost};
}

function csJinxunUsesCapitalAction(roundId, priceDate) {
  return roundId === "offering:03636:2025-12-31" && /^\d{4}-\d{2}-\d{2}$/.test(priceDate || "") && priceDate >= "2026-10-15";
}

function csJinxunQuoteBasis(roundId, priceDate, rawCloseHkd) {
  if (!csJinxunUsesCapitalAction(roundId,priceDate)) return {closeHkd:rawCloseHkd};
  return {closeHkd:rawCloseHkd*2.5,rawCloseHkd,capitalAction:{
    oldShares:10,newShares:25,effectiveDate:"2026-10-15",kind:"capitalization_issue",
    actionSource:"https://www.hkex.com.hk/-/media/HKEX-Market/Services/Circulars-and-Notices/Participant-and-Members-Circulars/SEHK/2026/SMD2026167_c.pdf",
    priceSource:"https://www.laohu8.com/m/hq/s/03636"
  }};
}

function csQuoteMatchesTerm(q, meta, today) {
  if (q?.status === "ready" && csJinxunUsesCapitalAction(meta?.roundId,q.priceDate) &&
      (!Number.isFinite(q.rawCloseHkd) || q.capitalAction?.newShares !== 25 || Math.abs(q.closeHkd-q.rawCloseHkd*2.5)>0.00005)) return false;
  if (!meta?.lockupEndDate || q?.lockupEndDate !== meta.lockupEndDate) return false;
  const unlocked = today >= meta.lockupEndDate;
  if (q.unlocked !== unlocked) return false;
  return q.status !== "ready" || (!unlocked || (Boolean(q.priceDate) && q.priceDate <= (meta.lockupPriceCutoff || meta.lockupEndDate)));
}

function hydrateCsQuotesFromBackendAndStorage(offerMetaByRound, today) {
  for (const [roundId, quote] of csQuoteStore) {
    if (!csQuoteMatchesTerm(quote, offerMetaByRound.get(roundId), today)) csQuoteStore.delete(roundId);
  }
  for (const [roundId, meta] of offerMetaByRound.entries()) {
    const cutoff = meta.lockupPriceCutoff || meta.lockupEndDate;
    const hasDatedTrackingPrice = /^\d{4}-\d{2}-\d{2}$/.test(meta.trackingPriceDate || "");
    const dailyCloseUsable = meta.trackingBasis !== "daily_unadjusted_hkd_close" || (today < meta.lockupEndDate && meta.trackingPriceDate >= csAddDaysIso(today, -4));
    if (dailyCloseUsable && meta.trackingCloseHkd != null && meta.trackingCloseHkd > 0
      && hasDatedTrackingPrice && meta.trackingPriceDate <= today
      && (today < meta.lockupEndDate || meta.trackingPriceDate <= cutoff)) {
      const unlocked = Boolean(meta.lockupEndDate && today >= meta.lockupEndDate);
      csQuoteStore.set(roundId, {
        ...csJinxunQuoteBasis(meta.roundId,meta.trackingPriceDate,meta.trackingCloseHkd),
        priceDate: meta.trackingPriceDate,
        lockupEndDate: meta.lockupEndDate,
        unlocked,
        status: "ready",
      });
      continue;
    }
    const ver = CS_VERIFIED_LOCKUP_CLOSES[roundId] ?? CS_VERIFIED_LOCKUP_CLOSES[meta.roundId];
    if (ver && ver[2] === meta.lockupEndDate && ver[1] <= cutoff && today >= meta.lockupEndDate && (ver[3] || !csQuoteStore.has(roundId))) {
      const action = ver[3];
      if (action && !(Number.isSafeInteger(action.oldShares) && Number.isSafeInteger(action.newShares) &&
        action.oldShares > 0 && action.newShares > 0 && action.effectiveDate <= ver[1])) continue;
      csQuoteStore.set(roundId, {
        closeHkd: action ? ver[0]*action.newShares/action.oldShares : ver[0],
        ...(action ? {rawCloseHkd:ver[0],capitalAction:action} : {}),
        priceDate: ver[1],
        lockupEndDate: ver[2],
        unlocked: true,
        status: "ready",
      });
    }
  }
  if (csQuotesSessionHydratedDay === today || typeof window === "undefined") return;
  csQuotesSessionHydratedDay = today;
  try {
    const permRaw = window.localStorage?.getItem("yingsight_cs_unlocked_quotes_v3");
    if (permRaw) {
      const perm = JSON.parse(permRaw);
      if (perm && typeof perm === "object") {
        for (const [roundId, q] of Object.entries(perm)) {
          if (q?.unlocked && csQuoteMatchesTerm(q, offerMetaByRound.get(roundId), today) && Number.isFinite(Number(q.closeHkd)) && Number(q.closeHkd) > 0 && !csQuoteStore.has(roundId)) {
            csQuoteStore.set(roundId, q);
          }
        }
      }
    }
    const raw = window.sessionStorage?.getItem(`yingsight_cs_lockup_quotes_v3_${today}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        for (const [roundId, q] of Object.entries(parsed)) {
          if (csQuoteMatchesTerm(q, offerMetaByRound.get(roundId), today) && Number.isFinite(Number(q.closeHkd)) && Number(q.closeHkd) > 0 && !csQuoteStore.has(roundId)) {
            csQuoteStore.set(roundId, q);
          }
        }
      }
    }
  } catch {}
}

function persistCsQuotesToStorage(today) {
  if (typeof window === "undefined") return;
  try {
    const sessionObj = {};
    const permObj = {};
    for (const [roundId, q] of csQuoteStore.entries()) {
      if (q?.status === "ready" && Number.isFinite(q.closeHkd)) {
        sessionObj[roundId] = q;
        if (q.unlocked && !CS_VERIFIED_LOCKUP_CLOSES[roundId]) permObj[roundId] = q;
      }
    }
    window.sessionStorage?.setItem(`yingsight_cs_lockup_quotes_v3_${today}`, JSON.stringify(sessionObj));
    if (Object.keys(permObj).length) {
      window.localStorage?.setItem("yingsight_cs_unlocked_quotes_v3", JSON.stringify(permObj));
    }
  } catch {}
}

function loadTencentQuoteScriptBatch(codes) {
  return new Promise((resolve) => {
    if (!codes.length || typeof document === "undefined" || !document.head?.appendChild) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      try { script.remove(); } catch {}
      resolve();
    };
    const timer = typeof setTimeout === "function" ? setTimeout(done, 5000) : null;
    script.async = true;
    script.charset = "gbk";
    script.src = `https://qt.gtimg.cn/q=${codes.map((c) => `hk${c}`).join(",")}`;
    script.onload = () => { if (timer) clearTimeout(timer); done(); };
    script.onerror = () => { if (timer) clearTimeout(timer); done(); };
    document.head.appendChild(script);
  });
}

function ensureCornerstoneQuotesLoaded() {
  const cache = ensureCornerstoneCache();
  const today = csTodayHkt();
  hydrateCsQuotesFromBackendAndStorage(cache.quoteMetaByKey || cache.offerMetaByRound, today);
  if (csQuotesFetchPromise) return csQuotesFetchPromise;
  if (
    typeof window === "undefined" ||
    !/^https?:$/i.test(window.location?.protocol || "") ||
    String(window.location?.hostname || "").endsWith(".invalid")
  ) {
    return null;
  }
  const lockedPending = [];
  const unlockedPending = [];
  for (const [roundId, meta] of (cache.quoteMetaByKey || cache.offerMetaByRound).entries()) {
    if (csQuoteStore.has(roundId)) continue;
    if (!meta.code || !meta.listingDate || !meta.offerPriceHkd) continue;
    const unlocked = Boolean(meta.lockupEndDate && today >= meta.lockupEndDate);
    if (unlocked) {
      const cutoff = meta.lockupPriceCutoff || meta.lockupEndDate;
      unlockedPending.push({
        roundId,
        code: meta.code,
        sourceRoundId: meta.roundId,
        startDate: csAddDaysIso(cutoff, -25),
        endDate: cutoff,
        lockupEndDate: meta.lockupEndDate,
      });
    } else {
      lockedPending.push({ roundId, sourceRoundId:meta.roundId, code: meta.code, lockupEndDate: meta.lockupEndDate });
    }
  }
  if (!lockedPending.length && !unlockedPending.length) return null;

  const flushRender = () => {
    csQuotesRevision += 1;
    persistCsQuotesToStorage(today);
    if (state.view === "cornerstones") {
      renderedViewSig.cornerstones = "";
      const prevY = window.scrollY;
      renderCornerstones();
      window.scrollTo(0, prevY);
    } else if (state.view === "dossiers") {
      refreshActiveDossierLiveReturns();
    }
  };

  const tasks = [];
  if (lockedPending.length) {
    const uniqueCodes = [...new Set(lockedPending.map((x) => x.code))];
    const chunks = [];
    for (let i = 0; i < uniqueCodes.length; i += 35) chunks.push(uniqueCodes.slice(i, i + 35));
    tasks.push(
      Promise.all(chunks.map((ch) => loadTencentQuoteScriptBatch(ch))).then(() => {
        for (const item of lockedPending) {
          const raw = window[`v_hk${item.code}`];
          if (typeof raw === "string" && raw.includes("~")) {
            const parts = raw.split("~");
            const lastPx = Number(parts[3]);
            const prevPx = Number(parts[4]);
            const basePx = Number.isFinite(lastPx) && lastPx > 0 ? lastPx : prevPx;
            const mult = CS_POST_IPO_SPLITS[item.sourceRoundId || item.roundId] || 1;
            const rawDate = String(parts[30] || "").slice(0, 10).replace(/\//g, "-");
            if (Number.isFinite(basePx) && basePx > 0 &&
                (item.sourceRoundId !== "offering:03636:2025-12-31" || /^\d{4}-\d{2}-\d{2}$/.test(rawDate))) {
              csQuoteStore.set(item.roundId, {
                ...csJinxunQuoteBasis(item.sourceRoundId,rawDate,Number((basePx * mult).toFixed(4))),
                priceDate: /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : today,
                lockupEndDate: item.lockupEndDate,
                unlocked: false,
                status: "ready",
              });
              continue;
            }
          }
          csQuoteStore.set(item.roundId, { status: "error", lockupEndDate: item.lockupEndDate, unlocked: false });
        }
      }),
    );
  }

  if (unlockedPending.length && typeof fetch === "function") {
    tasks.push(
      (async () => {
        for (const item of unlockedPending) {
          try {
            const beg = item.startDate.replace(/-/g, "");
            const end = item.endDate.replace(/-/g, "");
            const url = `https://push2his.eastmoney.com/api/qt/stock/kline/get?ut=fa5fd1943c7b386f172d6893dbfba10b&secid=116.${item.code}&fields1=f1,f2&fields2=f51,f53&klt=101&fqt=0&beg=${beg}&end=${end}`;
            const res = await fetch(url);
            const payload = res.ok ? await res.json() : null;
            const klines = payload?.data?.klines || [];
            const eligible = klines.map((k) => String(k).split(",")).filter((p) => p[0] <= item.endDate);
            const last = eligible.at(-1);
            const px = last ? Number(last[1]) : NaN;
            const mult = CS_POST_IPO_SPLITS[item.sourceRoundId || item.roundId] || 1;
            if (Number.isFinite(px) && px > 0) {
              csQuoteStore.set(item.roundId, {
                ...csJinxunQuoteBasis(item.sourceRoundId,last[0],Number((px * mult).toFixed(4))),
                priceDate: last[0],
                lockupEndDate: item.lockupEndDate,
                unlocked: true,
                status: "ready",
              });
              continue;
            }
          } catch {}
          csQuoteStore.set(item.roundId, { status: "error", lockupEndDate: item.lockupEndDate, unlocked: true });
        }
      })(),
    );
  }

  csQuotesFetchPromise = Promise.all(tasks)
    .then(() => {
      csQuotesFetchPromise = null;
      flushRender();
    })
    .catch(() => {
      csQuotesFetchPromise = null;
    });
  return csQuotesFetchPromise;
}

function csDealReturnInfo(p, d, offerMetaByRound, today = csTodayHkt()) {
  if (!d || d.status !== "listed") {
    return { state: "paused", lockupEndDate: "", unlocked: false, offerPriceHkd: null, closeHkd: null, priceDate: "", retPct: null, pnlHkd: null, pnlUsd: null };
  }
  const meta = offerMetaByRound.get(d.roundId);
  if (meta?.tranchesByAllocation) {
    const ids = (p.allocations || []).filter(a => a.id.startsWith(`${d.roundId}:cornerstone:`)).map(a => a.id);
    return csTrancheReturn(meta, ids, today);
  }
  const lockupEndDate = meta?.lockupEndDate || csAddMonthsIso(d.date, 6);
  const unlocked = Boolean(lockupEndDate && today >= lockupEndDate);
  const offerPriceHkd = meta?.offerPriceHkd || null;
  const quote = csQuoteStore.get(d.roundId);
  const { hkd } = csDealAmounts(p, d);
  if (!offerPriceHkd || !quote || quote.status !== "ready" || !Number.isFinite(quote.closeHkd)) {
    return {
      state: quote?.status === "error" ? "unavailable" : "loading",
      lockupEndDate,
      unlocked,
      offerPriceHkd,
      closeHkd: null,
      priceDate: "",
      retPct: null,
      pnlHkd: null,
      pnlUsd: null,
    };
  }
  const retPct = ((quote.closeHkd - offerPriceHkd) / offerPriceHkd) * 100;
  const pnlHkd = Number.isFinite(hkd) && hkd > 0 ? hkd * ((quote.closeHkd - offerPriceHkd) / offerPriceHkd) : null;
  const pnlUsd = pnlHkd != null ? pnlHkd / CS_HKD_PER_USD : null;
  return {
    state: "ready",
    lockupEndDate,
    unlocked: quote.unlocked ?? unlocked,
    offerPriceHkd,
    closeHkd: quote.closeHkd,
    priceDate: quote.priceDate,
    retPct,
    pnlHkd,
    pnlUsd,
  };
}

function csProfileReturnMetrics(p, offerMetaByRound, today = csTodayHkt()) {
  const listedDeals = (p.deals || []).filter((d) => d.status === "listed");
  if (!listedDeals.length) {
    return { state: "paused", pricedN: 0, listedN: 0, unlockedN: 0, lockedN: 0, winN: 0, cumRetPct: null, totalPnlUsd: null, totalPnlHkd: null };
  }
  let sumCostHkd = 0;
  let sumPnlHkd = 0;
  let pricedN = 0;
  let unlockedN = 0;
  let lockedN = 0;
  let winN = 0;
  let anyLoading = false;
  for (const d of listedDeals) {
    const info = csDealReturnInfo(p, d, offerMetaByRound, today);
    if (info.unlocked) unlockedN += 1;
    else lockedN += 1;
    if (info.state === "loading") anyLoading = true;
    const { hkd } = csDealAmounts(p, d);
    if (info.state === "ready" && Number.isFinite(hkd) && hkd > 0 && info.pnlHkd != null) {
      sumCostHkd += hkd;
      sumPnlHkd += info.pnlHkd;
      pricedN += 1;
      if (info.retPct > 0) winN += 1;
    }
  }
  if (!pricedN || sumCostHkd <= 0) {
    return {
      state: anyLoading ? "loading" : "unavailable",
      pricedN: 0,
      listedN: listedDeals.length,
      unlockedN,
      lockedN,
      winN: 0,
      cumRetPct: null,
      totalPnlUsd: null,
      totalPnlHkd: null,
    };
  }
  const cumRetPct = (sumPnlHkd / sumCostHkd) * 100;
  return {
    state: "ready",
    pricedN,
    listedN: listedDeals.length,
    unlockedN,
    lockedN,
    winN,
    cumRetPct,
    totalPnlHkd: sumPnlHkd,
    totalPnlUsd: sumPnlHkd / CS_HKD_PER_USD,
  };
}

function formatCsPct(pct) {
  if (!Number.isFinite(pct)) return "—";
  const sign = pct > 0 ? "+" : pct < 0 ? "−" : "";
  return `${sign}${Math.abs(pct).toFixed(1)}%`;
}

function csReturnToneClass(pct) {
  if (!Number.isFinite(pct)) return "is-flat";
  if (pct > 0.05) return "is-up";
  if (pct < -0.05) return "is-down";
  return "is-flat";
}

const CS_SYNOPTIC_CAMPS = [
  { key: "sovereign", label: "主权 / 养老金", short: "主权养老", zone: "cool" },
  { key: "international", label: "国际长线资管", short: "国际长线", zone: "cool" },
  { key: "hedge_fund", label: "知名对冲 / 多空", short: "对冲多空", zone: "cool" },
  { key: "pe_vc", label: "私募股权 PE/VC", short: "私募股权", zone: "cool" },
  { key: "multi_am", label: "私募 / 多策略专户", short: "多策略专户", zone: "cool" },
  { key: "public_fund", label: "内地公募 / 险资理财", short: "公募险资", zone: "warm" },
  { key: "strategic", label: "产业战投 / 国资", short: "产业国资", zone: "warm" },
  { key: "hk_family", label: "家族办公室 / 个人", short: "家族个人", zone: "warm" },
];

const CS_CAMP_LABEL_BY_KEY = Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, c.label]));

const CS_INSTITUTION_CAMP_OVERRIDES = {
  "cs:institution:indus-capital": "hedge_fund",
  "cs:institution:bain-credit-03308": "pe_vc",
  "cs:institution:hhlra": "hedge_fund",
  "cs:institution:aspex-master": "hedge_fund",
  "cs:institution:perseverance-sg": "hedge_fund",
  "cs:institution:gaoyi-am": "hedge_fund",
  "cs:institution:janchor": "hedge_fund",
  "cs:institution:wt-am": "hedge_fund",
  "cs:institution:cloudalpha": "hedge_fund",
  "cs:institution:greenwoods-hk": "hedge_fund",
  "cs:institution:greenwoods-sh": "hedge_fund",
  "cs:institution:3w": "hedge_fund",
  "cs:institution:foresight-hk": "hedge_fund",
  "cs:institution:hao-advisors": "hedge_fund",
  "cs:institution:pinpoint-hk": "hedge_fund",
  "cs:institution:tairen-alpha": "hedge_fund",
  "cs:institution:millennium-sg": "hedge_fund",
  "cs:institution:ivyrock-hk": "hedge_fund",
  "cs:institution:rime-capital": "hedge_fund",
  "cs:institution:ghisallo-master-00501": "hedge_fund",
  "cs:institution:beijing-yian-befar-scheme": "hedge_fund",
  "cs:institution:cpe-gof2": "pe_vc",
  "cs:institution:boyu-sg": "pe_vc",
  "cs:institution:yunfeng-capital": "pe_vc",
  "cs:institution:yf-joint-03308": "pe_vc",
  "cs:institution:tiger-global": "pe_vc",
  "cs:institution:general-atlantic": "pe_vc",
  "cs:institution:true-light-i": "pe_vc",
  "cs:institution:cdh-global": "pe_vc",
  "cs:institution:jadestone-vc": "pe_vc",
  "cs:institution:emerald-chuangke": "pe_vc",
  "cs:institution:gba-homeland": "pe_vc",
  "cs:institution:gbadfm": "pe_vc",
  "cs:institution:yonggang-fairshore-swap": "strategic",
  "cs:institution:xiamen-advanced": "strategic",
  "cs:institution:jsc-qizhi": "strategic",
  "cs:institution:jsc-yongxin-i": "strategic",
  "cs:institution:value-partners-group": "international",
  "cs:institution:value-partners-hk": "international",
  "cs:institution:value-partners-vpl": "international",
  "cs:institution:mirae-securities-kr": "international",
  "cs:institution:mirae-securities-hk": "international",
  "cs:institution:orix-asia-am": "international",
  "cs:institution:dongfanghong": "public_fund",
  "cs:institution:hgci": "public_fund",
  "cs:institution:china-orient-amc": "multi_am",
  "cs:institution:first-seafront-am": "multi_am",
  "cs:institution:formosa-opportunity": "multi_am",
};

function csClassifyTextBlob(headTxt, blob, rels = []) {
  if (/\b(GIC Private|Temasek|Taibai Investments|Aranda Investments|Qatar Investment Authority|Al-Rayyan|Abu Dhabi Investment Authority|\bADIA\b|Canada Pension Plan|CPP Investments|NGS Super)\b/i.test(headTxt)) {
    return "sovereign";
  }
  if (/\b(JPMorgan Asset|J\.P\. Morgan Investment|BlackRock|UBS Asset Management|FIL Investment|Fidelity Management & Research|Fidelity International|FMR Participating|Schroder|Wellington Management|Baillie Gifford|Baring Asset|Eastspring|First Sentier|Ninety One|abrdn Asia|Aberdeen|Oaktree Capital|RBC Global Asset|加皇環球|Goldman Sachs Asset Management|Principal Asset Management|Manulife Investment|Loomis,\s*Sayles|Natixis|AXA Investment|BNP Paribas|Templeton Asset|Lion Global Investors|Great Eastern|Mirae Asset|未来资产|ORIX Asia|Value Partners|惠理)\b/i.test(blob)) {
    return "international";
  }
  if (/\b(HHLR|高瓴|Aspex|Perseverance|高毅|Gaoyi|Greenwoods|景林|Janchor|WT Asset|CloudAlpha|3W Fund|3W Global|Pinpoint|保银|Hao Advisors|Hao Great China|Tairen|Indus Capital|Millennium|Integrated Core Strategies|Jane Street|Jump Trading|Qube Master|Qube Research|Marshall Wace|Schonfeld|Verition|Jain Global|LMR Partners|Polymer Asia|柏骏|North Rock|Dymon Asia|Ovata|Ghisallo|Burkehill|Arrowpoint|Factorial|Regal Partners|\bREGAL\b|IvyRock|常春藤|Springs Capital|淡水泉|Athos|Trivest|TAL China|TAL Funds|Hel Ved|Valliance|Optimas|MY\.Alpha|MY Asian Opportunities|Alphahill|Wind Sabre|Panjing|盘京|Harbourview Investment|Foresight Fund|睿远|RIME Capital|Stoneylake|Brilliance|Brilliant Partners|Seven Grand|Arc Avenue|Enreal China|LVC SG|Golden Valley Value|Isometry|Wisdomshire|睿郡|Longrising|源乐晟|Yuanfeng Asset|源峰|Guanlan|观澜|觀瀾|Jinchou|金筹|Beijing Yian|北京益安|RTW Investments|RTW Master|RTW Funds|OrbiMed Genesis|OrbiMed Capital|Biotech Growth Trust|Cormorant|Deerfield|SymBiosis|GaoTeng|高腾|Dream’ee|Ignis Prime)\b/i.test(blob)) {
    return "hedge_fund";
  }
  if (/\b(CPE Global|CPE Bodhi|CPE Redwood|CPE Rosewood|China Pinnacle|Boyu|博裕|Yunfeng|云锋|YF Capital|New Alternative|IDG Capital|IDG Breyer|General Atlantic|泛大西洋|Tiger Global|Internet Fund IIIA|SVF II|SoftBank Vision|软银愿景|True Light|HSG Growth|HongShan|红杉|Qiming|启明|Primavera|春华|Orchid Asia|兰馨亚洲|CDH Global|CDH Golden|鼎晖|PAG Capital|Bain Capital|GRANITE ASIA|纪源|Huadeng|华登|Oriza|元禾|Zhongxin Venture|Zhongxin Suzhou|SummitVista|SummitView|Digital Vista|Digital Horizon|Jadestone|兰璞|Eastern Bell|钟鼎|CBC Group|OrbiMed Asia Partners|TruMed|AMR Action Fund|AGIC Partners|Ti-Capital|Invus|MPC VII|Greater Bay Area Homeland|大湾区共同家园|Greater Bay Area Development|Martis Fund|Duckling Fund|Mingxin Growth|Atlas Venture|Orbit Venture|Focustar|Hong Kong BoYue|SCV Delta|Apex Insight|Crestline|Kangchengheng|HK BVF)\b/i.test(blob)
      || (/Venture Partners|Venture Capital|创业投资|风险投资|创投/i.test(blob) && !/国资|国有|State-owned/i.test(blob))) {
    return "pe_vc";
  }
  if (/基金管理有限公司|基金管理股份有限公司|理财有限责任公司|理財有限責任公司|人寿|人壽|保险股份|保險股份|太保|平安资产管理|平安資管|新华资产管理|大家保险|阳光人寿|国华人寿|泰康|工银理财|中邮理财|光大理财|中银理财|招银理财|广发基金|易方达|汇添富|华夏基金|嘉实|富国基金|博时|大成基金|南方基金|天弘|工银瑞信|China Southern Asset|Tianhong|ICBCUBS|Everbright Wealth|Bank of China Wealth|Ping An of China Asset|Ping An Life|CPIC|New China Asset Management|Sunshine Life|Dajia Life|Guohua Life|Fullgoal|Harvest Global|China Universal Asset|China Asset Management|Bosera|GF Fund|GF Management|GF International Investment|E Fund|Franklin Templeton Sealand/i.test(blob)) {
    return "public_fund";
  }
  if (/Chow Tai Fook|\bCTFE\b|周大福|Kerry Holdings|Nova Kerry|嘉里控股|Pacific Century|李泽楷|Richard Li|Deliante|蔡衍明|Family Office|家族办公室|家族信托|Family OFC|Wang Xuning|Goldshore|盧德燕|Midea Development Holding|Jiang Nanchun|Top New Development|Shilin Huang|Peak View Capital|KUNG Hung Ka|Wealth Strategy|Ye Guofu|叶国富|金君|朱国栋|Zhu Guodong|Zhang Jianbin|Ruihua \(International\)|\bRuihua\b/i.test(blob)
      || /^(Mr\.|Ms\.|Dr\.|Mrs\.|Miss\b)/i.test(headTxt)
      || (!/Lens Technology|藍思科技|Guangdong OPlus|Hengtong Optic/i.test(blob) && rels.some(r => /^(个人认购方|個人認購方|唯一股东|唯一股東|唯一持有人|唯一直接股东|最终实益拥有人|最終實益擁有人|最终控制人|最終控制人)$/.test(r.role) && !/Limited|Ltd|Inc|Corp|Group|Fund|Holdings|公司|集团|合伙|基金|国资|财政|委员会/i.test(r.name || "") && !/Asset Management|Capital Management|Advisors|Management Limited|Master Fund/i.test(headTxt)))) {
    return "hk_family";
  }
  if (/江苏永钢|Yonggang|Yonglian|永联|Binzhou Guotou|滨州国投|Nexchip|晶合集成|国资委|国有资产|State-owned|人民政府|财政|高新区|开发区|管委会|城投|产投|科创|国控|国投|国惠|山东发展|Shandong Development|Guohui|河南农投|陕西启源|浦东新区|上海陆家嘴|Shanghai Lujiazui|Hefei Construction|合肥建投|Hefei Jianhui|Beijing E-Town|亦庄|Shenghai SP|Jingxin SP|Yongxin II SP|Suzhou High-tech|Taihu Golden Valley|Suzhou Mosu|苏州高铁新城|Dongguan Technology|Xiongan|雄安|Jiangxi Guokong|Beijing Financial Street|金融街资本|Jinan Shizhong|Deqing County|Wuhu Fanchang|Nanjing Biotech|四川璞信|中国国有资本风险投资|SCGC Capital|深创投|晟天实业|XINWUTANG|实业集团|控股集团|科技股份|电子股份|医药股份|生物股份|半导体|微电子|新能源|光伏|汽车|制造|贸易|既有股东|现有股东|Semiconductor|Microelectronics|Electronics|Optic-electric|Optical|Solar|Pharmaceutical|Biotech|Biosciences|Automotive|Automobile|Telecom|Packaging|Tire/i.test(blob)
      || /\b(Tencent|腾讯|Huang River|TPP Fund|Alibaba|阿里巴巴|Alisoft|BYD\b|比亚迪|Charoen Pokphand|正大|Black Dragon CP|Sinochem|中国中化|Victory Giant|胜宏科技|Hongxing International|大族数控|Mason Electronics|中际旭创|InnoLight|VERTEXVEST|奇瑞|Chery|江波龙|Longsys|歌尔|Goertek|思特威|Smartsens|集创北方|Chipone|剑桥科技|Cambridge Industries|OmniVision|WILL Semiconductor|豪威|Huaqin|华勤|HQ TELECOM|Tongfu|通富微电|Ocean Fine|Sky Giant|GigaDevice|兆易创新|Xiaomi|小米|Green Better|Lenovo|联想|聯想|Mercedes-Benz|Glencore|Trafigura|Mercuria|Kingboard|建滔|\bKHL\b|TCL Industries|Metazone Link|Sunny Optical|舜宇|MediaTek|联发科|Qualcomm|高通|Desay SV|德赛西威|Joyson|均胜|Sungrow|阳光电源|Jinkosolar|晶科|Sunwoda|欣旺达|CNGR|中伟|Capchem|新宙邦|Lens Technology|藍思科技|Maxwell|迈为|Hengtong|亨通|Digital China|神州数码|Kingsoft Cloud|金山云|Fourth Paradigm|第四范式|Full Truck|满帮|Honor|荣耀|Youngor|雅戈尔|Sanjin|桂林三金|Junshi|君实|China Hongqiao|中国宏桥|Wanguo Gold|万国黄金|Fosun|复星|CITIC Industrial|中信实业|Wilmar|丰益|Amlogic|晶晨|Ingenic|北京君正|香港君正|Awinic|艾为|Chipmore|颀中|Biwin|佰维|Montage|澜起|Prinx Chengshan|浦林成山|Meiko|Yuto|裕同|HOSIN|宏芯宇|七彩虹|FS\.COM|Everest Medicine|云顶新耀|Yeebo|亿都|Tanwan|贪玩|Guangdong OPlus|Longhorn|豪恩|Erik Selin)\b/i.test(blob)) {
    return "strategic";
  }
  return "multi_am";
}

const csCampBucketMemo = new WeakMap();
function csInferCampBucket(p) {
  if (!p || typeof p !== "object") return "multi_am";
  if (csCampBucketMemo.has(p)) return csCampBucketMemo.get(p);
  const id = String(p.id || "");
  let out = CS_INSTITUTION_CAMP_OVERRIDES[id] || "";
  if (!out) {
    const a = p.archetype || "disclosed";
    if (a === "sovereign" || a === "pension") out = "sovereign";
    else if (a === "international") out = "international";
    else if (a === "public_fund" || a === "bank_wm" || a === "insurance") out = "public_fund";
    else if (a === "strategic") out = "strategic";
    else if (a === "hk_family" || a === "individual") out = "hk_family";
    else {
      const sigTxt = (p.signatories || []).map(s => s.name).join(" ");
      const rels = p.relationships || [];
      const relTxt = rels.map(r => `${r.role}:${r.name}`).join(" ");
      const headTxt = `${p.name || ""} ${sigTxt}`;
      const blob = `${headTxt} ${p.roleLabel || ""} ${p.archetypeLabel || ""} ${p.profile || ""} ${relTxt}`;
      out = csClassifyTextBlob(headTxt, blob, rels);
    }
  }
  csCampBucketMemo.set(p, out);
  return out;
}

function csDisplayArchetypeLabel(p) {
  if (p.archetypeLabel && p.archetypeLabel.trim() && p.archetypeLabel !== "基石投资者") return p.archetypeLabel;
  if (p.roleLabel && p.roleLabel.trim() && p.roleLabel !== "基石投资者" && p.roleLabel !== "已上市基石获配方") return p.roleLabel;
  return CS_CAMP_LABEL_BY_KEY[csInferCampBucket(p)] || "披露基石主体";
}

function csMatchesArchetypeFilter(p, filterKey) {
  if (!filterKey || filterKey === "all") return true;
  if (filterKey === "asset_mgmt") return ["hedge_fund", "pe_vc", "multi_am"].includes(csInferCampBucket(p));
  if (CS_SYNOPTIC_CAMPS.some(c => c.key === filterKey)) return csInferCampBucket(p) === filterKey;
  return (p.archetype || "disclosed") === filterKey;
}

const cornerstoneVerifiedBankRosters = {"offering:09980:2026-01-26":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0126/2026012600003.pdf#page=1","banks":["华泰国际","摩根士丹利","瑞银"]},"offering:03308:2026-07-22":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0722/2026072200013.pdf#page=1","banks":["高盛","中金","摩根士丹利","广发","国泰海通","花旗","汇丰","中国银河"]},"offering:02475:2026-06-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070801342.pdf#page=3","banks":["中信证券","高盛","中金"]},"offering:03661:2026-06-17":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502076.pdf#page=2","banks":["中金","华泰国际"]},"offering:07666:2026-05-05":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0512/2026051201482.pdf#page=2","banks":["杰富瑞","德意志银行","中信证券","招银国际"]},"offering:06880:2026-06-29":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0707/2026070701963.pdf#page=2","banks":["中金","德意志银行"]},"offering:01879:2026-04-20":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0427/2026042703526.pdf#page=2","banks":["中金","国泰海通","汇丰"]},"offering:01768:2026-01-20":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0127/2026012701713.pdf#page=2","banks":["高盛","华泰国际","德意志银行"]},"offering:06715:2026-06-22":{"source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062200025.pdf#page=2","banks":["中信证券","中信建投","兴证国际","华福国际"]},"offering:06656:2026-04-08":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041501574.pdf#page=2","banks":["中信证券","法巴","中金"]},"offering:01081:2026-05-28":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0604/2026060402919.pdf#page=2","banks":["华泰国际","招商证券国际","中金","平安证券"]},"offering:01021:2026-03-20":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0327/2026032703804.pdf#page=2","banks":["中金","德意志银行"]},"offering:03277:2026-04-09":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0416/2026041602158.pdf#page=2","banks":["中信证券","国泰海通"]},"offering:02692:2026-02-27":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0306/2026030601575.pdf#page=2","banks":["招商证券国际","德意志银行","中信证券"]},"offering:03200:2026-01-29":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0205/2026020502290.pdf#page=2","banks":["中金","德意志银行"]},"offering:00668:2026-06-23":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063003481.pdf#page=2","banks":["中金","高盛","摩根大通"]},"offering:07688:2026-05-12":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0519/2026051901261.pdf#page=2","banks":["国泰海通","建银国际"]},"offering:06106:2026-06-15":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0623/2026062302143.pdf#page=2","banks":["中金","招银国际"]},"offering:02476:2026-04-13":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0420/2026042001650.pdf#page=2","banks":["摩根大通","中信建投","广发","农银国际","中金"]},"offering:01377:2026-06-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070801372.pdf#page=2","banks":["中信证券","汇丰","农银国际","广发","华泰国际"]},"offering:02249:2026-06-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0709/2026070901289.pdf#page=2","banks":["中金","中信证券","华泰国际"]},"offering:00537:2026-06-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070801336.pdf#page=2","banks":["中信证券","招银国际","工银国际"]},"offering:09630:2026-06-17":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0617/2026061700039.pdf#page=1","banks":["中金","招银国际","国元国际"]},"offering:09981:2026-02-05":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0212/2026021201492.pdf#page=2","banks":["中信建投","招商证券国际","山证国际"]},"offering:00470:2026-02-03":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0210/2026021001338.pdf#page=2","banks":["中信证券","摩根大通"]},"offering:06809:2026-01-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0206/2026020601350.pdf#page=2","banks":["中金","摩根士丹利","瑞银","高盛","中信证券"]},"offering:00100:2025-12-31":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0108/2026010801342.pdf#page=2","banks":["中金","瑞银","高盛","摩根士丹利"]},"offering:06082:2025-12-22":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1231/2025123102783.pdf#page=2","banks":["中金","平安证券","中银国际","中信证券","东吴证券国际"]},"offering:02384:2026-10-20":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1020/2026102000017.pdf#page=1","banks":["瑞银","国泰海通","广发","中信证券","汇丰"]},"offering:03228:2026-09-21":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0921/2026092100035.pdf#page=1","banks":["中信证券","美银","国联证券国际"]},"offering:06951:2026-06-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0630/2026063000323.pdf#page=1","banks":["中国银河"]},"offering:07687:2026-06-29":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900135.pdf#page=1","banks":["国泰海通","麦格理"]},"offering:03296:2026-04-15":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0415/2026041500011.pdf#page=1","banks":["中金","美银","高盛","中信证券"]},"offering:02636:2026-10-07":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1014/2026101401159.pdf#page=2","banks":["中信证券","摩根大通","中金","国泰海通","德意志银行"]},"offering:09637:2026-06-18":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0626/2026062603033.pdf#page=2","banks":["杰富瑞","美银","华泰国际","中信证券","中银国际"]},"offering:02675:2025-12-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0107/2026010701900.pdf#page=2","banks":["摩根士丹利","广发","中金","中信证券"]},"offering:01256:2026-09-28":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1008/2026100801417.pdf#page=2","banks":["中信证券","中信建投","华泰国际","广发"]},"offering:09856:2026-09-14":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0921/2026092101567.pdf#page=2","banks":["花旗","中信证券"]},"offering:03388:2026-05-20":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0528/2026052802543.pdf#page=2","banks":["中金","德意志银行"]},"offering:06935:2026-11-05":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1112/2026111201542.pdf#page=2","banks":["国泰海通","建银国际"]},"offering:02681:2026-10-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1111/2026111101283.pdf#page=2","banks":["中信建投"]},"offering:07672:2026-10-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1109/2026110901273.pdf#page=2","banks":["华泰国际","华福国际","第一上海"]},"offering:02065:2026-10-31":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1111/2026111101359.pdf#page=2","banks":["中信建投","国泰海通"]},"offering:09917:2026-10-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1109/2026110901211.pdf#page=2","banks":["中信证券","中信建投","中银国际","交银国际","农银国际","浦银国际","华福国际"]},"offering:09621:2026-10-30":{"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1106/2026110601520.pdf#page=2","banks":["招银国际","中银国际"]},"offering:00625:2026-08-24":{"banks":["高盛","摩根士丹利","摩根大通","国泰海通","瑞银"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0831/2026083102409.pdf#page=2"},"offering:09615:2026-08-24":{"banks":["中信建投","中信证券","大和资本","麦格理"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0831/2026083102433.pdf#page=2"},"offering:09976:2026-08-31":{"banks":["中信证券","花旗","中信建投"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0907/2026090701320_c.pdf#page=2"},"offering:06802:2026-09-22":{"banks":["中金","国信证券","广发"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0929/2026092901927.pdf#page=2"},"offering:09607:2026-09-21":{"banks":["国泰海通","富强证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092801809.pdf#page=2"},"offering:06731:2026-09-21":{"banks":["中信证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092802011.pdf#page=2"},"offering:06727:2026-09-11":{"banks":["国泰海通","富途证券","申万宏源香港"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0918/2026091801414.pdf#page=2"},"offering:03231:2026-08-31":{"banks":["银丰证券","光银国际","民银资本"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0908/2026090800985.pdf#page=2"},"offering:03223:2026-08-17":{"banks":["国泰海通","华泰国际","平安证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0824/2026082401907.pdf#page=2"},"offering:06745:2026-06-30":{"banks":["华泰国际","建银国际","中泰国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0709/2026070901273.pdf#page=2"},"offering:03752:2026-06-30":{"banks":["中金","国泰海通"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0708/2026070801234.pdf#page=2"},"offering:02667:2026-06-26":{"banks":["中金"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0706/2026070602117.pdf#page=2"},"offering:03952:2026-06-22":{"banks":["招银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062902089.pdf#page=2"},"offering:01609:2026-04-24":{"banks":["中信证券","建银国际","中国银河","民银资本"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0504/2026050403728.pdf#page=2"},"offering:03986:2025-12-31":{"banks":["中金","华泰国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0112/2026011201539.pdf#page=2"},"offering:02706:2026-02-05":{"banks":["招银国际","中银国际","申万宏源香港"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0212/2026021201324.pdf#page=2"},"offering:06915:2026-06-22":{"banks":["中金","招商证券国际","富途证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062902075.pdf#page=3"},"offering:09903:2025-12-30":{"banks":["华泰国际","招银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2025/1230/2025123000019.pdf#page=91"},"offering:02513:2025-12-30":{"banks":["中金","华泰国际","交银国际","国泰海通","招商证券国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0107/2026010701798.pdf#page=2"},"offering:02714:2026-01-29":{"banks":["摩根士丹利","中信证券","高盛"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0205/2026020502402.pdf#page=2"},"offering:01688:2026-06-17":{"banks":["国泰海通","中信证券","摩根大通","花旗"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502292.pdf#page=2"},"offering:00501:2025-12-31":{"banks":["瑞银","中金","平安","广发","国泰海通","中信证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/2026010901581.pdf#page=2"},"offering:01989:2026-03-12":{"banks":["中信证券","汇丰","广发","华泰"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0319/2026031901556.pdf#page=2"},"offering:00600:2026-01-30":{"banks":["中金","国泰海通","交银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0209/2026020901278.pdf#page=2"},"offering:06228:2026-06-17":{"banks":["瑞银","中信证券","摩根士丹利","汇丰"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062502338.pdf#page=2"},"offering:06938:2025-12-31":{"banks":["中金","花旗","农银国际","中银国际","工银国际","麦格理"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0108/2026010801352.pdf#page=2"},"offering:02726:2026-03-20":{"banks":["中金","工银国际","东方证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0327/2026032702128.pdf#page=2"},"offering:01191:2026-06-18":{"banks":["华泰"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0626/2026062602599.pdf#page=2"},"offering:03355:2026-03-13":{"banks":["中金","中信建投","招商证券国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0320/2026032001750.pdf#page=2"},"offering:01779:2026-05-28":{"banks":["国金证券","广发","农银国际","建银国际","山证国际","TradeGo Markets"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0604/2026060402923.pdf#page=2"},"offering:06067:2026-06-12":{"banks":["中信建投","华泰","中金","工银国际","Vast Harbour Securities"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062202141.pdf#page=2"},"offering:02715:2026-02-27":{"banks":["华泰","广发","招银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0306/2026030601391.pdf#page=2"},"offering:06132:2026-06-12":{"banks":["中信证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0622/2026062201627.pdf#page=2"},"offering:03268:2026-02-27":{"banks":["中金","法巴"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0309/2026030901426.pdf#page=2"},"offering:00068:2026-04-09":{"banks":["摩根大通","建银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0416/2026041601684.pdf#page=2"},"offering:03636:2025-12-31":{"banks":["华泰","中信证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0108/2026010801368.pdf#page=2"},"offering:02335:2026-06-15":{"banks":["建银国际","招商证券国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0623/2026062301227.pdf#page=2"},"offering:09611:2026-01-14":{"banks":["花旗","国泰海通","华泰"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0121/2026012101145.pdf#page=2"},"offering:02493:2026-04-20":{"banks":["中信证券","国泰海通","兴证国际","招银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0428/sehk26032501758.pdf#page=3"},"offering:03310:2026-05-18":{"banks":["中金","中信证券","广发"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0526/2026052601908.pdf#page=2"},"offering:01187:2026-04-27":{"banks":["华泰","法巴","富途证券"],"source":"https://www.hkexnews.hk/listedco/listconews/sehk/2026/0505/2026050501942.pdf#page=2"},"offering:02768:2026-01-27":{"banks":["招商证券国际","中信证券","中金"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0203/2026020302602.pdf#page=2"},"offering:06675:2026-06-09":{"banks":["中金","国泰海通","广发"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0616/2026061601760.pdf#page=2"},"offering:06810:2026-04-21":{"banks":["德意志银行","中信证券","农银国际","招银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0428/2026042804737.pdf#page=2"},"offering:07630:2026-05-05":{"banks":["高盛","中金"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0512/2026051201406.pdf#page=2"},"offering:01236:2026-04-30":{"banks":["国泰海通","中金","国投证券国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0508/2026050801854.pdf#page=2"},"offering:01511:2026-05-12":{"banks":["中信证券","交银国际","星展","中国银河"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0519/2026051901257.pdf#page=2"},"offering:01956:2026-06-17":{"banks":["中金","农银国际","中国银河"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0625/2026062501938.pdf#page=2"},"offering:06872:2026-05-14":{"banks":["中信证券","农银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0521/2026052101298.pdf#page=2"},"offering:06658:2026-06-05":{"banks":["中信证券","国元国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0612/2026061202100.pdf#page=2"},"offering:02701:2026-03-13":{"banks":["中信证券","交银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0320/2026032001594.pdf#page=2"},"offering:02720:2026-01-30":{"banks":["中金"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0209/2026020901096.pdf#page=2"},"offering:03757:2026-09-21":{"banks":["华泰","花旗","东方证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0928/2026092801977.pdf#page=2"},"offering:02632:2026-03-16":{"banks":["国泰海通","中信证券","中银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0323/2026032301630.pdf#page=2"},"offering:02677:2026-01-29":{"banks":["国泰海通","浦银国际","招银国际","中国银河","建银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0205/2026020501800.pdf#page=2"},"offering:06636:2026-03-20":{"banks":["中信证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0327/2026032703232.pdf#page=2"},"offering:00664:2026-03-23":{"banks":["招银国际","中信证券"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0330/2026033003120.pdf#page=2"},"offering:01641:2025-12-31":{"banks":["建银国际","农银国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0112/2026011201301.pdf#page=2"},"offering:02672:2026-06-18":{"banks":["民银资本","中银国际","华福国际"],"source":"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0626/2026062602363.pdf#page=2"}};
function cornerstoneBankName(name) {
 const labels={"国泰君安":"国泰海通","海通国际":"国泰海通","国泰海通／海通国际":"国泰海通","德银":"德意志银行","华泰":"华泰国际","银河国际":"中国银河"};
 return labels[name]||name;
}
function cornerstoneBankIndex(rows=eligibleFeeRoster(), rosters=cornerstoneVerifiedBankRosters) {
 const index=new Map();
 for(const row of rows){
  const alloc=row.institutions?.filter(i=>i.role==="sponsor"&&i.displayName)||[];
  if(!alloc.length)continue;
  index.set(row.id||row.roundId,{source:row.sources?.[0],banks:alloc.map(a=>cornerstoneBankName(a.displayName)),complete:false});
 }
 for(const [id,r] of Object.entries(rosters)){
  index.set(id,{source:r.source,banks:r.banks.map(cornerstoneBankName),complete:true});
 }
 return index;
}
function cornerstoneBankRanking(deals,index) {
 const listed=[...new Map(deals.filter(d=>d.status==="listed"&&d.roundId).map(d=>[d.roundId,d])).values()];
 const ranks=new Map();let verified=0,complete=0;
 for(const d of listed){
  const row=index.get(d.roundId);
  if(!row?.banks?.length)continue;
  verified++; if(row.complete)complete++;
  for(const bank of new Set(row.banks)){
   if(!ranks.has(bank))ranks.set(bank,[]);
   ranks.get(bank).push({...d,bankSource:row.source});
  }
 }
 const ranked=[...ranks].map(([bank,deals])=>({bank,deals})).sort((a,b)=>b.deals.length-a.deals.length||a.bank.localeCompare(b.bank,"zh-Hant"));
 return {listed:listed.length,verified,complete,ranked};
}
function renderCornerstoneAdditionalPlacing(allocations, roundId, profileId, roundManagerPlacements) {
  const entries = (allocations || []).filter(a => a.id.startsWith(roundId + ":"))
    .flatMap(a => Array.isArray(a.additionalInternationalAllocations)
      ? a.additionalInternationalAllocations : [a.additionalInternationalAllocation])
    .concat((Array.isArray(roundManagerPlacements) ? roundManagerPlacements : []).filter(x => x?.profileId === profileId && [ "separate_international_placing_manager_total", "separate_international_placing_brand_affiliate" ].includes(x.basis)))
    .filter(x => x && Number.isSafeInteger(x.shares) && x.shares > 0 && Number.isFinite(Number(x.amountHkd)) && Number(x.amountHkd) > 0 && x.source);
  if (!entries.length) return "";
  return `<details class="cs-acct-fold"><summary>另获国际配售</summary><ul>${entries.map(x =>
    `<li>${escapeHtml(x.displayName || x.legalName)} · ${escapeHtml(offeringNumber(x.shares))} ${cornerstoneUnit(x.unit)} · ${escapeHtml(formatChineseUnitAmount(Number(x.amountHkd), "HKD"))} ${feeRosterSource(x.source, "配发原件 ↗")}</li>`
  ).join("")}</ul></details>`;
}

function renderCornerstoneBankChart(p, index) {
  const r = cornerstoneBankRanking(p.deals, index);
  const list = r.ranked;
  if (!list.length) return "";
  const max = list[0]?.deals.length || 1;
  const topList = list.slice(0, 6);
  const restList = list.slice(6);
  const renderBankItem = (x) => `<details class="cs-bank-row">
    <summary>
      <span class="cs-bank-name">${escapeHtml(x.bank)}</span>
      <span class="cs-bank-bar-track" aria-hidden="true"><i style="width:${Math.max(10, Math.round((x.deals.length / max) * 100))}%"></i></span>
      <strong class="cs-bank-count col-num">${x.deals.length} 宗</strong>
    </summary>
    <ul class="cs-bank-deals">${x.deals.map((d) => `<li><button type="button" class="cross-link-chip" data-cs-deal-round="${escapeHtml(d.roundId)}">${escapeHtml(d.issuer)} (${escapeHtml(d.code)}) ↗</button>${d.bankSource ? ` ${feeRosterSource(d.bankSource, "原件 ↗")}` : ""}</li>`).join("")}</ul>
  </details>`;
  return `<section class="deal-section cs-card-box">
    <header class="cs-box-head">
      <div>
        <h3>联动投行（保荐人 / OC）</h3>
        <p class="cs-profile-sub">共 ${list.length} 家 · 保荐或 OC 已核 ${r.verified}/${r.listed} 宗 · 完整名单 ${r.complete}/${r.listed} 宗</p>
      </div>
    </header>
    <div class="cs-bank-list">
      ${topList.map(renderBankItem).join("")}
      ${restList.length ? `<details class="cs-more-banks"><summary>展开其余 ${restList.length} 家联动投行 ▾</summary>${restList.map(renderBankItem).join("")}</details>` : ""}
    </div>
  </section>`;
}

let csQuotesRevision = 0;
let lastCsListRenderKey = "";
let csThermoState = {
  mode: "rolling3m",
  metric: "usd",
  includeAnchors: false,
  idx: -1,
  collapsed: false,
  playing: false,
  rafId: 0,
  lastStepAt: 0,
  lastSig: "",
};
let csSynopticMemo = { coverage: null, profiles: null, data: null };
const CS_SYNOPTIC_GEOM = { W: 920, H: 150, padL: 46, padR: 16, topY: 8, bandH: 108, volTop: 123, volH: 20 };

function csSynopticXAt(i, n) {
  const { W, padL, padR } = CS_SYNOPTIC_GEOM;
  if (n <= 1) return (padL + W - padR) / 2;
  const colW = (W - padL - padR) / n;
  return padL + (i + 0.5) * colW;
}

function stopCsSynopticPlay() {
  if (csThermoState.rafId) {
    window.cancelAnimationFrame(csThermoState.rafId);
    csThermoState.rafId = 0;
  }
  csThermoState.playing = false;
  const btn = document.querySelector("[data-cs-thermo-play]");
  if (btn) {
    btn.classList.remove("is-playing");
    btn.textContent = "▶ 播放锋面";
    btn.setAttribute("aria-pressed", "false");
  }
}

function ensureCsSynopticData(coverage, profiles) {
  if (csSynopticMemo.coverage === coverage && csSynopticMemo.profiles === profiles && csSynopticMemo.data) {
    return csSynopticMemo.data;
  }
  const monthsSet = new Set();
  const offerMonthByRound = new Map();
  const dealsByMonth = new Map();
  for (const o of coverage) {
    const m = String(o.listingDate || o.prospectusDate || "").slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(m)) continue;
    monthsSet.add(m);
    offerMonthByRound.set(o.roundId, m);
    if (!dealsByMonth.has(m)) dealsByMonth.set(m, { totalOffers: 0, csOffers: 0, anchorOffers: 0 });
    const dm = dealsByMonth.get(m);
    dm.totalOffers += 1;
    const hasCs = o.status === "known" && Boolean(o.allocations?.length);
    const hasAnc = Boolean(o.issuerInternationalPlacements?.length || o.managerAdditionalInternationalAllocations?.length || (o.allocations || []).some(a => a.additionalInternationalAllocation || a.additionalInternationalAllocations?.length));
    if (hasCs) dm.csOffers += 1;
    if (hasCs || hasAnc) dm.anchorOffers += 1;
  }
  const months = [...monthsSet].sort();
  const makeEmptyMonthMap = () => new Map(months.map(m => [m, {
    month: m,
    usdByCamp: Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, 0])),
    cntByCamp: Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, 0])),
    leadersByCamp: Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, new Map()])),
  }]));

  const csByMonth = makeEmptyMonthMap();
  const ancDeltaByMonth = makeEmptyMonthMap();
  const profileById = new Map(profiles.map(p => [p.id, p]));
  const allocCampMap = new Map();

  const addEntry = (targetMap, m, camp, usd, leaderName) => {
    const bucket = targetMap.get(m);
    if (!bucket || !(usd > 0)) return;
    bucket.usdByCamp[camp] += usd;
    bucket.cntByCamp[camp] += 1;
    if (leaderName) {
      const lMap = bucket.leadersByCamp[camp];
      lMap.set(leaderName, (lMap.get(leaderName) || 0) + usd);
    }
  };

  for (const p of profiles) {
    const camp = csInferCampBucket(p);
    for (const a of (p.allocations || [])) allocCampMap.set(a.id, { camp, name: p.name });
    for (const d of (p.deals || [])) {
      if (d.status !== "listed") continue;
      const m = offerMonthByRound.get(d.roundId) || String(d.date || "").slice(0, 7);
      const hkd = Number.isFinite(d.cents) && d.cents > 0 ? d.cents / 100 : 0;
      addEntry(csByMonth, m, camp, hkd / CS_HKD_PER_USD, p.name);
    }
  }

  for (const o of coverage) {
    const m = offerMonthByRound.get(o.roundId);
    if (!m) continue;
    for (const a of (o.allocations || [])) {
      const info = allocCampMap.get(a.id);
      const camp = info?.camp || csClassifyTextBlob(a.label || "", `${a.label || ""} ${(a.legalNames || []).join(" ")}`);
      const lead = info?.name || a.label || "";
      const extras = Array.isArray(a.additionalInternationalAllocations) ? a.additionalInternationalAllocations : (a.additionalInternationalAllocation ? [a.additionalInternationalAllocation] : []);
      for (const x of extras) {
        const hkd = Number(x?.amountHkd);
        if (Number.isFinite(hkd) && hkd > 0) addEntry(ancDeltaByMonth, m, camp, hkd / CS_HKD_PER_USD, lead);
      }
    }
    for (const x of (o.managerAdditionalInternationalAllocations || [])) {
      const hkd = Number(x?.amountHkd);
      if (!(Number.isFinite(hkd) && hkd > 0)) continue;
      const pMatch = x.profileId ? profileById.get(x.profileId) : null;
      const label = pMatch?.name || x.displayName || x.legalName || "";
      const camp = pMatch ? csInferCampBucket(pMatch) : csClassifyTextBlob(label, `${label} ${x.legalName || ""}`);
      addEntry(ancDeltaByMonth, m, camp, hkd / CS_HKD_PER_USD, label);
    }
    for (const x of (o.issuerInternationalPlacements || [])) {
      const hkd = Number(x?.amountHkd);
      if (!(Number.isFinite(hkd) && hkd > 0)) continue;
      const rawLbl = String(x.displayName || x.legalName || "").trim();
      const cleanLead = rawLbl.replace(/（.*?）|\(.*?\)/g, "").trim() || rawLbl;
      const camp = csClassifyTextBlob(rawLbl, rawLbl);
      addEntry(ancDeltaByMonth, m, camp, hkd / CS_HKD_PER_USD, cleanLead);
    }
  }

  const buildSeries = (isRolling, withAnc) => months.map((m, idx) => {
    const sliceIdxs = isRolling ? [Math.max(0, idx - 2), idx] : [idx, idx];
    const usdByCamp = Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, 0]));
    const cntByCamp = Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, 0]));
    const leaderMerge = Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, new Map()]));
    let csOffers = 0;
    let totalOffers = 0;
    let anchorUsd = 0;
    for (let j = sliceIdxs[0]; j <= sliceIdxs[1]; j++) {
      const mj = months[j];
      const bCs = csByMonth.get(mj);
      const bAn = ancDeltaByMonth.get(mj);
      const dm = dealsByMonth.get(mj);
      if (dm) {
        csOffers += withAnc ? dm.anchorOffers : dm.csOffers;
        totalOffers += dm.totalOffers;
      }
      for (const c of CS_SYNOPTIC_CAMPS) {
        usdByCamp[c.key] += bCs.usdByCamp[c.key] + (withAnc ? bAn.usdByCamp[c.key] : 0);
        cntByCamp[c.key] += bCs.cntByCamp[c.key] + (withAnc ? bAn.cntByCamp[c.key] : 0);
        if (withAnc) anchorUsd += bAn.usdByCamp[c.key];
        for (const [nm, val] of bCs.leadersByCamp[c.key]) {
          leaderMerge[c.key].set(nm, (leaderMerge[c.key].get(nm) || 0) + val);
        }
        if (withAnc) {
          for (const [nm, val] of bAn.leadersByCamp[c.key]) {
            leaderMerge[c.key].set(nm, (leaderMerge[c.key].get(nm) || 0) + val);
          }
        }
      }
    }
    const totalUsd = CS_SYNOPTIC_CAMPS.reduce((s, c) => s + usdByCamp[c.key], 0);
    const totalCnt = CS_SYNOPTIC_CAMPS.reduce((s, c) => s + cntByCamp[c.key], 0);
    const topLeaderByCamp = {};
    for (const c of CS_SYNOPTIC_CAMPS) {
      const sorted = [...leaderMerge[c.key].entries()].sort((a, b) => b[1] - a[1]);
      topLeaderByCamp[c.key] = sorted[0]?.[0] || "—";
    }
    const startM = months[sliceIdxs[0]];
    const label = isRolling && startM !== m ? `${startM.slice(5)}–${m.slice(5)}月滚动` : `${m}`;
    return {
      idx,
      month: m,
      shortMonth: `${Number(m.slice(5))}月`,
      label,
      csOffers,
      totalOffers,
      totalUsd,
      anchorUsd,
      totalCnt,
      usdByCamp,
      cntByCamp,
      usdPct: Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, totalUsd > 0 ? (usdByCamp[c.key] / totalUsd) * 100 : 0])),
      cntPct: Object.fromEntries(CS_SYNOPTIC_CAMPS.map(c => [c.key, totalCnt > 0 ? (cntByCamp[c.key] / totalCnt) * 100 : 0])),
      topLeaderByCamp,
    };
  });

  const data = {
    months,
    csOnly: { rolling3m: buildSeries(true, false), monthly: buildSeries(false, false) },
    withAnchors: { rolling3m: buildSeries(true, true), monthly: buildSeries(false, true) },
  };
  csSynopticMemo = { coverage, profiles, data };
  return data;
}

function getActiveCsSynopticSeries(synData = csSynopticMemo.data) {
  if (!synData) return [];
  const pack = csThermoState.includeAnchors ? synData.withAnchors : synData.csOnly;
  return csThermoState.mode === "rolling3m" ? pack.rolling3m : pack.monthly;
}

function updateCsSynopticFrame(nextIdx, synData = csSynopticMemo.data) {
  if (!synData || !synData.months.length) return;
  const series = getActiveCsSynopticSeries(synData);
  const n = series.length;
  const idx = Math.max(0, Math.min(n - 1, Number.isFinite(nextIdx) ? nextIdx : n - 1));
  csThermoState.idx = idx;
  const frame = series[idx];
  const baseFrame = series[0];
  const isUsd = csThermoState.metric === "usd";
  const pctMap = isUsd ? frame.usdPct : frame.cntPct;
  const basePctMap = isUsd ? baseFrame.usdPct : baseFrame.cntPct;

  const root = document.getElementById("csThermometer");
  if (!root) return;
  const slider = root.querySelector("#csSynopticSlider");
  if (slider && Number(slider.value) !== idx) slider.value = String(idx);

  const cursor = root.querySelector("#csSynopticCursor");
  if (cursor) cursor.setAttribute("transform", `translate(${csSynopticXAt(idx, n).toFixed(1)},0)`);

  root.querySelectorAll("[data-cs-syn-tick],[data-cs-vol-bar]").forEach(el => {
    const t = Number(el.dataset.csSynTick ?? el.dataset.csVolBar);
    el.classList.toggle("is-current", t === idx);
  });

  const pillEl = root.querySelector("[data-cs-syn-period]");
  if (pillEl) pillEl.textContent = frame.label;
  const statEl = root.querySelector("[data-cs-syn-stat]");
  if (statEl) {
    const coolShare = CS_SYNOPTIC_CAMPS.filter(c => c.zone === "cool").reduce((s, c) => s + (pctMap[c.key] || 0), 0).toFixed(1);
    const warmShare = CS_SYNOPTIC_CAMPS.filter(c => c.zone === "warm").reduce((s, c) => s + (pctMap[c.key] || 0), 0).toFixed(1);
    const ancHint = csThermoState.includeAnchors && frame.anchorUsd > 0 ? `（含锚定国配 ${formatCsUsd(frame.anchorUsd)}）` : "";
    statEl.textContent = `${frame.csOffers} 宗项目 · ${formatCsUsd(frame.totalUsd)}${ancHint} · 外资/对冲/PE ${coolShare}% vs 公募险资/产业国资/家族 ${warmShare}%`;
  }

  for (const c of CS_SYNOPTIC_CAMPS) {
    const pct = pctMap[c.key] || 0;
    const delta = pct - (basePctMap[c.key] || 0);
    const seg = root.querySelector(`[data-cs-live-seg="${c.key}"]`);
    if (seg) {
      seg.style.width = `${Math.max(0, pct).toFixed(2)}%`;
      seg.textContent = pct >= 8 ? `${c.short} ${pct.toFixed(0)}%` : pct >= 4 ? `${pct.toFixed(0)}%` : "";
      seg.title = `${c.label}：${pct.toFixed(1)}%（${formatCsUsd(frame.usdByCamp[c.key])} · ${frame.cntByCamp[c.key]} 笔）`;
    }
    const valEl = root.querySelector(`[data-cs-card-pct="${c.key}"]`);
    if (valEl) valEl.textContent = `${pct.toFixed(1)}%`;
    const deltaEl = root.querySelector(`[data-cs-card-delta="${c.key}"]`);
    if (deltaEl) {
      if (idx === 0 || Math.abs(delta) < 0.15) {
        deltaEl.textContent = idx === 0 ? "基准期" : "持平";
        deltaEl.className = "cs-synoptic-delta is-flat";
      } else {
        const up = delta > 0;
        deltaEl.textContent = `${up ? "▲+" : "▼"}${delta.toFixed(1)}pp`;
        deltaEl.className = `cs-synoptic-delta ${up ? "is-warm" : "is-cool"}`;
      }
    }
    const subEl = root.querySelector(`[data-cs-card-sub="${c.key}"]`);
    if (subEl) {
      const volTxt = isUsd ? formatCsUsd(frame.usdByCamp[c.key]) : `${frame.cntByCamp[c.key]} 笔`;
      const leader = frame.topLeaderByCamp[c.key];
      subEl.textContent = `${volTxt}${leader && leader !== "—" ? ` · ${leader}` : ""}`;
    }
  }
}

function renderCsSynopticThermometer(thermoEl, coverage, profiles, isHidden) {
  if (!thermoEl) return;
  if (isHidden || !coverage.length) {
    stopCsSynopticPlay();
    thermoEl.hidden = true;
    return;
  }
  thermoEl.hidden = false;
  const synData = ensureCsSynopticData(coverage, profiles);
  const series = getActiveCsSynopticSeries(synData);
  const n = series.length;
  if (!n) { thermoEl.hidden = true; return; }
  if (csThermoState.idx < 0 || csThermoState.idx >= n) csThermoState.idx = n - 1;

  const activeArch = state.csArchetype || "all";
  const sig = `${coverage.length}|${csThermoState.mode}|${csThermoState.metric}|${csThermoState.includeAnchors ? 1 : 0}|${csThermoState.collapsed ? 1 : 0}|${activeArch}`;
  if (sig === csThermoState.lastSig && thermoEl.children.length > 0) {
    updateCsSynopticFrame(csThermoState.idx, synData);
    return;
  }
  csThermoState.lastSig = sig;
  thermoEl.classList.toggle("is-collapsed", csThermoState.collapsed);

  const { W, H, padL, padR, topY, bandH, volTop, volH } = CS_SYNOPTIC_GEOM;
  const plotLeft = padL, plotRight = W - padR, plotW = plotRight - plotLeft;
  const xEdge = i => i === 0 ? plotLeft : i === n - 1 ? plotRight : csSynopticXAt(i, n);
  const isUsd = csThermoState.metric === "usd";

  const yStacks = series.map(f => {
    const pMap = isUsd ? f.usdPct : f.cntPct;
    let acc = 0;
    const bounds = {};
    for (const c of CS_SYNOPTIC_CAMPS) {
      const y0 = topY + (acc / 100) * bandH;
      acc += pMap[c.key] || 0;
      const y1 = topY + (Math.min(100, acc) / 100) * bandH;
      bounds[c.key] = [y0, y1];
    }
    return bounds;
  });

  const campGrads = [
    ["sovereign", "#0c2340", "#163a5f"],
    ["international", "#1d4e89", "#2b6cb0"],
    ["hedge_fund", "#0f766e", "#149187"],
    ["pe_vc", "#3b6998", "#5182b3"],
    ["multi_am", "#5b7c8d", "#7395a7"],
    ["public_fund", "#c97a16", "#df942b"],
    ["strategic", "#b53d2a", "#ce533e"],
    ["hk_family", "#7c4d79", "#966393"],
  ];
  const defsHtml = `<defs>
    <clipPath id="csSynPlotClip"><rect x="${plotLeft}" y="${topY}" width="${plotW}" height="${bandH}" rx="4" /></clipPath>
    ${campGrads.map(([k, c0, c1]) => `<linearGradient id="csGrad-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c0}" stop-opacity="0.96"/><stop offset="100%" stop-color="${c1}" stop-opacity="0.90"/></linearGradient>`).join("")}
  </defs>`;

  const bandPaths = CS_SYNOPTIC_CAMPS.map(c => {
    let dTop = `M ${xEdge(0).toFixed(1)} ${yStacks[0][c.key][0].toFixed(1)}`;
    for (let i = 1; i < n; i++) {
      const x0 = xEdge(i - 1), x1 = xEdge(i), xm = (x0 + x1) / 2;
      const y0 = yStacks[i - 1][c.key][0], y1 = yStacks[i][c.key][0];
      dTop += ` C ${xm.toFixed(1)} ${y0.toFixed(1)}, ${xm.toFixed(1)} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    let dBot = ` L ${xEdge(n - 1).toFixed(1)} ${yStacks[n - 1][c.key][1].toFixed(1)}`;
    for (let i = n - 2; i >= 0; i--) {
      const x1 = xEdge(i + 1), x0 = xEdge(i), xm = (x0 + x1) / 2;
      const y1 = yStacks[i + 1][c.key][1], y0 = yStacks[i][c.key][1];
      dBot += ` C ${xm.toFixed(1)} ${y1.toFixed(1)}, ${xm.toFixed(1)} ${y0.toFixed(1)}, ${x0.toFixed(1)} ${y0.toFixed(1)}`;
    }
    dBot += " Z";
    const isMatch = activeArch === "all" || activeArch === c.key || (activeArch === "asset_mgmt" && ["hedge_fund", "pe_vc", "multi_am"].includes(c.key));
    const dimmed = !isMatch ? ' style="opacity:0.26"' : "";
    return `<path class="cs-synoptic-band" data-cs-archetype="${c.key}" d="${dTop}${dBot}" fill="url(#csGrad-${c.key})" stroke="rgba(255,255,255,0.22)" stroke-width="0.5"${dimmed}><title>${escapeHtml(c.label)}（点击筛选此类机构）</title></path>`;
  }).join("");

  // Weather-forecast cold/warm front contour between Offshore/Alt (multi_am bottom) & Onshore/Strategic
  let isoPath = `M ${xEdge(0).toFixed(1)} ${yStacks[0].multi_am[1].toFixed(1)}`;
  for (let i = 1; i < n; i++) {
    const x0 = xEdge(i - 1), x1 = xEdge(i), xm = (x0 + x1) / 2;
    const y0 = yStacks[i - 1].multi_am[1], y1 = yStacks[i].multi_am[1];
    isoPath += ` C ${xm.toFixed(1)} ${y0.toFixed(1)}, ${xm.toFixed(1)} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }

  const maxVol = Math.max(1, ...series.map(f => isUsd ? f.totalUsd : f.totalCnt));
  const colW = plotW / Math.max(1, n);
  const barW = Math.min(26, Math.max(9, colW * 0.56));
  const volBars = series.map((f, i) => {
    const v = isUsd ? f.totalUsd : f.totalCnt;
    const bh = Math.max(2.5, (v / maxVol) * volH);
    const x = csSynopticXAt(i, n) - barW / 2;
    const y = volTop + (volH - bh);
    return `<rect class="cs-synoptic-vol-bar${i === csThermoState.idx ? " is-current" : ""}" data-cs-vol-bar="${i}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" />`;
  }).join("");

  const yAxisTicks = [0, 50, 100].map(pct => {
    const y = topY + (pct / 100) * bandH;
    return `<text x="${padL - 8}" y="${(y + 3.2).toFixed(1)}" text-anchor="end" font-size="9.5" font-family="var(--font-mono)" fill="#64748b">${100 - pct}%</text>`;
  }).join("");

  const initX = csSynopticXAt(csThermoState.idx, n).toFixed(1);
  thermoEl.innerHTML = `
    <div class="cs-synoptic-topbar">
      <div class="cs-synoptic-title-group">
        <h3>基石与锚定资金冷暖锋面</h3>
        <span class="cs-synoptic-kicker">Synoptic Capital Front · 穿透实质 8 类机构气象图</span>
      </div>
      <div class="cs-synoptic-controls">
        <div class="cs-synoptic-seg-group" role="group" aria-label="配售范围口径">
          <button type="button" class="cs-synoptic-seg-btn${!csThermoState.includeAnchors ? " is-active" : ""}" data-cs-thermo-anchor="0" title="仅统计具禁售期之基石配售">仅基石锁仓</button>
          <button type="button" class="cs-synoptic-seg-btn${csThermoState.includeAnchors ? " is-active" : ""}" data-cs-thermo-anchor="1" title="纳入配发公告另列之锚定及关连/现有股东国际配售获配">含锚定国配</button>
        </div>
        <div class="cs-synoptic-seg-group" role="group" aria-label="时间窗口口径">
          <button type="button" class="cs-synoptic-seg-btn${csThermoState.mode === "rolling3m" ? " is-active" : ""}" data-cs-thermo-mode="rolling3m">近3月滚动锋面</button>
          <button type="button" class="cs-synoptic-seg-btn${csThermoState.mode === "monthly" ? " is-active" : ""}" data-cs-thermo-mode="monthly">单月截面</button>
        </div>
        <div class="cs-synoptic-seg-group" role="group" aria-label="权重口径">
          <button type="button" class="cs-synoptic-seg-btn${csThermoState.metric === "usd" ? " is-active" : ""}" data-cs-thermo-metric="usd">按金额 USD</button>
          <button type="button" class="cs-synoptic-seg-btn${csThermoState.metric === "count" ? " is-active" : ""}" data-cs-thermo-metric="count">按出手笔数</button>
        </div>
        <button type="button" class="tx-lanes-toggle-btn" data-cs-thermo-collapse aria-expanded="${!csThermoState.collapsed}">${csThermoState.collapsed ? "展开气象图 ▾" : "收起 ▴"}</button>
      </div>
    </div>
    <div class="cs-synoptic-body">
      <div class="cs-synoptic-stage">
        <svg class="cs-synoptic-svg" id="csSynopticSvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2026年港股新股基石及锚定投资者8类资金构成月度迁移锋面图">
          ${defsHtml}
          ${yAxisTicks}
          <g clip-path="url(#csSynPlotClip)">
            ${bandPaths}
            <path d="${isoPath}" fill="none" stroke="rgba(15,23,42,0.22)" stroke-width="2.6" pointer-events="none" />
            <path d="${isoPath}" fill="none" stroke="#ffffff" stroke-width="1.35" stroke-dasharray="5 3" pointer-events="none" />
          </g>
          <rect x="${plotLeft}" y="${topY}" width="${plotW}" height="${bandH}" rx="4" fill="none" stroke="rgba(15,23,42,0.12)" stroke-width="0.8" pointer-events="none" />
          <line x1="${plotLeft}" y1="${volTop + volH}" x2="${plotRight}" y2="${volTop + volH}" stroke="#e2e8f0" stroke-width="0.9" />
          <text x="${padL - 8}" y="${volTop + 14}" text-anchor="end" font-size="9" font-weight="600" fill="#64748b">量能</text>
          ${volBars}
          <g id="csSynopticCursor" class="cs-synoptic-cursor" transform="translate(${initX},0)">
            <line class="cs-synoptic-cursor-line" x1="0" y1="${topY - 2}" x2="0" y2="${volTop + volH}" />
            <circle class="cs-synoptic-cursor-cap" cx="0" cy="${topY}" r="3.4" />
            <circle class="cs-synoptic-cursor-cap" cx="0" cy="${volTop + volH}" r="2.6" />
          </g>
        </svg>
      </div>
      <div class="cs-synoptic-scrubber-bar">
        <button type="button" class="cs-synoptic-play-btn${csThermoState.playing ? " is-playing" : ""}" data-cs-thermo-play aria-pressed="${csThermoState.playing}">${csThermoState.playing ? "⏸ 暂停" : "▶ 播放锋面"}</button>
        <div class="cs-synoptic-slider-wrap">
          <input type="range" class="cs-synoptic-slider" id="csSynopticSlider" min="0" max="${n - 1}" step="1" value="${csThermoState.idx}" aria-label="拖动查看各月基石资金结构迁移" />
          <div class="cs-synoptic-ticks">${series.map((f, i) => `<span data-cs-syn-tick="${i}" class="${i === csThermoState.idx ? "is-current" : ""}">${escapeHtml(f.shortMonth)}</span>`).join("")}</div>
        </div>
        <div class="cs-synoptic-readout">
          <span class="cs-synoptic-period-pill" data-cs-syn-period></span>
          <span class="cs-synoptic-window-stat" data-cs-syn-stat></span>
        </div>
      </div>
      <div class="cs-thermo-live-bar" role="group" aria-label="当期资金构成温度计">
        ${CS_SYNOPTIC_CAMPS.map(c => `<button type="button" class="cs-thermo-live-seg cs-camp-${c.key}${activeArch === c.key ? " is-active" : ""}" data-cs-live-seg="${c.key}" data-cs-archetype="${c.key}"></button>`).join("")}
      </div>
      <div class="cs-synoptic-cards">
        ${CS_SYNOPTIC_CAMPS.map(c => `<button type="button" class="cs-synoptic-card${activeArch === c.key ? " is-active" : ""}" data-cs-archetype="${c.key}">
          <div class="cs-synoptic-card-top"><i class="cs-synoptic-swatch cs-camp-${c.key}"></i><span>${escapeHtml(c.label)}</span></div>
          <div class="cs-synoptic-card-val"><strong data-cs-card-pct="${c.key}">0.0%</strong><span class="cs-synoptic-delta is-flat" data-cs-card-delta="${c.key}">基准期</span></div>
          <div class="cs-synoptic-card-sub" data-cs-card-sub="${c.key}">—</div>
        </button>`).join("")}
      </div>
    </div>
  `;
  updateCsSynopticFrame(csThermoState.idx, synData);
}

function renderCornerstones() {
  const listWrap = document.getElementById("cornerstoneListWrap");
  const profilePane = document.getElementById("cornerstoneProfilePane");
  if (!listWrap || !profilePane) return;
  renderedViewSig.cornerstones = computeViewSig("cornerstones");
  const cache = ensureCornerstoneCache();
  const all = cache.profiles;
  const bankIndex = cache.bankIndex;
  const coverage = cache.coverage;
  const offerMetaByRound = cache.offerMetaByRound;
  const today = csTodayHkt();
  if (state.view === "cornerstones") ensureCornerstoneQuotesLoaded();

  const known = coverage.filter((o) => o.status === "known").length;
  const none = coverage.filter((o) => o.status === "confirmed_zero").length;
  const q = normalizeSearchText(state.csQuery || "");
  const searchEl = document.getElementById("csSearch");
  if (searchEl && searchEl.value !== state.csQuery) searchEl.value = state.csQuery;
  const sortEl = document.getElementById("csSortSelect");
  if (sortEl && sortEl.value !== (state.csSort || "total")) sortEl.value = state.csSort || "total";

  const metaEl = document.getElementById("csCoverageMeta");
  if (metaEl) {
    metaEl.textContent = `覆盖 ${coverage.length} 宗新股（有基石 ${known} 宗 · 无基石 ${none} 宗）· 回报按各笔适用的禁售期限封顶 · 汇率 US$1=HK$${CS_HKD_PER_USD.toFixed(2)}`;
  }

  // Compute market-wide ticket distribution & lockup-capped return summary
  const insightEl = document.getElementById("csInsightStrip");
  const thermoEl = document.getElementById("csThermometer");
  const activeProfileForThermo = state.csId ? all.find((p) => cornerstoneProfileMatch(p, state.csId)) : null;
  renderCsSynopticThermometer(thermoEl, coverage, all, Boolean(activeProfileForThermo));
  if (insightEl) {
    const multiCount = all.filter((p) => (p.deals?.length || 0) >= 2).length;
    const allDealUsd = [];
    for (const o of coverage) {
      if (o.status !== "known") continue;
      for (const a of o.allocations || []) {
        const hkd = Number(a.amountHkd);
        if (Number.isFinite(hkd) && hkd > 0) allDealUsd.push(hkd / CS_HKD_PER_USD);
      }
    }
    allDealUsd.sort((a, b) => a - b);
    const mktMedUsd = p0Quantile(allDealUsd, 0.5);
    const mktP25Usd = p0Quantile(allDealUsd, 0.25);
    const mktP75Usd = p0Quantile(allDealUsd, 0.75);

    let mktCostHkd = 0;
    let mktPnlHkd = 0;
    let unlockedOffers = 0;
    let lockedOffers = 0;
    let pricedOffers = 0;
    for (const o of coverage) {
      if (o.status !== "known" || !o.allocations?.length) continue;
      const meta = offerMetaByRound.get(o.roundId);
      if (meta?.tranchesByAllocation) {
        const t = csTrancheReturn(meta, o.allocations.map(a=>a.id), today);
        if (t.unlocked) unlockedOffers += 1;
        else lockedOffers += 1;
        if (t.state === "ready") {
          mktPnlHkd += t.pnlHkd;
          mktCostHkd += t.costHkd;
          pricedOffers += 1;
        }
        continue;
      }
      const isUnlocked = Boolean(meta?.lockupEndDate && today >= meta.lockupEndDate);
      if (isUnlocked) unlockedOffers += 1;
      else lockedOffers += 1;
      const quote = csQuoteStore.get(o.roundId);
      if (meta?.offerPriceHkd > 0 && quote?.status === "ready" && Number.isFinite(quote.closeHkd)) {
        const offerHkd = o.allocations.reduce((s, a) => s + Number(a.amountHkd || 0), 0);
        if (offerHkd > 0) {
          mktCostHkd += offerHkd;
          mktPnlHkd += offerHkd * ((quote.closeHkd - meta.offerPriceHkd) / meta.offerPriceHkd);
          pricedOffers += 1;
        }
      }
    }
    const mktRetPct = mktCostHkd > 0 ? (mktPnlHkd / mktCostHkd) * 100 : null;
    const mktPnlUsd = mktCostHkd > 0 ? mktPnlHkd / CS_HKD_PER_USD : null;
    const spSet = new Map();
    for (const p of all) {
      for (const sp of p.coSponsors || []) if (sp.sponsorId) spSet.set(sp.sponsorId, sp.name);
    }
    const retValHtml = mktRetPct != null
      ? `<strong class="stat-val col-num cs-stat-ret ${csReturnToneClass(mktRetPct)}">${formatCsPct(mktRetPct)} <small class="cs-stat-pnl">(${formatCsUsdSigned(mktPnlUsd)})</small></strong>`
      : `<strong class="stat-val col-num">行情同步中…</strong>`;
    insightEl.innerHTML = `
      <div class="stat-cell"><span class="stat-label">基石与机构主体</span><strong class="stat-val col-num">${all.length} 组</strong><small class="stat-sub">多单活跃机构 ${multiCount} 家 · 覆盖 ${known} 宗有基石新股</small></div>
      <div class="stat-cell"><span class="stat-label">全市场单笔 Ticket 中位</span><strong class="stat-val col-num">${mktMedUsd ? formatCsUsd(mktMedUsd) : "—"}</strong><small class="stat-sub">${mktP25Usd && mktP75Usd ? `四分位 ${formatCsUsd(mktP25Usd)} – ${formatCsUsd(mktP75Usd)}（共 ${allDealUsd.length} 笔）` : "按各笔最终获配折算美金"}</small></div>
      <div class="stat-cell"><span class="stat-label">已计价样本回报（解禁封顶）</span>${retValHtml}<small class="stat-sub">已计价 ${pricedOffers} / ${unlockedOffers + lockedOffers} 宗 · 已到解禁 ${unlockedOffers} 宗 · 禁售跟踪 ${lockedOffers} 宗</small></div>
      <div class="stat-cell"><span class="stat-label">联动承销投行网络</span><strong class="stat-val col-num">${spSet.size} 家保荐机构</strong><small class="stat-sub">${[...spSet.values()].slice(0, 5).join(" · ")}</small></div>
    `;
  }

  // Sync toolbar controls
  document.querySelectorAll("[data-cs-archetype]").forEach((btn) => {
    const active = btn.dataset.csArchetype === (state.csArchetype || "all");
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-cs-scope]").forEach((btn) => {
    const active = btn.dataset.csScope === (state.csScope || "all");
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const activeProfile = state.csId ? all.find((p) => cornerstoneProfileMatch(p, state.csId)) : null;
  const toolbar = document.getElementById("csToolbar");

  if (activeProfile) {
    if (toolbar) toolbar.hidden = true;
    listWrap.hidden = true;
    profilePane.hidden = false;
    const tm = csProfileTicketMetrics(activeProfile);
    const rm = csProfileReturnMetrics(activeProfile, offerMetaByRound, today);
    const spvNames = activeProfile.signatories.map((s) => s.name).filter((n) => n && n !== activeProfile.name);
    const csFrom = p0FromUrlInfo();
    const csOriginLabel = csFrom && csFrom.view !== "cornerstones"
      ? ({ dossiers: "新股档案", pausedOfferings: "发售搁置", fees: "新股与费用", directory: "项目总录", tracker: "监管节奏", sponsorLeaderboard: "保荐人龙虎榜", sponsorPk: "保荐人擂台", precedents: "交易与重组" }[csFrom.view] || "")
      : "";
    const archBadgeText = csDisplayArchetypeLabel(activeProfile);
    const spvHeaderHtml = !spvNames.length
      ? ""
      : spvNames.length <= 2
        ? `<p class="cs-spv-nest">披露签约载体：${escapeHtml(spvNames.join(" · "))}</p>`
        : `<details class="cs-spv-fold"><summary>披露法律签约载体与基金（共 ${spvNames.length} 个）▾</summary><p class="cs-spv-nest">${escapeHtml(spvNames.join(" · "))}</p></details>`;

    // Channel breakdown pills (preserving 100% of Sight's cornerstoneBrandProof buckets & sub-accounts)
    const verifiedAllocs = (activeProfile.allocations || [])
      .map((a) => ({ a, v: cornerstoneBrandProof(a) }))
      .filter((x) => x.v && x.v.entity === activeProfile.entity?.id);
    const verifiedByRound = new Map();
    const channelTotalsHkd = new Map();
    for (const item of verifiedAllocs) {
      const b = item.v.bucket;
      channelTotalsHkd.set(b, (channelTotalsHkd.get(b) || 0) + Number(item.a.amountHkd || 0));
      const dMatch = activeProfile.deals.find((d) => item.a.id.startsWith(`${d.roundId}:`));
      if (dMatch) {
        if (!verifiedByRound.has(dMatch.roundId)) verifiedByRound.set(dMatch.roundId, []);
        verifiedByRound.get(dMatch.roundId).push(item);
      }
    }
    const channelOrder = ["直接认购", "自有资金", "全资投资载体", "基金控制载体", "Global Opportunities Fund II", "大中华成长基金", "集团控制载体", "管理基金", "储备管理机构", "独立专户", "合计披露"];
    const activeChannels = channelOrder.filter((k) => channelTotalsHkd.has(k));
    const selectedChannel = activeChannels.includes(state.csChannel) ? state.csChannel : "all";

    const channelBarHtml = activeChannels.length > 0
      ? `<div class="cs-channel-bar" role="tablist" aria-label="按获配渠道筛选">
          <button type="button" class="cs-channel-pill${selectedChannel === "all" ? " is-active" : ""}" data-cs-channel="all">全部渠道 · ${activeProfile.deals.length} 宗</button>
          ${activeChannels.map((ch) => {
            const chUsd = (channelTotalsHkd.get(ch) || 0) / CS_HKD_PER_USD;
            return `<button type="button" class="cs-channel-pill${selectedChannel === ch ? " is-active" : ""}" data-cs-channel="${escapeHtml(ch)}">${escapeHtml(ch)} · ${formatCsUsd(chUsd)}</button>`;
          }).join("")}
        </div>`
      : "";

    const visibleDeals = selectedChannel === "all"
      ? activeProfile.deals
      : activeProfile.deals.filter((d) => (verifiedByRound.get(d.roundId) || []).some((x) => x.v.bucket === selectedChannel));

    const portfolioRowsHtml = visibleDeals.map((deal) => {
      const { hkd, usd } = csDealAmounts(activeProfile, deal);
      const ret = csDealReturnInfo(activeProfile, deal, offerMetaByRound, today);
      const roundVer = verifiedByRound.get(deal.roundId) || [];
      const matchingVer = selectedChannel === "all" ? roundVer : roundVer.filter((x) => x.v.bucket === selectedChannel);

      let channelCellHtml = "";
      let sourceCellHtml = "";
      if (matchingVer.length) {
        channelCellHtml = matchingVer.map(({ a, v }) => {
          const accts = v.accounts?.length
            ? `<details class="cs-acct-fold"><summary>披露基金及账户 (${v.accounts.length}) ▾</summary><ul>${v.accounts.map((acc) => `<li>${escapeHtml(acc)}</li>`).join("")}${v.otherMandates ? "<li>其他集合基金、独立账户及委托</li>" : ""}</ul></details>`
            : "";
          return `<div class="cs-chan-block"><span class="cs-chan-tag">${escapeHtml(v.bucket)}</span> <span class="cs-chan-detail">${escapeHtml(v.detail)}</span>${accts}</div>`;
        }).join("");
        const uniqSources = [];
        const seenS = new Set();
        for (const { a, v } of matchingVer) {
          if (a.source && !seenS.has(a.source)) { seenS.add(a.source); uniqSources.push(feeRosterSource(a.source, "配发结果 ↗")); }
          if (v.source && !seenS.has(v.source)) { seenS.add(v.source); uniqSources.push(feeRosterSource(v.source, "认购架构 ↗")); }
        }
        sourceCellHtml = uniqSources.join(" ");
      } else {
        const allocMatch = (activeProfile.allocations || []).filter((a) => a.id.startsWith(`${deal.roundId}:`));
        const labelTxt = allocMatch.length ? allocMatch.map((a) => a.label).join(" / ") : deal.roleTag;
        channelCellHtml = `<span class="cs-chan-detail">${escapeHtml(labelTxt || "基石获配")}</span>${deal.ratioText ? `<small>${escapeHtml(deal.ratioText)}</small>` : ""}`;
        const firstSrc = allocMatch[0]?.source || activeProfile.sources?.[0]?.url || "";
        sourceCellHtml = firstSrc ? feeRosterSource(firstSrc, "原件 ↗") : "—";
      }

      channelCellHtml += renderCornerstoneAdditionalPlacing(activeProfile.allocations, deal.roundId, activeProfile.id, cache.coverageOfferByRound.get(deal.roundId)?.managerAdditionalInternationalAllocations);

      const lockupSrc = cache.offerMetaByRound.get(deal.roundId)?.tranchesByAllocation && activeProfile.allocations
        ?.find(a => a.id.startsWith(`${deal.roundId}:cornerstone:`) && a.lockupDateSourceUrl)?.lockupDateSourceUrl;
      if (lockupSrc) sourceCellHtml += feeRosterSource(lockupSrc, "禁售条款 ↗");

      const ticketMain = usd ? formatCsUsd(usd) : deal.commitmentText;
      const ticketSub = hkd ? `${formatChineseUnitAmount(hkd, "HKD")}${deal.ratioText ? ` · ${deal.ratioText}` : ""}` : (deal.rawCommitment || "");

      let priceTrackHtml = "";
      let retCellHtml = "";
      if (deal.status !== "listed") {
        priceTrackHtml = `<span class="deal-status-pill is-paused">${escapeHtml(deal.statusLabel)}</span><small>招股未交割 · 无二级市场交投</small>`;
        retCellHtml = `<span class="cs-ret-muted">搁置未上市</span>`;
      } else {
        const lockBadge = !ret.lockupEndDate
          ? '<span class="cs-lock-tag">禁售日期待补</span>'
          : ret.distinctLockups?.length > 1
          ? `<span class="cs-lock-tag">分批解禁 · ${ret.splitDetails ? ret.splitDetails.map(x => `${escapeHtml(x.date)} ${escapeHtml(offeringNumber(x.quantity))} 股`).join("／") : ret.distinctLockups.map(escapeHtml).join("／")}</span>`
          : ret.unlocked
          ? `<span class="cs-lock-tag is-unlocked">已解禁封顶 · ${escapeHtml(ret.lockupEndDate)}</span>`
          : `<span class="cs-lock-tag is-locked">禁售中 · ${escapeHtml(ret.lockupEndDate)} ${(ret.lockupDisclosed || cache.offerMetaByRound.get(deal.roundId)?.lockupDisclosed) ? "解禁" : "预计解禁"}</span>`;
        if (ret.state === "ready") {
          const ca = ret.capitalAction;
          const closeLabel = ca
            ? `<small>${ca.oldShares} 股变 ${ca.newShares} 股 · ${ret.distinctLockups?.length > 1 ? '每原股加权市值' : '每原股市值'} HK$${offeringNumber(ret.closeHkd, 2)}</small>`
            : ret.distinctLockups?.length > 1 ? ' <small>加权</small>' : '';
          if (ca) sourceCellHtml += feeRosterSource(ca.actionSource, "股本变动 ↗") + feeRosterSource(ca.priceSource, "收盘原件 ↗");
          priceTrackHtml = `<div class="cs-px-line col-num">HK$${offeringNumber(ret.offerPriceHkd, 2)} → <strong>HK$${offeringNumber(ca ? ca.rawCloseHkd : ret.closeHkd, 2)}</strong>${closeLabel}</div>${lockBadge}`;
          retCellHtml = `<span class="cs-ret-badge col-num ${csReturnToneClass(ret.retPct)}">${formatCsPct(ret.retPct)}</span>${ret.pnlUsd != null ? `<small class="col-num cs-pnl-sub ${csReturnToneClass(ret.retPct)}">${formatCsUsdSigned(ret.pnlUsd)}</small>` : ""}`;
        } else if (ret.state === "loading") {
          priceTrackHtml = `${ret.offerPriceHkd ? `<div class="cs-px-line col-num">发售价 HK$${offeringNumber(ret.offerPriceHkd, 2)}</div>` : ""}${lockBadge}`;
          retCellHtml = `<span class="cs-ret-muted">行情同步中…</span>`;
        } else {
          priceTrackHtml = `${ret.offerPriceHkd ? `<div class="cs-px-line col-num">发售价 HK$${offeringNumber(ret.offerPriceHkd, 2)}</div>` : ""}${lockBadge}`;
          retCellHtml = `<span class="cs-ret-muted">待同步</span>`;
        }
      }

      return `<tr class="cs-deal-row" data-cs-deal-round="${escapeHtml(deal.roundId)}" tabindex="0" role="button">
        <th scope="row">
          <div class="cs-deal-title-line"><strong>${escapeHtml(deal.issuer)}</strong> <span class="mono-code">${escapeHtml(deal.code)}.HK</span></div>
          <small class="col-num">${deal.status === "listed" ? `挂牌 ${escapeHtml(deal.date)}` : `公告 ${escapeHtml(deal.date)}`}</small>
        </th>
        <td class="cs-chan-td">${channelCellHtml}</td>
        <td class="col-num cs-ticket-td"><strong>${escapeHtml(ticketMain)}</strong><small>${escapeHtml(ticketSub)}</small></td>
        <td class="cs-lockup-td">${priceTrackHtml}</td>
        <td class="col-num cs-ret-td">${retCellHtml}</td>
        <td class="cs-src-td">${sourceCellHtml}</td>
      </tr>`;
    }).join("");

    const kpiTotalMain = tm.totalUsd ? formatCsUsd(tm.totalUsd) : activeProfile.commitmentText;
    const kpiTotalSub = tm.totalHkd ? `${formatChineseUnitAmount(tm.totalHkd, "HKD")} · 共 ${activeProfile.deals.length} 宗项目` : `共 ${activeProfile.deals.length} 宗项目`;
    const kpiTicketMain = tm.medianUsd ? (tm.n >= 2 ? `中位 ${formatCsUsd(tm.medianUsd)}` : formatCsUsd(tm.medianUsd)) : "—";
    const kpiTicketSub = tm.n >= 2
      ? `下限 ${formatCsUsd(tm.minUsd)} · 上限 ${formatCsUsd(tm.maxUsd)}`
      : "单笔基石配置规模";
    const kpiRetMain = rm.state === "ready"
      ? `<strong class="stat-val col-num cs-stat-ret ${csReturnToneClass(rm.cumRetPct)}">${formatCsPct(rm.cumRetPct)}</strong>`
      : rm.state === "paused"
        ? `<strong class="stat-val col-num">招股搁置</strong>`
        : `<strong class="stat-val col-num">同步中…</strong>`;
    const kpiRetSub = rm.state === "ready"
      ? `累计盈亏 ${formatCsUsdSigned(rm.totalPnlUsd)} · 正收益 ${rm.winN}/${rm.pricedN} 宗`
      : rm.state === "paused"
        ? "搁置项目未进入二级市场交易"
        : "正在同步港股历史不复权收盘价";
    const kpiLockMain = rm.listedN
      ? `${rm.unlockedN} 已解禁 · ${rm.lockedN} 禁售中`
      : "未挂牌";

    const renderSigItem = (s) => {
      const metaParts = [
        s.type || "",
        s.capacity || "",
        s.manager ? `管理人：${s.manager}` : "",
        s.feesIncluded ? "含经纪佣金及征费" : "",
      ].filter(Boolean);
      return `<li>
        <div><strong>${escapeHtml(s.name)}</strong><span class="col-num">${s.amount ? `${escapeHtml(s.currency)} ${offeringNumber(s.amount, 0)}` : ""}</span></div>
        ${metaParts.length ? `<p>${escapeHtml(metaParts.join(" · "))}</p>` : ""}
      </li>`;
    };
    const sigTopHtml = activeProfile.signatories.slice(0, 6).map(renderSigItem).join("");
    const sigRest = activeProfile.signatories.slice(6);
    const sigRestFoldHtml = sigRest.length
      ? `<details class="deal-light-detail cs-sig-fold"><summary>展开其余 ${sigRest.length} 个法律签约载体 ▾</summary><ul class="offering-cornerstone-members">${sigRest.map(renderSigItem).join("")}</ul></details>`
      : "";

    profilePane.innerHTML = `
      <div class="cs-profile-topbar">
        <div class="cs-topbar-left">
          <button type="button" class="back-pill" data-cs-return>← 返回基石画像列表</button>
          ${csOriginLabel ? `<button type="button" class="back-pill" data-cs-origin-back>↩ 返回${escapeHtml(csOriginLabel)}</button>` : ""}
        </div>
        <span class="cs-arch-badge">${escapeHtml(archBadgeText)}</span>
      </div>
      <header class="deal-header cs-profile-header">
        <div>
          <p>${escapeHtml(activeProfile.roleLabel || archBadgeText)} · ${escapeHtml(activeProfile.channel)}</p>
          <h2 id="csProfileTitle" tabindex="-1">${escapeHtml(activeProfile.name)}</h2>
          ${activeProfile.profile ? `<p class="cs-ubo-lead">${escapeHtml(activeProfile.profile)}</p>` : ""}
          ${spvHeaderHtml}
        </div>
      </header>
      <section class="terminal-stat-strip cs-profile-kpis" aria-label="基石投资组合核心指标">
        <div class="stat-cell">
          <span class="stat-label">累计基石投入总额</span>
          <strong class="stat-val col-num">${escapeHtml(kpiTotalMain)}</strong>
          <small class="stat-sub">${escapeHtml(kpiTotalSub)}</small>
        </div>
        <div class="stat-cell">
          <span class="stat-label">单笔 Ticket Size（下限 / 中位 / 上限）</span>
          <strong class="stat-val col-num">${escapeHtml(kpiTicketMain)}</strong>
          ${renderCsTicketWhisker(tm, true)}
          <small class="stat-sub">${escapeHtml(kpiTicketSub)}</small>
        </div>
        <div class="stat-cell">
          <span class="stat-label">组合累计回报（解禁封顶）</span>
          ${kpiRetMain}
          <small class="stat-sub">${escapeHtml(kpiRetSub)}</small>
        </div>
        <div class="stat-cell">
          <span class="stat-label">禁售期与跟踪截止状态</span>
          <strong class="stat-val col-num">${escapeHtml(kpiLockMain)}</strong>
          <small class="stat-sub">按禁售期届满时的收盘价封顶</small>
        </div>
      </section>
      <section class="deal-section cs-master-portfolio">
        <header class="cs-portfolio-head">
          <div>
            <h3>基石投资组合与解禁回报明细（${visibleDeals.length} 宗）</h3>
            <p class="cs-profile-sub">禁售期内按最新可用报价估算，到期以禁售期内最后一个交易日收盘价封顶。日期未核实的项目暂按六个月估算。</p>
          </div>
          ${channelBarHtml}
        </header>
        <div class="table-wrap">
          <table class="cs-deals-table">
            <thead>
              <tr>
                <th>项目 / 挂牌日</th>
                <th>认购载体与基金渠道</th>
                <th class="col-num">单笔 Ticket (USD / HKD)</th>
                <th>发售价 → 跟踪价（解禁截止）</th>
                <th class="col-num">单笔回报 / 盈亏</th>
                <th>核验原件</th>
              </tr>
            </thead>
            <tbody>${portfolioRowsHtml}</tbody>
          </table>
        </div>
      </section>
      <div class="cs-profile-grid cs-profile-bottom-grid">
        ${renderCornerstoneBankChart(activeProfile, bankIndex)}
        <section class="deal-section cs-card-box">
          <header class="cs-box-head">
            <div>
              <h3>主体背景与法律签约名录</h3>
              <p class="cs-profile-sub">${activeProfile.signatories.length ? `共披露 ${activeProfile.signatories.length} 个法律签约或获配主体` : "招股书及配发结果主体核验"}</p>
            </div>
          </header>
          ${activeProfile.ownership ? `<p class="cs-profile-sub">持有 / 架构：${escapeHtml(activeProfile.ownership)}</p>` : ""}
          ${activeProfile.ranking ? `<div class="offering-cornerstone-rank">${escapeHtml(activeProfile.ranking.metric)} ${escapeHtml(activeProfile.ranking.currency)} ${offeringNumber(activeProfile.ranking.amountHundredMillion, 2)} 亿元 · 行业第 ${activeProfile.ranking.rank}<span>截至 ${escapeHtml(activeProfile.ranking.asOf)} · ${escapeHtml(activeProfile.ranking.dataProvider)}</span></div>` : ""}
          <ul class="offering-cornerstone-members">${sigTopHtml}</ul>
          ${sigRestFoldHtml}
          ${activeProfile.relationships?.length ? `<details class="deal-light-detail"><summary>展开招股书披露关联与专户关系（${activeProfile.relationships.length} 条）▾</summary>${activeProfile.relationships.map((r) => `<p>${escapeHtml(r.role)}：${escapeHtml(r.name)} ${feeRosterSource(r.source, "原件 ↗")}</p>`).join("")}</details>` : ""}
        </section>
      </div>
      <details class="deal-sources-fold" id="cs-sources">
        <summary><span>公告与招股书原件备查（${activeProfile.sources.length} 份）</span><small>展开备查链接</small></summary>
        <div class="deal-sources-fold-body"><div class="consolidated-page-links">${activeProfile.sources.map((s) => feeRosterSource(s.url, `${s.label} ↗`)).join("")}</div></div>
      </details>
    `;
    return;
  }

  if (toolbar) toolbar.hidden = false;
  listWrap.hidden = false;
  profilePane.hidden = true;
  profilePane.innerHTML = "";

  const csListSig = [
    state.dossierData === cache.dossierData ? 1 : 0,
    coverage.length,
    csQuotesRevision,
    today,
    state.csQuery,
    state.csArchetype || "all",
    state.csScope || "all",
    state.csSort || "total",
    state.csPage || 1,
  ].join("|");
  if (csListSig === lastCsListRenderKey && listWrap.children.length > 0) {
    return;
  }
  lastCsListRenderKey = csListSig;

  const filtered = all.filter((p) => {
    if (!csMatchesArchetypeFilter(p, state.csArchetype)) return false;
    if (state.csScope === "multi" && (p.deals?.length || 0) < 2) return false;
    if (!q) return true;
    const text = normalizeSearchText([
      p.name, p.roleLabel, p.archetypeLabel, p.channel, p.profile, p.ownership,
      ...(p.searchNames || []),
      ...p.signatories.map((s) => `${s.name} ${s.shortName} ${s.manager}`),
      ...(p.allocations || []).map((a) => a.label),
      ...(p.relationships || []).map((r) => `${r.role} ${r.name}`),
      ...p.deals.map((d) => `${d.code} ${d.issuer} ${d.roleTag}`),
      ...p.coSponsors.map((sp) => sp.name),
    ].join(" "));
    return text.includes(q);
  });

  const decorated = filtered.map((p) => ({
    p,
    tm: csProfileTicketMetrics(p),
    rm: csProfileReturnMetrics(p, offerMetaByRound, today),
  }));

  const sortMode = state.csSort || "total";
  decorated.sort((a, b) => {
    const aPaused = a.p.deals[0]?.status === "paused" ? 1 : 0;
    const bPaused = b.p.deals[0]?.status === "paused" ? 1 : 0;
    if (aPaused !== bPaused) return aPaused - bPaused;
    if (sortMode === "median") {
      return (b.tm.medianUsd || 0) - (a.tm.medianUsd || 0) || (b.tm.totalUsd || 0) - (a.tm.totalUsd || 0);
    }
    if (sortMode === "return") {
      const ar = Number.isFinite(a.rm.cumRetPct) ? a.rm.cumRetPct : -1e9;
      const br = Number.isFinite(b.rm.cumRetPct) ? b.rm.cumRetPct : -1e9;
      if (ar !== br) return br - ar;
      return (b.tm.totalUsd || 0) - (a.tm.totalUsd || 0);
    }
    if (sortMode === "deals") {
      return (b.p.deals.length - a.p.deals.length) || ((b.tm.totalUsd || 0) - (a.tm.totalUsd || 0));
    }
    return (b.tm.totalUsd || 0) - (a.tm.totalUsd || 0) || a.p.id.localeCompare(b.p.id);
  });

  if (!decorated.length) {
    listWrap.innerHTML = `<div class="empty-state-row"><p>未找到匹配的基石投资者</p><button type="button" data-cs-reset>清除全部筛选</button></div>`;
    return;
  }

  const totalRows = decorated.length;
  const pageCount = Math.max(1, Math.ceil(totalRows / CS_PAGE_SIZE));
  state.csPage = Math.min(Math.max(1, Number(state.csPage) || 1), pageCount);
  const startIdx = (state.csPage - 1) * CS_PAGE_SIZE;
  const pageItems = decorated.slice(startIdx, startIdx + CS_PAGE_SIZE);
  const endIdx = startIdx + pageItems.length;

  const rowsHtml = pageItems.map(({ p, tm, rm }) => {
    const deal = p.deals[0];
    const archLabel = csDisplayArchetypeLabel(p);
    const uboBg = p.ranking
      ? `${p.ranking.metric} ${p.ranking.currency} ${offeringNumber(p.ranking.amountHundredMillion, 0)}亿 · 行业第 ${p.ranking.rank}`
      : p.profile || p.ownership || "";
    const spvList = p.signatories.map((s) => (s.shortName && s.shortName !== p.name ? s.shortName : s.name)).filter((n) => n && n !== p.name);
    const spvLine = spvList.length
      ? `<span class="cs-spv-nest">签约载体：${escapeHtml(spvList.slice(0, 2).join(" / "))}${spvList.length > 2 ? ` 等 ${spvList.length} 家` : ""}</span>`
      : (p.ownership ? `<span class="cs-spv-nest">${escapeHtml(p.ownership)}</span>` : "");

    const dealCountBadge = p.deals.length >= 2
      ? `<span class="cs-deal-count-pill is-multi">共 ${p.deals.length} 宗</span>`
      : `<span class="cs-deal-count-pill">单项目</span>`;
    const extraDealsHint = p.deals.length >= 2
      ? `及 ${p.deals.slice(1, 3).map((d) => d.issuer).join("、")}${p.deals.length > 3 ? ` 等` : ""}`
      : `${deal.statusLabel} · ${deal.date}`;

    let ticketCellHtml = "";
    if (tm.n >= 2) {
      ticketCellHtml = `
        <div class="cs-ticket-main"><strong>中位 ${formatCsUsd(tm.medianUsd)}</strong><span class="cs-ticket-tot">累计 ${formatCsUsd(tm.totalUsd)}</span></div>
        ${renderCsTicketWhisker(tm, false)}
        <small class="cs-ticket-range">下限 ${formatCsUsd(tm.minUsd, "$")} – 上限 ${formatCsUsd(tm.maxUsd, "$")}</small>
      `;
    } else if (tm.n === 1) {
      ticketCellHtml = `
        <div class="cs-ticket-main"><strong>${formatCsUsd(tm.medianUsd)}</strong></div>
        ${renderCsTicketWhisker(tm, false)}
        <small class="cs-ticket-range">${tm.totalHkd ? formatChineseUnitAmount(tm.totalHkd, "HKD") : ""}${deal.ratioText ? ` · ${deal.ratioText}` : ""}</small>
      `;
    } else {
      ticketCellHtml = `<strong>${escapeHtml(deal.commitmentText)}</strong>`;
    }

    let retCellHtml = "";
    if (rm.state === "ready") {
      const lockSplit = rm.unlockedN && rm.lockedN
        ? `${rm.unlockedN} 解禁 · ${rm.lockedN} 禁售`
        : rm.unlockedN
          ? `${rm.unlockedN === 1 ? "已解禁封顶" : `全部 ${rm.unlockedN} 宗已解禁`}`
          : `${rm.lockedN === 1 ? "禁售期中" : `${rm.lockedN} 宗禁售中`}`;
      retCellHtml = `
        <span class="cs-ret-badge ${csReturnToneClass(rm.cumRetPct)}">${formatCsPct(rm.cumRetPct)}</span>
        <small class="cs-pnl-sub ${csReturnToneClass(rm.cumRetPct)}">${formatCsUsdSigned(rm.totalPnlUsd)}</small>
        <small class="cs-lock-sub">${escapeHtml(lockSplit)}${rm.pricedN >= 2 ? ` · ${rm.winN}/${rm.pricedN} 盈` : ""}</small>
      `;
    } else if (rm.state === "paused") {
      retCellHtml = `<span class="cs-ret-muted">发售搁置</span><small class="cs-lock-sub">未挂牌交割</small>`;
    } else if (rm.state === "loading") {
      retCellHtml = `<span class="cs-ret-muted">同步中…</span><small class="cs-lock-sub">${rm.unlockedN ? "封顶收盘价核验" : "最新报价核验"}</small>`;
    } else {
      retCellHtml = `<span class="cs-ret-muted">待同步</span>`;
    }

    const bankRank = cornerstoneBankRanking(p.deals, bankIndex).ranked;
    const multiBanks = bankRank.filter((x) => x.deals.length >= 2).slice(0, 3);
    const bankCellHtml = multiBanks.length
      ? multiBanks.map((x) => `<span class="cs-bank-chip">${escapeHtml(x.bank)} <b>${x.deals.length}</b></span>`).join("")
      : '<span class="muted">—</span>';

    return `<tr class="cs-row" data-cs-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(p.name)} 基石画像">
      <th scope="row" class="cs-ubo-cell">
        <div class="cs-ubo-head"><strong>${escapeHtml(p.name)}</strong></div>
        ${uboBg ? `<div class="cs-ubo-bg">${escapeHtml(uboBg)}</div>` : ""}
        ${spvLine}
      </th>
      <td class="cs-cat-td"><span class="cs-arch-badge">${escapeHtml(archLabel)}</span><small>${escapeHtml(p.channel)}</small></td>
      <td class="cs-deals-td">
        <div class="cs-deal-cell">
          <div class="cs-deal-top">${dealCountBadge}<button type="button" class="cross-link-chip" data-cs-deal-round="${escapeHtml(deal.roundId)}">${escapeHtml(deal.issuer)} (${escapeHtml(deal.code)}) ↗</button></div>
          <small>${escapeHtml(extraDealsHint)}</small>
        </div>
      </td>
      <td class="col-num cs-ticket-cell">${ticketCellHtml}</td>
      <td class="col-num cs-return-cell">${retCellHtml}</td>
      <td class="cs-sponsors-td"><div class="cs-sponsors-cell">${bankCellHtml}</div></td>
    </tr>`;
  }).join("");

  const paginationHtml = pageCount > 1
    ? `<div class="pagination-bar cs-pagination-bar">
        <div class="pagination-copy">
          <strong>第 ${startIdx + 1}–${endIdx} 组</strong>
          <span>共 ${totalRows} 组基石主体 · 第 ${state.csPage} / ${pageCount} 页（点击任一行查看逐笔组合与解禁回报）</span>
        </div>
        <div class="pagination-actions">
          <button type="button" data-cs-page="${state.csPage - 1}" ${state.csPage <= 1 ? "disabled" : ""}>上一页</button>
          <button type="button" data-cs-page="${state.csPage + 1}" ${state.csPage >= pageCount ? "disabled" : ""}>下一页</button>
        </div>
      </div>`
    : `<div class="pagination-bar cs-pagination-bar"><div class="pagination-copy"><strong>共 ${totalRows} 组基石主体</strong><span>点击任一行查看逐笔 Ticket 结构、基金渠道与解禁封顶回报</span></div></div>`;

  listWrap.innerHTML = `<div class="table-wrap"><table class="cs-table">
    <thead><tr>
      <th scope="col">基石机构 / 实控与签约载体</th>
      <th scope="col">投资者类别</th>
      <th scope="col">参投项目</th>
      <th scope="col" class="col-num">单笔 Ticket Size（美金 · 下限/中位/上限）</th>
      <th scope="col" class="col-num">累计回报（解禁封顶）</th>
      <th scope="col">联动投行（保荐人 / OC）</th>
    </tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table></div>${paginationHtml}`;
}

function openCornerstoneProfile(csId, trigger = document.activeElement) {
  if (!isCornerstonesReady()) {
    p0SaveLocation(trigger);
    const previous = location.pathname + location.search;
    state.csId = csId;
    state.csChannel = "all";
    state.view = "cornerstones";
    syncUrl("push", previous);
    switchView("cornerstones", false);
    return true;
  }
  if (!buildCornerstoneProfiles().some((p) => cornerstoneProfileMatch(p, csId))) return false;
  p0SaveLocation(trigger);
  const previous = location.pathname + location.search;
  state.csId = csId;
  state.csChannel = "all";
  state.view = "cornerstones";
  syncUrl("push", previous);
  switchView("cornerstones", false);
  document.getElementById("csProfileTitle")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  return true;
}

function returnCornerstones() {
  const info = p0FromUrlInfo();
  if (info && info.view === "cornerstones" && !info.params.get("csId")) {
    history.back();
    return;
  }
  const prevId = state.csId;
  state.csId = "";
  state.csChannel = "all";
  state.view = "cornerstones";
  renderCornerstones();
  syncUrl("push", "");
  window.scrollTo(0, 0);
  (prevId && document.querySelector(`#cornerstoneListWrap [data-cs-id="${CSS.escape(prevId)}"]`) || document.getElementById("csSearch"))?.focus({ preventScroll: true });
}

function isCornerstonesReady() {
  return Boolean(state.data && state.feeData && state.feeRosterData && state.dossierData);
}
function assertCornerstonesReady() {
  if (!isCornerstonesReady()) {
    throw new Error("YingSightCornerstones is still loading; check YingSightCornerstones.isReady() or await YingSightCornerstones.ready() first.");
  }
}
if (typeof window !== "undefined") {
  window.YingSightCornerstones = Object.freeze({
    schemaVersion: 1,
    isReady: () => isCornerstonesReady(),
    ready: async () => {
      await Promise.all([ensureTrackerLoaded(), ensureFeesAndRosterLoaded(), ensureDossiersLoaded()]);
      return window.YingSightCornerstones;
    },
    getProfiles: () => { assertCornerstonesReady(); return structuredClone(buildCornerstoneProfiles()); },
    getProfile: (id) => { assertCornerstonesReady(); return structuredClone(buildCornerstoneProfiles().find((p) => cornerstoneProfileMatch(p, id)) || null); },
    getOfferings: () => { assertCornerstonesReady(); return structuredClone(eligibleCornerstoneCoverage()); },
    selectOfferings: (criteria) => { assertCornerstonesReady(); return structuredClone(selectCornerstoneOfferings(criteria)); },
    summarizeOfferings: (criteria) => { assertCornerstonesReady(); return structuredClone(summarizeCornerstoneOfferings(criteria)); },
    getAllocations: () => { assertCornerstonesReady(); return structuredClone(eligibleCornerstoneCoverage().flatMap((o) => o.allocations.map((a) => ({ ...a, roundId: o.roundId, unit: o.unit })))); },
  });
}

const recordRegimeCache = new WeakMap();
const COMMERCIAL_18C_STOCK_CODES = new Set(["02533", "02432"]);

function recordRegimeMeta(record) {
  if (!record || typeof record !== "object") {
    return {
      is18A: false, hasSuffixB: false,
      is18C: false, hasSuffixP: false,
      isWvr: false, hasSuffixW: false,
      isSecondary: false, hasSuffixS: false,
      isConfidential: false, isSpecialRoute: false,
      spRoute: "", searchAliases: [], badges: [],
    };
  }
  const cached = recordRegimeCache.get(record);
  if (cached) return cached;

  const appNames = (record.hkexPublishedApplications || []).flatMap((a) =>
    a && typeof a === "object" ? [a.issuer, a.applicant, a.applicantZh, a.name, a.companyName] : []
  );
  const namePool = [
    record.issuerName || "",
    record.csrcName || "",
    record.hkexListingCompanyName || "",
    record.hkexCoverChineseName || "",
    record.hkexCoverEnglishName || "",
    ...(record.issuerSearchAliases || []),
    ...appNames,
  ].filter(Boolean).join(" | ");
  const tagPool = [
    ...(record.industryTags || []),
    ...(record.statusTags || []),
    record.structureType || "",
  ].join(" ");
  const stockCode = String(record.hkexListingStockCode || "").trim();

  // Match HKEX listing suffixes: -B, -P / -PC, -W / -SW, -S / -SW, -DR (including Ltd.-B / -B - H shares)
  const suffixRe = (tok) => new RegExp(`[-－—]\\s*${tok}(?=\\s*[-－—]|\\s*\\||\\s*$|[)）])`, "i");
  const hasSuffixB = suffixRe("B").test(namePool);
  const hasSuffixP = suffixRe("P(?:C)?").test(namePool);
  const hasSuffixW = suffixRe("(?:W|SW)").test(namePool);
  const hasSuffixS = suffixRe("(?:S|SW)").test(namePool);
  const hasSuffixDr = suffixRe("DR").test(namePool);

  const is18A = hasSuffixB || /\b18A\b/i.test(tagPool);
  const is18C = hasSuffixP || /\b18C\b/i.test(tagPool) || COMMERCIAL_18C_STOCK_CODES.has(stockCode);
  const isWvr = hasSuffixW || /\b(?:WVR|8A)\b/i.test(tagPool) || /同股不同[权權]/.test(tagPool);
  const isSecondary = hasSuffixS || /\b19C\b/i.test(tagPool) || /第二上市/.test(tagPool);
  const isConfidential = Boolean(
    record.hkexConfidentialFilingDate ||
    record.confidentialRouteSuspected ||
    (record.statusTags || []).includes("密交") ||
    (record.timelineFlags || []).includes("confidential_route_suspected") ||
    record.listedSubmissionEvidence?.kind === "confidential_submission"
  );
  const spRoute = record.specialListingRoute || "";
  const isSpecialRoute = Boolean(spRoute);

  const searchAliases = [];
  const badges = [];
  if (is18A) {
    searchAliases.push("18A", "Chapter 18A", "第18A章", "生物科技", "未盈利生物科技", "hkexsuffixb");
    badges.push({ key: "18a", label: hasSuffixB ? "18A · -B" : "18A", cls: "is-18a", title: "港交所第 18A 章生物科技公司（点击筛选全部 18A）" });
  }
  if (is18C) {
    searchAliases.push("18C", "Chapter 18C", "第18C章", "特专科技", "特專科技", "Specialist Technology", "hkexsuffixp");
    badges.push({ key: "18c", label: hasSuffixP ? "18C · -P" : "18C 特专", cls: "is-18c", title: hasSuffixP ? "港交所第 18C 章未商业化特专科技公司 -P（点击筛选全部 18C）" : "港交所第 18C 章已商业化特专科技公司（点击筛选全部 18C）" });
  }
  if (isWvr) {
    searchAliases.push("8A", "Chapter 8A", "第8A章", "WVR", "同股不同权", "同股不同權", "不同投票权", "Weighted Voting Rights", "hkexsuffixw");
    badges.push({ key: "wvr", label: "-W 同股不同权", cls: "is-wvr", title: "港交所第 8A 章不同投票权架构 -W（点击筛选全部 -W 公司）" });
  }
  if (isSecondary) {
    searchAliases.push("19C", "Chapter 19C", "第19C章", "第二上市", "Secondary Listing", "hkexsuffixs");
    badges.push({ key: "secondary", label: "-S 第二上市", cls: "is-secondary", title: "港交所第 19C 章第二上市 -S（点击筛选）" });
  }
  if (isConfidential) {
    searchAliases.push("密交", "保密递交", "保密递表", "保密申请", "秘密递交", "秘密申请", "Confidential Filing");
    badges.push({ key: "confidential", label: "密交", cls: "is-confidential", title: "保密递交上市申请样本（点击筛选全部密交项目）" });
  }
  if (spRoute === "hdr" || hasSuffixDr) {
    searchAliases.push("HDR", "19B", "预托证券", "香港预托证券", "hkexsuffixdr");
  }
  if (spRoute === "de_spac") {
    searchAliases.push("De-SPAC", "DeSPAC", "18B", "特殊目的收购公司");
  }
  if (spRoute === "rto") {
    searchAliases.push("RTO", "14.06B", "反向收购", "借壳上市");
  }
  if (spRoute === "introduction") {
    searchAliases.push("介绍上市", "介紹上市", "Listing by Introduction");
  }
  if (spRoute === "gem_to_main_transfer") {
    searchAliases.push("GEM转主板", "创业板转主板", "9A", "9B");
  }

  const meta = {
    is18A, hasSuffixB,
    is18C, hasSuffixP,
    isWvr, hasSuffixW,
    isSecondary, hasSuffixS,
    isConfidential, isSpecialRoute,
    spRoute, searchAliases, badges,
  };
  recordRegimeCache.set(record, meta);
  return meta;
}

function normalizeQueryWithRegimeSuffixes(rawValue) {
  const pre = String(rawValue || "").replace(
    /(?:^|\s)[-－—]\s*(pc|sw|dr|w|b|p|s)(?=\s|$)/gi,
    (_, sfx) => {
      const low = sfx.toLowerCase();
      if (low === "pc" || low === "p") return " hkexsuffixp ";
      if (low === "sw") return " hkexsuffixw hkexsuffixs ";
      return ` hkexsuffix${low} `;
    },
  );
  return normalizeSearchText(pre);
}

function recordMatchesSearchQuery(record, rawValue) {
  const q = normalizeQueryWithRegimeSuffixes(rawValue);
  if (!q) return true;
  const text = getRecordText(record);
  if (text.includes(q)) return true;
  const parts = q.split(" ").filter(Boolean);
  return parts.length > 1 && parts.every((tok) => text.includes(tok));
}

const recordTextCache = new WeakMap();

function getRecordText(record) {
  const cached = recordTextCache.get(record);
  if (cached !== undefined) return cached;
  const sponsorAliases = (record.sponsors || []).flatMap((sponsor) => sponsorSearchAliases(sponsor));
  const regime = recordRegimeMeta(record);
  const rawText = [
    record.issuerName,
    offeringSearchText(record),
    record.id === "leadrive technology (shanghai) co., ltd." ? "Leaddrive" : "",
    record.csrcName,
    ...(record.issuerSearchAliases || []),
    issuerTypeInfo(record).primary,
    issuerTypeInfo(record).secondary,
    record.structureType,
    record.issuerJurisdiction,
    record.aShareStatus,
    record.aShareCode,
    record.backendStageZh,
    record.currentA1Date,
    record.hkexApplicationStatusLabelZh,
    ...(record.hkexPublishedApplications || []).flatMap(a => a.documents.flatMap(d => [d.date, d.label, hkexDocumentLabel(d.label)])),
    record.hkexListingDate,
    record.hkexListingStockCode,
    record.hkexProspectusDate,
    record.hkexListingCompanyName,
    record.csrcFirstReceivedDate,
    record.csrcCurrentReceivedDate,
    ...(record.statusTags || []),
    ...(record.timelineFlags || []),
    ...regime.searchAliases,
    record.feedbackStatus,
    ...effectiveIndustryMeta(record).bizTags,
    ...effectiveIndustryMeta(record).csrcCats,
    ...(record.regulatoryTags || []),
    ...sponsorLabels(record),
    ...sponsorAliases,
    ...(record.sponsors || [])
  ]
    .join(" ");
  const text = normalizeSearchText(rawText);
  recordTextCache.set(record, text);
  return text;
}

function renderStackedDate(primary, secondaryLabel, secondary) {
  const secondaryHtml = secondary && secondary !== primary
    ? `<span class="date-secondary">${escapeHtml(secondaryLabel)} ${formatDatePlain(secondary)}</span>`
    : "";
  return `<span class="date-primary">${formatDate(primary)}</span>${secondaryHtml}`;
}

function submissionDateRows(record) {
  const e = record.listedSubmissionEvidence;
  if (!e) return "";
  const row = (label, value) => `<div class="timeline-row"><span>${label}</span><strong>${value}</strong></div>`;
  if (e.kind === "confidential_submission" && e.publicDocumentType === "PHIP") {
    return row("密交递交 / Confidential submission", formatDate(e.submissionDate)) +
      row("聆讯后资料集 / PHIP", formatDate(e.publicDocumentDate)) +
      row("公开申请版本 / Public AP", "未见公开申请版本 / No public AP evidenced");
  }
  if (e.kind === "public_same_day_AP" && e.publicDocumentType === "AP_UNSPECIFIED") {
    return row("首次已见公开申请版本 / First evidenced public AP", formatDate(e.publicDocumentDate)) +
      row("版本类别 / AP version", "未注明首次或修订 / Original or revised not specified");
  }
  return "";
}

function hkexDocumentLabel(label) {
  const labels = {"Application Proof (1st submission)": "首次申请版本", "Application Proof (Revised)": "修订申请版本",
    "OC Announcement - Appointment": "整体协调人委任", "OC Announcement - Appointment (Revised)": "整体协调人委任（修订）",
    "OC Announcement - Termination": "整体协调人终止委任", "PHIP (1st submission)": "聆讯后资料集"};
  return labels[label] || label;
}

function renderHkexPostings(record) {
  const docs = (record.hkexPublishedApplications || []).flatMap(a => a.documents || [])
    .filter(d => /^https:\/\/www1\.hkexnews\.hk\/app\/sehk\/\d{4}\/\d+\/documents\/sehk\d+(_c)?\.pdf$/.test(d.url))
    .sort((a, b) => b.date.localeCompare(a.date) || Number(a.previous) - Number(b.previous));
  if (!docs.length) return "";
  const lead = docs[0];
  return `<details><summary>港交所申请文件 · ${escapeHtml(lead.date)}</summary>${docs.map(d =>
    `<div><a href="${escapeHtml(d.url)}" target="_blank" rel="noreferrer">${escapeHtml(d.date)} · ${escapeHtml(hkexDocumentLabel(d.label))}</a>${d.previous ? " · 此前刊发" : ""}</div>`
  ).join("")}</details>`;
}

function renderHkexStatusEvidence(record) {
  const decision = record.issuerListingDecision;
  if (decision) return `<p>${escapeHtml(decision.decisionDate)} · ${escapeHtml(decision.labelZh)} · <a href="${escapeHtml(decision.url)}" target="_blank" rel="noreferrer">公司公告 ${escapeHtml(decision.documentNumber)} ↗</a></p>`;
  if (record.hkexReturnedApplication) return `<p>港交所于 ${escapeHtml(record.hkexReturnedApplication.date)} 发回本次上市申请。<a href="https://www1.hkexnews.hk/ncms/json/eds/appreturned_sehk_e.json" target="_blank" rel="noreferrer">港交所已发回申请名单</a></p>`;
  if (record.hkexApplicationProofEvidence) return `<p>港交所曾于 ${escapeHtml(record.hkexApplicationProofEvidence.date)} 刊发申请版本。当前名册未列示本次申请状态。</p>`;
  return "";
}

function renderA1Cell(record) {
  const reported = record.listedSubmissionEvidence;
  if (reported?.kind === "confidential_submission" && reported.publicDocumentType === "PHIP")
    return `<span class="date-primary">公开AP未见 / No public AP evidenced</span><span class="date-secondary">密交 ${formatDate(reported.submissionDate)}</span>`;
  if (reported?.kind === "public_same_day_AP" && reported.publicDocumentType === "AP_UNSPECIFIED")
    return `<span class="date-primary">${formatDate(reported.publicDocumentDate)}</span><span class="date-secondary">首次已见 / First evidenced AP</span>`;

  if (record.hkexConfidentialFilingDate && record.hkexConfidentialFilingDate === record.a1Date) {
    const publicA1 = record.hkexPublicFirstPostingDate || record.currentA1Date;
    const publicA1Html = publicA1 && publicA1 !== record.a1Date
      ? `<span class="date-secondary">公开 ${formatDatePlain(publicA1)}</span>`
      : "";
    return `<span class="date-primary">密交 ${formatDate(record.a1Date)}</span>${publicA1Html}`;
  }
  return renderStackedDate(record.a1Date, "当前", record.currentA1Date);
}

function renderReceivedDateValue(value, isAsOf = false) {
  if (!isAsOf) return formatDate(value);
  if (!value) return formatDate(value);
  return `<span class="date-primary">截至 ${escapeHtml(formatDatePlain(value))}</span><span class="date-secondary">已接收 · as of status</span>`;
}

function isLaterCycleReceived(record) {
  const current = asDateValue(record.csrcCurrentReceivedDate);
  const notice = asDateValue(record.noticeDate);
  return current !== null && notice !== null && current > notice;
}

function renderReceivedCell(record) {
  const primary = record.csrcReceivedDate || record.csrcFirstReceivedDate;
  const primaryIsAsOf = record.csrcReceivedDateIsAsOf || (
    !record.csrcReceivedDate && record.csrcFirstReceivedDate && record.csrcFirstReceivedDateIsAsOf
  );
  const currentIsAsOf = record.csrcCurrentReceivedDateIsAsOf;
  const currentLabel = isLaterCycleReceived(record) ? "后续备案轮次" : "当前";
  if (!primary && record.csrcCurrentReceivedDate) {
    return `${renderReceivedDateValue(record.csrcCurrentReceivedDate, currentIsAsOf)}<span class="date-secondary">${currentLabel}接收</span>`;
  }
  if (!primary && record.status === "waiting_received") {
    const start = record.currentA1Date || record.a1Date;
    const waited = typeof p0Elapsed === "function" ? p0Elapsed(start, state.dayCountMode) : null;
    return `<span class="cell-live-pill is-waiting">待接收${typeof waited === "number" ? ` · 已候 ${formatDayValue(waited)}d` : ""}</span>`;
  }
  if (!primary && record.status === "not_required") return '<span class="cell-live-pill is-exempt">无需备案</span>';
  if (!primary && record.status === "applicability_pending") return '<span class="cell-live-pill is-muted">无公开备案</span>';
  const secondaryHtml = record.csrcCurrentReceivedDate && record.csrcCurrentReceivedDate !== primary
    ? `<span class="date-secondary">${currentLabel} ${currentIsAsOf ? "截至 " : ""}${formatDatePlain(record.csrcCurrentReceivedDate)}</span>`
    : "";
  return `${renderReceivedDateValue(primary, primaryIsAsOf)}${secondaryHtml}`;
}

function completedRtoDate(fact) {
  if (fact.specialListingRoute !== "rto") return "";
  const value = fact.transactionCompletionDate;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) return "";
  const parsed = new Date(`${value}T00:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) return "";
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Hong_Kong", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  if (value > today) return "";
  const source = fact.transactionCompletionSourceUrl;
  if (typeof source !== "string" || !/^https?:\/\/[^/\\]/i.test(source)) return "";
  try {
    const url = new URL(source);
    return ["http:", "https:"].includes(url.protocol) && url.hostname ? value : "";
  } catch {
    return "";
  }
}

function listingOrCompletionDate(record) {
  if (record.specialListingRoute !== "rto") return record.hkexListingDate || record.listingDate || "";
  const stage = record.practicalStage || record.hkexStage;
  return stage === "listed" ? completedRtoDate(record) : "";
}

function renderListingCell(record, showStockCode = true) {
  const listingDate = listingOrCompletionDate(record);
  const secondary = showStockCode && record.hkexListingStockCode ? `股份代号 ${record.hkexListingStockCode}` : "";
  const secondaryHtml = secondary ? `<span class="date-secondary">${escapeHtml(secondary)}</span>` : "";
  if (record.specialListingRoute === "rto" && listingDate) {
    return `<span class="date-primary">${formatDate(listingDate)}</span><span class="date-secondary">RTO完成 Completed</span>${secondaryHtml}`;
  }
  if (!showStockCode) return formatDate(listingDate);
  if (!listingDate && !record.issuerListingDecision && record.hkexPublicStatus === "Active") return "尚无本次上市日";
  return `<span class="date-primary">${formatDate(listingDate)}</span>${secondaryHtml}`;
}

function renderNoticeCell(record, compactLive = false) {
  const disclosed=record.issuerDisclosedFilingNotice;
  if(!record.noticeDate && record.status==="notice_issued" && disclosed?.issuerAnnouncementUrl)
    return compactLive ? '<span class="cell-live-pill">公司已公告收到</span>' : `<a href="${escapeHtml(disclosed.issuerAnnouncementUrl)}" target="_blank" rel="noreferrer">公司已公告收到 · ${escapeHtml(disclosed.documentNumber)} ↗</a>`;
  if (record.transactionDisclosures?.kind === "reverse_takeover_filing_notice") {
    return `${formatDate(record.transactionDisclosures.signedDate)}<span class="date-secondary">反向收购备案 / RTO notice</span>`;
  }
  if (record.noticeDateBasis === "publication_date_only" && record.noticePublishedDate)
    return `公示 ${formatDate(record.noticePublishedDate)}`;
  if (!record.noticeDate && compactLive) {
    if (record.status === "not_required") return '<span class="cell-live-pill is-exempt">无需备案</span>';
    if (record.status === "applicability_pending") return '<span class="cell-live-pill is-muted">无公开备案</span>';
    if (record.status === "supplement_requested") {
      const fb = record.feedbackCount ? ` · ${record.feedbackCount}轮` : "";
      return `<span class="cell-live-pill is-review">已反馈补材料${fb}</span>`;
    }
    if (record.status === "regulator_opinion") {
      const recv = record.csrcCurrentReceivedDate || record.csrcReceivedDate;
      const elapsed = recv && typeof p0Elapsed === "function" ? p0Elapsed(recv, state.dayCountMode) : null;
      return `<span class="cell-live-pill is-review">征询意见${typeof elapsed === "number" ? ` · ${formatDayValue(elapsed)}d` : ""}</span>`;
    }
    if (record.status === "csrc_received") {
      const recv = record.csrcCurrentReceivedDate || record.csrcReceivedDate;
      const elapsed = recv && typeof p0Elapsed === "function" ? p0Elapsed(recv, state.dayCountMode) : null;
      return `<span class="cell-live-pill is-review">在审${typeof elapsed === "number" ? ` · 已历 ${formatDayValue(elapsed)}d` : ""}</span>`;
    }
    if (record.status === "waiting_received") {
      return '<span class="cell-live-pill is-waiting">待证监会接收</span>';
    }
  }
  const label = record.noticeSupersededByCurrentFiling ? "历史通知 Historical notice"
    : record.noticeDateBasis === "publication_date_fallback" ? "网页发布 Published" : "";
  return `${formatDate(record.noticeDate)}${label ? `<span class="date-secondary">${label}</span>` : ""}`;
}

function renderTrackerCapOrProgressCell(record) {
  if (isAhCandidate(record)) return formatMarketCap(record);
  if (record.listingMarketCapSampleEligible === true && Number.isFinite(record.listingMarketCapHkdBn) && record.listingMarketCapHkdBn > 0) {
    return formatListingMarketCap(record);
  }
  const notice = currentOfferingNotice(record);
  if (notice?.research) {
    const f = notice.research;
    const hi = f.offerShares * f.priceHigh / 1e8;
    const lo = f.priceLow == null ? null : f.offerShares * f.priceLow / 1e8;
    return `<span class="cell-progress-anchor">拟募 HKD ${lo == null ? "最高 " : offeringNumber(lo, 1) + "–"}${offeringNumber(hi, 1)}亿</span>`;
  }
  const apps = record.hkexPublishedApplications || [];
  const docs = apps.flatMap(a => a.documents || []);
  const hasPhip = docs.some(d => /PHIP/i.test(d.label || ""));
  if (hasPhip) return '<span class="cell-progress-anchor is-phip">PHIP 已刊发</span>';
  const apCount = docs.filter(d => /Application Proof/i.test(d.label || "")).length || apps.length;
  if (apCount > 1) return `<span class="cell-progress-anchor">第 ${apCount} 轮递表</span>`;
  if (record.hkexLatestDocumentDate) return `<span class="cell-progress-anchor">AP ${escapeHtml(record.hkexLatestDocumentDate.slice(2))}</span>`;
  return `<span class="cell-progress-anchor">${escapeHtml(issuerTypeInfo(record).primary)} · ${escapeHtml(record.hkexApplicationStatusLabelZh || record.hkexPublicStatus || "申报")}</span>`;
}

function syncTrackerTableMode() {
  const listed = state.hkexStage === "listed";
  const col4 = document.getElementById("dateColumn4Sort");
  const col5 = document.getElementById("dateColumn5Sort");
  if (col4) col4.dataset.sortField = listed ? "noticeDate" : "csrcReceivedDate";
  if (col5) col5.dataset.sortField = listed ? "hkexListingDate" : "noticeDate";
  const capSort = document.getElementById("marketCapSort");
  if (capSort) capSort.dataset.sortField = listed ? "listingMarketCapHkdBn" : "aShareMarketCapAtA1RmbBn";
  const setText = (id, text) => {
    const node = document.getElementById(id);
    if (node) node.textContent = text;
  };
  setText("dateColumn4Zh", listed ? "备案通过" : "接收");
  setText("dateColumn4En", listed ? "CSRC notice" : "First / current");
  setText("dateColumn5Zh", listed ? "上市日" : "通知书");
  setText("dateColumn5En", listed ? "Listing" : "Notice");
  setText("marketCapZh", listed ? "上市日市值" : state.structure === "a_h" ? "A1日A股市值" : "市值 / 进度");
  setText("marketCapEn", listed ? "Listing mkt cap" : "Mkt cap / progress");
  setText("marketCapMinZh", listed ? "上市总市值下限" : "A股市值下限");
  setText("marketCapMinEn", listed ? "Listing value min · HKD bn" : "A-share value min · RMB bn");
  setText("marketCapMaxZh", listed ? "上市总市值上限" : "A股市值上限");
  setText("marketCapMaxEn", listed ? "Listing value max · HKD bn" : "A-share value max · RMB bn");
  const aShareCapOption = document.getElementById("aShareMarketCapSortOption");
  const listingCapOption = document.getElementById("listingMarketCapSortOption");
  if (aShareCapOption) aShareCapOption.hidden = listed;
  if (listingCapOption) listingCapOption.hidden = !listed;
  const criteriaNote = document.getElementById("stageCriteriaNote");
  if (criteriaNote) criteriaNote.hidden = state.hkexStage !== "other";
  const dayModeBar = document.querySelector(".day-mode-bar");
  if (dayModeBar) dayModeBar.hidden = state.hkexStage === "other";
  document.querySelector(".tracker-table")?.classList.toggle("show-listing-col", state.hkexStage === "all");
}

const TRACKER_EXCLUDE_OPTIONS = [
  { key: "confidential", label: "密交", fullLabel: "保密递交 (密交)" },
  { key: "a_h", label: "A+H", fullLabel: "A+H 发行人" },
  { key: "18a", label: "18A (-B)", fullLabel: "18A 生物科技 (-B)" },
  { key: "18c", label: "18C (-P)", fullLabel: "18C 特专科技 (-P)" },
  { key: "wvr", label: "同股不同权 (-W)", fullLabel: "同股不同权 (-W · 8A)" },
  { key: "special", label: "特殊路径", fullLabel: "特殊路径 (RTO/介绍/De-SPAC/GEM转主板/HDR)" },
];

function parseTrackerExcludes(raw = state.excludeTypes) {
  const valid = new Set(TRACKER_EXCLUDE_OPTIONS.map((o) => o.key));
  return [...new Set(String(raw || "").split(",").map((s) => s.trim().toLowerCase()).filter((k) => valid.has(k)))];
}

function recordMatchesRegimeFilter(record, filterKey) {
  if (!filterKey || filterKey === "all") return true;
  const reg = recordRegimeMeta(record);
  if (filterKey === "18a") return reg.is18A;
  if (filterKey === "18c") return reg.is18C;
  if (filterKey === "chapter18") return reg.is18A || reg.is18C;
  if (filterKey === "wvr") return reg.isWvr;
  if (filterKey === "confidential") return reg.isConfidential;
  if (filterKey === "secondary") return reg.isSecondary;
  if (filterKey === "special") return reg.isSpecialRoute;
  if (filterKey === "offshore_other") return issuerTypeKey(record) === "other" && !reg.isSpecialRoute;
  if (filterKey === "hdr_rto") return ["hdr", "rto"].includes(reg.spRoute) || issuerTypeKey(record) === "hdr";
  if (["gem_to_main_transfer", "introduction", "de_spac"].includes(filterKey)) {
    return reg.spRoute === filterKey || issuerTypeKey(record) === filterKey;
  }
  return issuerTypeKey(record) === filterKey;
}

function recordMatchesTrackerExclusion(record, exKey) {
  return recordMatchesRegimeFilter(record, exKey);
}

function getBaseFilteredRecords(options) {
  const rawQuery = state.query;
  const hasQuery = Boolean(String(rawQuery || "").trim());
  const from = asDateValue(state.dateFrom);
  const to = asDateValue(state.dateTo);
  const activeExcludes = options && options.ignoreExcludes
    ? []
    : (typeof parseTrackerExcludes === "function" ? parseTrackerExcludes() : []);
  const parseCap = (raw) => {
    if (raw === "" || raw === null || raw === undefined) return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
  };
  const capMin = parseCap(state.marketCapMin);
  const capMax = parseCap(state.marketCapMax);

  return state.data.records.filter((record) => {
    if (state.status !== "all" && publicStatusKey(record.status) !== publicStatusKey(state.status)) return false;
    if (state.hkexStage !== "all" && hkexListingStage(record) !== state.hkexStage) return false;
    if (state.structure !== "all" && !(typeof recordMatchesRegimeFilter === "function" ? recordMatchesRegimeFilter(record, state.structure) : issuerTypeKey(record) === state.structure)) return false;
    if (activeExcludes.length && activeExcludes.some((exKey) => recordMatchesTrackerExclusion(record, exKey))) return false;
    if (state.industry !== "all"
        && !effectiveIndustryMeta(record).csrcCats.includes(state.industry)
        && !effectiveIndustryMeta(record).bizTags.includes(state.industry)) return false;
    if (
      state.sponsor !== "all" &&
      !(record.sponsors || []).includes(state.sponsor) &&
      !sponsorLabels(record).includes(state.sponsor)
    ) return false;
    if (hasQuery && !(typeof recordMatchesSearchQuery === "function" ? recordMatchesSearchQuery(record, rawQuery) : getRecordText(record).includes(normalizeSearchText(rawQuery)))) return false;

    if (capMin !== null || capMax !== null) {
      const listedCapMode = state.hkexStage === "listed";
      const capValue = listedCapMode
        ? (record.listingMarketCapSampleEligible === true ? record.listingMarketCapHkdBn : null)
        : (record.aShareMarketCapRankEligible === true ? record.aShareMarketCapAtA1RmbBn : null);
      if (!listedCapMode && !isAhCandidate(record)) return false;
      if (!Number.isFinite(capValue) || capValue <= 0) return false;
      if (capMin !== null && capValue < capMin) return false;
      if (capMax !== null && capValue > capMax) return false;
    }

    const rawDate = state.dateField === "csrcReceivedDate"
      ? (record.csrcReceivedDate || record.csrcFirstReceivedDate || record.csrcCurrentReceivedDate)
      : state.dateField === "hkexListingDate" ? listingOrCompletionDate(record) : record[state.dateField];
    const recordDate = asDateValue(rawDate);
    if ((from || to) && !recordDate) return false;
    if (from && recordDate < from) return false;
    if (to && recordDate > to) return false;
    return true;
  });
}

function firstTextValue(values) {
  const list = Array.isArray(values) ? values : [values];
  return list
    .map((value) => String(value || "").trim())
    .filter((value) => value && value !== "待抽取" && value !== "Pending extraction")
    .sort((a, b) => a.localeCompare(b, "zh-Hans", { numeric: true, sensitivity: "base" }))[0] || "";
}

function dayMetricForField(field) {
  for (const [metric, pair] of Object.entries(dayFieldPairs)) {
    if (field === pair.calendar || field === pair.business) return metric;
  }
  return null;
}

function durationValueForDisplay(record, metric) {
  const key = dayMetricField(metric);
  return typeof record[key] === "number" ? record[key] : null;
}

function sortKey(record, field) {
  if (field === "status") return { value: statusSortRank[record.status] || 999, type: "number" };
  if (field === "industryTags") return { value: firstTextValue(record.industryTags || []), type: "text" };
  if (field === "sponsors") return { value: firstTextValue(sponsorLabels(record)), type: "text" };
  if (field === "structureType") return { value: issuerTypeInfo(record).rank, type: "number" };
  const durationMetric = dayMetricForField(field);
  if (durationMetric) return { value: typeof trackerRowDays === "function" ? trackerRowDays(record, durationMetric).days : durationValueForStats(record, { metric: durationMetric }), type: "number" };
  if (field === "issuerName") {
    const names = nameParts(record);
    return { value: `${names.primary || ""} ${names.secondary || ""}`.trim(), type: "text" };
  }
  if (field === "aShareMarketCapAtA1RmbBn") {
    return { value: isAhCandidate(record) && record.aShareMarketCapRankEligible === true ? record.aShareMarketCapAtA1RmbBn : null, type: "number" };
  }
  if (field === "listingMarketCapHkdBn") {
    return { value: record.listingMarketCapSampleEligible === true && typeof record.listingMarketCapHkdBn === "number" ? record.listingMarketCapHkdBn : null, type: "number" };
  }
  if (field === "noticeDate" && record.transactionDisclosures?.kind === "reverse_takeover_filing_notice") {
    return { value: asDateValue(record.transactionDisclosures.signedDate), type: "number" };
  }
  if (field === "csrcReceivedDate") {
    return { value: asDateValue(record.csrcReceivedDate || record.csrcFirstReceivedDate || record.csrcCurrentReceivedDate), type: "number" };
  }
  if (field === "hkexListingDate") return { value: asDateValue(listingOrCompletionDate(record)), type: "number" };
  if (field.endsWith("Date")) return { value: asDateValue(record[field]), type: "number" };
  return { value: record[field], type: typeof record[field] === "number" ? "number" : "text" };
}

function isMissingSortKey(key) {
  const value = key.value;
  if (value === null || value === undefined || value === "") return true;
  if (typeof value === "number") return Number.isNaN(value);
  const normalized = String(value).trim().toLowerCase();
  return ["待补", "待补充", "待披露", "pending", "n/a", "not applicable", "不适用"].includes(normalized);
}

function compareSortKeys(aKey, bKey) {
  if (aKey.type === "number" && bKey.type === "number") return aKey.value - bKey.value;
  return String(aKey.value).localeCompare(String(bKey.value), "zh-Hans", { numeric: true, sensitivity: "base" });
}

function getFilteredRecords() {
  const rows = getBaseFilteredRecords().filter(r=>!state.cohort||p0CohortEntry(r)?.month===state.cohort);
  const direction = state.sortDir === "asc" ? 1 : -1;
  const decorated = rows.map((record) => {
    const key = sortKey(record, state.sortField);
    return { record, key, missing: isMissingSortKey(key), name: String(record.issuerName) };
  });
  decorated.sort((a, b) => {
    if (a.missing && b.missing) return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
    if (a.missing) return 1;
    if (b.missing) return -1;
    const compared = compareSortKeys(a.key, b.key);
    if (compared !== 0) return compared * direction;
    return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  });
  return decorated.map((item) => item.record);
}

function getUniqueOptions(getter) {
  const values = new Set();
  for (const record of state.data.records) {
    const raw = getter(record);
    const list = Array.isArray(raw) ? raw : [raw];
    for (const value of list) {
      if (value && value !== "待抽取" && value !== "Pending extraction") values.add(value);
    }
  }
  return [...values].sort((a, b) => a.localeCompare(b, "zh-Hans", { sensitivity: "base" }));
}

function populateSelect(id, options, currentValue, allLabel, stateKey) {
  const select = document.getElementById(id);
  select.innerHTML = [
    `<option value="all">${escapeHtml(allLabel)}</option>`,
    ...options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`)
  ].join("");
  const valid = options.includes(currentValue);
  select.value = valid ? currentValue : "all";
  if (!valid && stateKey && state[stateKey] !== "all") state[stateKey] = "all";
}

function populateFilters() {
  const structureOptions = ["a_h", "h_share", "red_chip", "de_spac", "hdr", "other"]
    .filter((key) => state.data.records.some((record) => issuerTypeKey(record) === key));
  const regimeOptions = [
    ["18a", "18A 生物科技 (-B)"],
    ["18c", "18C 特专科技 (-P)"],
    ["wvr", "同股不同权 (-W · 8A)"],
    ["confidential", "保密递交 (密交)"],
    ["secondary", "第二上市 (-S · 19C)"],
  ].filter(([key]) => state.data.records.some((record) => recordMatchesRegimeFilter(record, key)));
  const validKeys = new Set(["all", ...structureOptions, ...regimeOptions.map(([k]) => k)]);
  const structureSelect = document.getElementById("structureFilter");
  if (state.structure !== "all" && !validKeys.has(state.structure)) state.structure = "all";
  structureSelect.innerHTML = [
    `<option value="all">全部类型</option>`,
    `<optgroup label="架构与上市地">`,
    ...structureOptions.map((key) => {
      const info = issuerTypeInfo(key);
      return `<option value="${escapeHtml(key)}">${escapeHtml(info.primary)} · ${escapeHtml(info.secondary)}</option>`;
    }),
    `</optgroup>`,
    ...(regimeOptions.length
      ? [
          `<optgroup label="上市章节与股份后缀">`,
          ...regimeOptions.map(([key, label]) => `<option value="${escapeHtml(key)}">${escapeHtml(label)}</option>`),
          `</optgroup>`,
        ]
      : []),
  ].join("");
  structureSelect.value = validKeys.has(state.structure) ? state.structure : "all";
  populateSelect("industryFilter", getUniqueOptions((record) => record.csrcIndustryTags || []), state.industry, "全部行业", "industry");
  const sponsorOptions = getUniqueOptions((record) => sponsorLabels(record));
  if (state.sponsor !== "all" && !sponsorOptions.includes(state.sponsor)) {
    const shortName = sponsorShortName(state.sponsor);
    if (sponsorOptions.includes(shortName)) state.sponsor = shortName;
  }
  populateSelect("sponsorFilter", sponsorOptions, state.sponsor, "全部保荐人", "sponsor");
}

function renderTrackerExcludeBar() {
  const bar = document.getElementById("trackerExcludeBar");
  if (!bar || !state.data?.records) return;
  const activeSet = new Set(parseTrackerExcludes());
  const prePool = getBaseFilteredRecords({ ignoreExcludes: true });
  const chipsHtml = TRACKER_EXCLUDE_OPTIONS.map((opt) => {
    const count = prePool.filter((r) => recordMatchesTrackerExclusion(r, opt.key)).length;
    const isExcluded = activeSet.has(opt.key);
    return `<button type="button" class="tracker-exclude-chip${isExcluded ? " is-excluded" : ""}" data-exclude-toggle="${escapeHtml(opt.key)}" aria-pressed="${isExcluded}" title="${escapeHtml((isExcluded ? "点击恢复纳入：" : "点击在当前筛选基础上剔除：") + opt.fullLabel)}">${isExcluded ? "✕ 已排除 " : "排除 "}${escapeHtml(opt.label)} <span class="col-num">${count}</span></button>`;
  }).join("");
  const clearBtn = activeSet.size
    ? `<button type="button" class="tracker-exclude-clear" data-exclude-clear>恢复全部类型</button>`
    : "";
  bar.innerHTML = `<span class="tracker-exclude-kicker">样本剔除（保留其余筛选并重算耗时）：</span><div class="tracker-exclude-chips">${chipsHtml}${clearBtn}</div>`;
}

function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2) return sorted[middle];
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

function paceQuarterReception(records, asOf, quarter) {
 const utcDay=d=>{
  if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return null;
  const t=Date.parse(d+'T00:00:00Z');
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===d?t/864e5:null;
 };
 const end=utcDay(asOf);
 const pool=[];
 if(end===null)return {eligible:0,total:0,success:0,median:null};
 for(const r of records){
  if(r.csrcFilingApplicability==='not_required'||r.status==='not_required')continue;
  const a1=r.currentA1Date||r.a1Date;
  const start=utcDay(a1);
  if(start===null||start>end||Math.ceil(Number(a1.slice(5,7))/3)!==quarter||a1.slice(0,4)!==asOf.slice(0,4))continue;
  const received=r.csrcCurrentReceivedDateIsAsOf===true?null:utcDay(r.csrcCurrentReceivedDate);
  pool.push({age:end-start,lag:received!==null&&received>=start&&received<=end?received-start:null});
 }
 const mature=pool.filter(x=>x.age>=90);
 return {eligible:mature.length,total:pool.length,success:mature.filter(x=>x.lag!==null&&x.lag<=90).length,
     median:median(pool.map(x=>x.lag).filter(Number.isFinite))};
}

function durationValueForStats(record, metric) {
  return timingSample(record, metric.metric, dayMetricField(metric.metric), dayMetricField("currentA1ToReceived"),
    record.practicalStage || (record.hkexListingDate ? "listed" : state.hkexStage), record.hkexListingDate, state.data?.meta?.csrcRegimeEffectiveDate);
}

function statsFor(records, metric) {
  const entries = records
    .map((record) => ({ record, value: durationValueForStats(record, metric) }))
    .filter((entry) => typeof entry.value === "number")
    .sort((a, b) => a.value - b.value || String(a.record.issuerName).localeCompare(String(b.record.issuerName), "en", { sensitivity: "base" }));
  if (!entries.length) {
    return { count: 0, average: null, median: null, min: null, max: null, minRecord: null, maxRecord: null };
  }
  const values = entries.map((entry) => entry.value);
  const total = values.reduce((sum, value) => sum + value, 0);
  const minEntry = entries[0];
  const maxEntry = entries.find((entry) => entry.value === values[values.length - 1]);
  return {
    count: values.length,
    average: total / values.length,
    median: median(values),
    min: minEntry.value,
    max: maxEntry.value,
    minRecord: minEntry.record,
    maxRecord: maxEntry.record
  };
}

function statRecordLabel(record) {
  if (!record) return "";
  const names = nameParts(record);
  return names.primary || names.secondary || record.issuerName || record.id || "";
}

function renderExtremeStat(label, value, record, metric, sortDir) {
  if (!record || typeof value !== "number") {
    return `<div><span>${escapeHtml(label)}</span><strong>${formatDayValue(value)}</strong></div>`;
  }
  const recordLabel = statRecordLabel(record);
  return `
    <div>
      <span>${escapeHtml(label)}</span>
      <button
        class="metric-extreme-link"
        type="button"
        data-record-id="${escapeHtml(record.id)}"
        data-sort-field="${escapeHtml(dayMetricField(metric.metric))}"
        data-sort-dir="${escapeHtml(sortDir)}"
        title="按该口径排序并定位 ${escapeHtml(recordLabel)}"
      >
        <strong>${formatDayValue(value)}</strong>
        <small>${escapeHtml(recordLabel)}</small>
      </button>
    </div>
  `;
}

function renderDurationMetric(metric, stats) {
  const regimeStart = state.data?.meta?.csrcRegimeEffectiveDate || "2023-03-31";
  const isListingMetric = metric.metric === "a1ToListing";
  const startLabel = isListingMetric
    ? `仅纳入上市日≥${regimeStart}且日期顺序有效样本；密交/疑似密交/De-SPAC/HDR剔除`
    : (
      state.hkexStage === "listed"
        ? `已上市页仅纳入上市日≥${regimeStart}且日期顺序有效样本`
        : `纳入所有日期齐全且顺序有效样本 · CSRC口径≥${regimeStart}`
    );
  const metricNote = `${metric.note} · ${dayBasisNote()}`;
  const caption = stats.count
    ? `${startLabel} · ${integerFormatter.format(stats.count)} 条样本 · 平均/中位/最低/最高 · ${metricNote}`
    : `${startLabel} 暂无可统计样本 · ${metricNote}`;
  const statValue = (value) => formatDayValue(value);
  return `
    <article class="metric metric-wide duration-card">
      <div class="metric-title">
        <span class="metric-zh">${escapeHtml(metric.labelZh)}</span>
        <span class="metric-en">${escapeHtml(metric.labelEn)}</span>
      </div>
      <div class="duration-core">
        <span>平均天数</span>
        <strong>${statValue(stats.average)}</strong>
      </div>
      <div class="metric-stat-grid">
        <div><span>中位</span><strong>${statValue(stats.median)}</strong></div>
        ${renderExtremeStat("最低", stats.min, stats.minRecord, metric, "asc")}
        ${renderExtremeStat("最高", stats.max, stats.maxRecord, metric, "desc")}
      </div>
      <div class="metric-caption">${caption}</div>
    </article>
  `;
}

function p0NiceStep(rawMax) {
 const steps=[15,20,30,40,50,60,80,100,120,150,200,250,300,400,500,600];
 return steps.find(s=>s*3>=Math.max(30,rawMax))||Math.ceil(rawMax/300)*100;
}

let paceFullBaselineMemo = { key: "", total: null, byMonth: null, rawMax: 30 };
function getPaceFullSampleBaseline() {
  const recs = state.data?.records || [];
  const key = `${state.data?.meta?.generatedAt || ""}|${recs.length}|${state.hkexStage}|${state.cohortMetric}|${state.dayCountMode}`;
  if (paceFullBaselineMemo.key === key && paceFullBaselineMemo.byMonth) return paceFullBaselineMemo;
  const stageRecs = state.hkexStage === "all" ? recs : recs.filter(r => hkexListingStage(r) === state.hkexStage);
  const groups = p0Cohorts(stageRecs);
  const byMonth = new Map(groups.map(g => [g.month, g]));
  const done = [], wait = [];
  for (const r of stageRecs) {
    const e = p0CohortEntry(r);
    if (!e) continue;
    (e.pending ? wait : done).push(e.days);
  }
  done.sort((a, b) => a - b);
  wait.sort((a, b) => a - b);
  const total = {
    totalN: done.length + wait.length,
    doneN: done.length,
    waitN: wait.length,
    pts: done,
    mid: p0Quantile(done, 0.5),
    p25: p0Quantile(done, 0.25),
    p75: p0Quantile(done, 0.75),
    wait: p0Quantile(wait, 0.5),
  };
  const rawMax = Math.max(30, total.p75 || 0, ...groups.flatMap(g => [g.p75 || 0, ...(g.pts || [])]));
  paceFullBaselineMemo = { key, total, byMonth, rawMax };
  return paceFullBaselineMemo;
}

function renderMetrics() {
 const records=getBaseFilteredRecords(),root=document.getElementById('metricsGrid'),groups=p0Cohorts(records);
 const activeExcludes=parseTrackerExcludes();
 const baseline=getPaceFullSampleBaseline();
 const baseTotal=baseline.total;
 const isFiltered=Boolean(
  String(state.query||'').trim() ||
  state.status!=='all' ||
  state.structure!=='all' ||
  state.industry!=='all' ||
  state.sponsor!=='all' ||
  activeExcludes.length>0 ||
  state.dateFrom || state.dateTo || state.marketCapMin!=='' || state.marketCapMax!==''
 );
 const labels=(state.hkexStage==='applying'||state.hkexStage==='other')?{a1ToReceived:'A1 至接收',a1ToNotice:'A1 至备案完成'}:{a1ToReceived:'A1 至接收',a1ToNotice:'A1 至备案完成',a1ToListing:'A1 至上市'};
 const allLabels={a1ToReceived:'A1 至接收',a1ToNotice:'A1 至备案完成',receivedToNotice:'接收至备案',a1ToListing:'A1 至上市'};
 const pairs=records.map(r=>({record:r,entry:p0CohortEntry(r)})).filter(x=>x.entry);
 const donePairs=pairs.filter(x=>!x.entry.pending).sort((a,b)=>a.entry.days-b.entry.days||String(a.record.issuerName).localeCompare(String(b.record.issuerName),'en',{sensitivity:'base'}));
 const done=donePairs.map(x=>x.entry.days);
 const waitPairs=pairs.filter(x=>x.entry.pending).sort((a,b)=>a.entry.days-b.entry.days);
 const wait=waitPairs.map(x=>x.entry.days);
 const totalN=pairs.length,doneN=done.length,waitN=wait.length;
 const allMid=p0Quantile(done,.5),allP25=p0Quantile(done,.25),allP75=p0Quantile(done,.75),allAvg=doneN?done.reduce((a,b)=>a+b,0)/doneN:null,allWait=p0Quantile(wait,.5);
 const fastest=donePairs[0]||null;
 const slowest=donePairs.length?donePairs.find(x=>x.entry.days===donePairs[donePairs.length-1].entry.days):null;
 const sortFieldForMetric=dayMetricField(state.cohortMetric);
 // Lock axisMax against full-sample baseline when filtered so watermark comparison shares identical scale
 const filteredRawMax=Math.max(30,allP75||0,...groups.flatMap(g=>[g.p75||0,...(g.pts||[])]));
 const rawMax=isFiltered?Math.max(baseline.rawMax,filteredRawMax,(totalN>0&&totalN<=5?Math.max(...wait,0):0)):filteredRawMax;
 const step=p0NiceStep(rawMax),axisMax=step*3,scalePct=84;
 const pos=v=>Math.min(scalePct,Math.max(0,v/axisMax*scalePct));
 const basisText=state.dayCountMode==='business'?'工作日':'自然日';

 // Map waiting pairs by month only when narrowed to <=5 cases so pending applicants show their batch position
 const waitByMonth=new Map();
 if(isFiltered&&totalN>0&&totalN<=5){
  for(const wp of waitPairs){
   if(!waitByMonth.has(wp.entry.month))waitByMonth.set(wp.entry.month,[]);
   waitByMonth.get(wp.entry.month).push(wp);
  }
 }

 const extremeCell=(kicker,item,dir)=>item
  ? `<button type="button" class="stat-cell is-clickable cohort-extreme-btn" data-record-id="${escapeHtml(item.record.id)}" data-sort-field="${escapeHtml(sortFieldForMetric)}" data-sort-dir="${dir}" title="定位并查看 ${escapeHtml(statRecordLabel(item.record))}"><span class="stat-label">${kicker} ↗</span><strong class="stat-val col-num">${formatDayValue(item.entry.days)}d</strong><small class="stat-sub">${escapeHtml(statRecordLabel(item.record))}</small></button>`
  : `<div class="stat-cell"><span class="stat-label">${kicker}</span><strong class="stat-val col-num">—</strong><small class="stat-sub">暂无办结样本</small></div>`;

 let excludeCompareStrip='';
 if(activeExcludes.length){
  const preRecords=getBaseFilteredRecords({ignoreExcludes:true});
  const prePairs=preRecords.map(r=>({record:r,entry:p0CohortEntry(r)})).filter(x=>x.entry);
  const preDone=prePairs.filter(x=>!x.entry.pending).map(x=>x.entry.days).sort((a,b)=>a-b);
  const preWait=prePairs.filter(x=>x.entry.pending).map(x=>x.entry.days).sort((a,b)=>a-b);
  const preMid=p0Quantile(preDone,.5),preWaitMid=p0Quantile(preWait,.5);
  const removedN=preRecords.length-records.length;
  const excludedLabelTxt=activeExcludes.map(k=>TRACKER_EXCLUDE_OPTIONS.find(o=>o.key===k)?.fullLabel||k).join('、');
  const midDelta=(doneN&&preDone.length&&allMid!=null&&preMid!=null)?Math.round((allMid-preMid)*10)/10:null;
  const deltaBadge=midDelta===null?'':midDelta===0?'（与剔除前持平）':`（较剔除前 ${midDelta>0?'+':''}${formatDayValue(midDelta)}d）`;
  const nonCohortOnly=doneN===preDone.length&&waitN===preWait.length&&activeExcludes.every(k=>k==='confidential'||k==='special');
  excludeCompareStrip=`<div class="cohort-exclude-summary" role="status">
   <div class="cohort-exclude-left">
    <span class="cohort-exclude-tag">已启用剔除对照</span>
    <span>已剔除 <strong>${escapeHtml(excludedLabelTxt)}</strong>（移出 <strong>${removedN}</strong> 家，当前保留 <strong>${records.length}</strong> / ${preRecords.length} 家）</span>
   </div>
   <div class="cohort-exclude-right col-num">
    <span>${escapeHtml(allLabels[state.cohortMetric]||'当前阶段')}中位 <strong>${doneN?formatDayValue(allMid)+'d':'—'}</strong> vs 剔除前 ${preDone.length?formatDayValue(preMid)+'d':'—'}${deltaBadge} · 均值 ${doneN?formatDayValue(allAvg)+'d':'—'}${doneN>=5?` · P25–P75 ${formatDayValue(allP25)}–${formatDayValue(allP75)}d`:''}${waitN||preWait.length?` · 在途中位 ${waitN?formatDayValue(allWait)+'d':'—'}（前 ${preWait.length?formatDayValue(preWaitMid)+'d':'—'}）`:''}${nonCohortOnly?' · 注：密交/特殊路径默认不计入标准 A1 分位，列表与计数已剔除':''}</span>
    <button type="button" class="action-link-btn" data-exclude-clear>恢复全部 ×</button>
   </div>
  </div>`;
 }

 const overallMidWatermark=isFiltered&&baseTotal?.doneN&&baseTotal.mid!=null
  ? (() => {
      const diff=doneN&&allMid!=null?Math.round((allMid-baseTotal.mid)*10)/10:null;
      const diffTxt=diff===null?'':diff===0?' · 与全样本持平':` · ${diff<0?`快 ${formatDayValue(Math.abs(diff))}d`:`慢 +${formatDayValue(diff)}d`}`;
      return ` <em class="stat-wm-ref" title="未筛选同阶段全样本中位 ${formatDayValue(baseTotal.mid)}d（n=${baseTotal.doneN}）">全样本 ${formatDayValue(baseTotal.mid)}d${diffTxt}</em>`;
    })()
  : '';

 const overallStrip=`<div class="terminal-stat-strip cohort-overall-strip">
  <div class="stat-cell"><span class="stat-label">${isFiltered?'当前筛选中位':'全样本总中位'}（${basisText} · 自 A1 起算）</span><strong class="stat-val col-num">${doneN?formatDayValue(allMid)+'d':'—'}${overallMidWatermark}</strong>${doneN>=5?`<small class="stat-sub">P25–P75 ${formatDayValue(allP25)}–${formatDayValue(allP75)}d · 均值 ${formatDayValue(allAvg)}d</small>`:doneN?`<small class="stat-sub">小样本（${doneN} 宗 · 均值 ${formatDayValue(allAvg)}d）</small>`:`<small class="stat-sub">暂无已办结样本${isFiltered&&baseTotal?.mid!=null?` · 全样本 P25–P75 ${formatDayValue(baseTotal.p25)}–${formatDayValue(baseTotal.p75)}d`:''}</small>`}</div>
  <div class="stat-cell"><span class="stat-label">有效统计总数</span><strong class="stat-val col-num">${totalN} 宗${isFiltered&&baseTotal?` <em class="stat-wm-ref">/ 全样本 ${baseTotal.totalN}</em>`:''}</strong><small class="stat-sub">已办结 ${doneN} 宗${waitN?` · 在途 ${waitN} 宗（自 A1 已等中位 ${formatDayValue(allWait)}d）`:' · 无在途'}</small></div>
  ${extremeCell('最快办结',fastest,'asc')}
  ${extremeCell('最长办结',slowest,'desc')}
 </div>`;

 let paceIntelStrip='';
 if(state.data?.records?.length){
  const allRecs=state.data.records.filter(r=>(!activeExcludes.length||!activeExcludes.some(k=>recordMatchesTrackerExclusion(r,k)))&&(state.structure==='all'||recordMatchesRegimeFilter(r,state.structure)));
  const applyingRecs=allRecs.filter(r=>hkexListingStage(r)==='applying');
  const consultRecs=applyingRecs.filter(r=>r.status==='regulator_opinion');
  const otherPendingRecs=applyingRecs.filter(r=>['waiting_received','csrc_received','supplement_requested'].includes(r.status));
  const waitRecvDays=list=>list.map(r=>p0Elapsed(r.csrcCurrentReceivedDate||r.csrcFirstReceivedDate||r.csrcReceivedDate,'calendar')).filter(x=>typeof x==='number'&&x>=0);
  const waitA1Days=list=>list.map(r=>p0Elapsed(r.currentA1Date||r.a1Date,'calendar')).filter(x=>typeof x==='number'&&x>=0);
  const cRecvMed=p0Quantile(waitRecvDays(consultRecs),0.5),cA1Med=p0Quantile(waitA1Days(consultRecs),0.5);
  const oRecvMed=p0Quantile(waitRecvDays(otherPendingRecs),0.5),oA1Med=p0Quantile(waitA1Days(otherPendingRecs),0.5);
  const suppN=applyingRecs.filter(r=>r.status==='supplement_requested').length;
  const recvN=applyingRecs.filter(r=>r.status==='csrc_received').length;
  const waitN0=applyingRecs.filter(r=>r.status==='waiting_received').length;
  const paceAsOf=state.data.meta.generatedAt.slice(0,10);
  const paceYear=paceAsOf.slice(0,4), lastQ=Math.ceil(Number(paceAsOf.slice(5,7))/3);
  const qStats=Array.from({length:lastQ},(_,i)=>{
   const q=i+1;
   const reception=paceQuarterReception(allRecs,paceAsOf,q);
   const listedQ=allRecs.filter(r=>hkexListingStage(r)==='listed'&&r.hkexListingDate?.slice(0,4)===paceYear&&
       Math.ceil(Number(r.hkexListingDate.slice(5,7))/3)===q&&r.hkexListingDate<=paceAsOf);
   const listVals=listedQ.map(r=>timingSample(r,'a1ToListing','calendarDaysA1ToListing','calendarDaysCurrentA1ToReceived','listed',r.hkexListingDate,state.data?.meta?.csrcRegimeEffectiveDate)).filter(x=>typeof x==='number');
   return {q:'Q'+q,rec90:reception.eligible?Math.round(reception.success/reception.eligible*100):null,
       recMed:reception.median,eligible:reception.eligible,cohortN:reception.total,listN:listVals.length,listMed:p0Quantile(listVals,0.5)};
  });
  const consultActive=state.hkexStage==='applying'&&publicStatusKey(state.status)==='regulator_opinion';
  paceIntelStrip=`<div class="pace-intel-strip">
   <div class="pace-intel-card pace-consult-card">
    <div class="pace-intel-head"><span>部委征询分流对比（在审项目 · 统一自 A1 起算）</span><div class="pace-sub-pills">
     <button type="button" class="pace-mini-chip${consultActive?' is-active':''}" data-pace-filter-status="regulator_opinion">征询意见 ${consultRecs.length}</button>
     <button type="button" class="pace-mini-chip${state.hkexStage==='applying'&&publicStatusKey(state.status)==='supplement_requested'?' is-active':''}" data-pace-filter-status="supplement_requested">补材料 ${suppN}</button>
     <button type="button" class="pace-mini-chip${state.hkexStage==='applying'&&publicStatusKey(state.status)==='csrc_received'?' is-active':''}" data-pace-filter-status="csrc_received">已接收 ${recvN}</button>
     <button type="button" class="pace-mini-chip${state.hkexStage==='applying'&&publicStatusKey(state.status)==='waiting_received'?' is-active':''}" data-pace-filter-status="waiting_received">待接收 ${waitN0}</button>
    </div></div>
    <div class="pace-consult-split">
     <button type="button" class="pace-split-box is-consult${consultActive?' is-active':''}" data-pace-filter-status="regulator_opinion">
      <span class="pace-split-label">征询主管部门意见</span>
      <strong class="col-num">${consultRecs.length} 宗 · A1 后已等中位 ${cA1Med!=null?formatDayValue(cA1Med)+'d':'—'}</strong>
      <small class="col-num">其中接收后已等中位 ${cRecvMed!=null?formatDayValue(cRecvMed)+'d':'—'}</small>
     </button>
     <button type="button" class="pace-split-box is-other" data-pace-filter-status="all">
      <span class="pace-split-label">其他公开在审（补材料 / 已接收 / 待接收）</span>
      <strong class="col-num">${otherPendingRecs.length} 宗 · A1 后已等中位 ${oA1Med!=null?formatDayValue(oA1Med)+'d':'—'}</strong>
      <small class="col-num">其中接收后已等中位 ${oRecvMed!=null?formatDayValue(oRecvMed)+'d':'—'}</small>
     </button>
    </div>
   </div>
   <div class="pace-intel-card pace-quarter-card">
    <div class="pace-intel-head"><span>${paceYear} 季度节奏</span><small class="col-num">自然日口径 · ${activeExcludes.length||state.structure!=='all'?'当前样本口径':'全样本实证'}</small></div>
    <div class="pace-quarter-rows">
     <div class="pace-q-row">
      <span class="pace-q-label">A1 → 接收（90 日接收率 / 已接收中位）</span>
      <strong class="col-num">${qStats.map(s=>`${s.q} <em>${s.rec90!=null?s.rec90+'%':s.cohortN?'未满90日':'—'}</em> (${s.recMed!=null?formatDayValue(s.recMed)+'d':'—'})<small> ${s.eligible}/${s.cohortN} 宗满90日</small>`).join(' → ')}</strong>
     </div>
     <div class="pace-q-row">
      <span class="pace-q-label">A1 → 挂牌（按挂牌季度 · 中位用时）</span>
      <strong class="col-num">${qStats.map(s=>`${s.q} <em>${s.listMed!=null?formatDayValue(s.listMed)+'d':'—'}</em>`).join(' → ')}<small>（${qStats.map(s=>s.listN).join(' / ')} 宗）</small></strong>
     </div>
    </div>
   </div>
  </div>`;
 }

 let scopeContextNote='';
 if(state.hkexStage==='applying'&&(state.cohortMetric==='a1ToNotice'||state.cohortMetric==='receivedToNotice')&&state.data?.records?.length){
  const fullNoticeDone=state.data.records.filter(r=>(!activeExcludes.length||!activeExcludes.some(k=>recordMatchesTrackerExclusion(r,k)))&&typeof durationValueForStats(r,{metric:'a1ToNotice'})==='number').length;
  if(fullNoticeDone>doneN){
   scopeContextNote=`<div class="cohort-scope-hint"><span>当前范围为「上市申请中」，多数早先获发备案通知书的企业已挂牌上市。</span><button type="button" class="action-link-btn" data-hkex-stage="all">切换全口径含已上市（${fullNoticeDone} 宗 A1→备案完成样本）→</button></div>`;
  }
 }

 const renderGhostLayer=(ref)=>{
  if(!isFiltered||!ref||!(ref.n>=1||ref.doneN>=1)||ref.mid==null)return '';
  const rn=ref.n??ref.doneN;
  if(rn>=5&&ref.p25!=null&&ref.p75!=null){
   const gLeft=pos(ref.p25),gW=Math.max(1.2,pos(ref.p75)-pos(ref.p25));
   return `<i class="cohort-iqr-ghost" style="left:${gLeft}%;width:${gW}%"></i><i class="cohort-median-ghost" style="left:${pos(ref.mid)}%"></i>`;
  }
  return `<i class="cohort-median-ghost" style="left:${pos(ref.mid)}%"></i>`;
 };

 const buildCompareSuffix=(mid,pts,ref,monthKey)=>{
  if(!isFiltered||!ref||ref.mid==null)return '';
  const rn=ref.n??ref.doneN;
  if(!(rn>=1))return '';
  if(mid!=null){
   const d=Math.round((mid-ref.mid)*10)/10;
   let rankTxt='';
   if(pts?.length===1&&Array.isArray(ref.pts)&&ref.pts.length>=3){
    const fasterOrEq=ref.pts.filter(v=>v<=pts[0]).length;
    const pctRank=Math.max(1,Math.round(fasterOrEq/ref.pts.length*100));
    rankTxt=` · 批内前${pctRank}%`;
   }
   const deltaStr=d===0?'持平':(d<0?`${formatDayValue(d)}d`:`+${formatDayValue(d)}d`);
   const toneCls=d<-0.5?'is-faster':d>0.5?'is-slower':'';
   return ` <em class="cohort-wm-inline ${toneCls}" title="同批全样本中位 ${formatDayValue(ref.mid)}d（办结 ${rn} 宗）">/ 全样本 ${formatDayValue(ref.mid)}d (${deltaStr}${rankTxt})</em>`;
  }
  return ` <em class="cohort-wm-inline">全样本中位 ${formatDayValue(ref.mid)}d</em>`;
 };

 const trackContent=(n,p25,p75,mid,pts,ref,monthKey)=>{
  const ghostHtml=renderGhostLayer(ref);
  const cmpHtml=buildCompareSuffix(n>0?mid:null,pts,ref,monthKey);
  if(n>=5){
   const leftVal=pos(p25),widthVal=Math.max(1.2,pos(p75)-pos(p25));
   const maxRight=isFiltered&&ref?.p75!=null?Math.max(pos(p75),pos(ref.mid)):pos(p75);
   const labelLeft=Math.min(72,maxRight+1.5);
   return `${ghostHtml}<i class="cohort-iqr" style="left:${leftVal}%;width:${widthVal}%"></i><i class="cohort-median" style="left:${pos(mid)}%"></i><b class="cohort-inline-val" style="left:${labelLeft}%">${formatDayValue(mid)}d${cmpHtml}</b>`;
  }
  if(n>0){
   const maxDot=Math.max(...(pts||[mid||0]),...(isFiltered&&ref?.mid!=null?[ref.mid]:[]));
   const labelLeft=Math.min(70,pos(maxDot)+2);
   return `${ghostHtml}${(pts||[]).map(d=>`<i class="cohort-dot" style="left:${pos(d)}%" title="办结个案 ${formatDayValue(d)}d"></i>`).join('')}<b class="cohort-inline-val is-small-n" style="left:${labelLeft}%">${formatDayValue(mid)}d${cmpHtml}</b>`;
  }
  const mWaits=monthKey?waitByMonth.get(monthKey):null;
  if(mWaits?.length){
   const wDays=mWaits.map(x=>x.entry.days);
   const wMax=Math.max(...wDays,...(ref?.mid!=null?[ref.mid]:[]));
   const labelLeft=Math.min(68,pos(wMax)+2.2);
   const wMid=p0Quantile(wDays,0.5);
   const vsTxt=ref?.mid!=null?` <em class="cohort-wm-inline">/ 同批办结中位 ${formatDayValue(ref.mid)}d</em>`:'';
   return `${ghostHtml}${mWaits.map(w=>`<i class="cohort-wait-diamond" style="left:${pos(w.entry.days)}%" title="${escapeHtml(statRecordLabel(w.record))}：在途已等 ${formatDayValue(w.entry.days)}d"></i>`).join('')}<b class="cohort-inline-val is-waiting-focus" style="left:${labelLeft}%">在途 ${formatDayValue(wMid)}d${vsTxt}</b>`;
  }
  if(isFiltered&&ref?.mid!=null){
   const labelLeft=Math.min(74,pos(ref.p75??ref.mid)+1.6);
   return `${ghostHtml}<b class="cohort-inline-val is-ghost-only" style="left:${labelLeft}%">尚无办结 <em class="cohort-wm-inline">/ 全样本 ${formatDayValue(ref.mid)}d</em></b>`;
  }
  return '<span class="cohort-none-label">尚无办结</span>';
 };

 const totalDoneWatermark=isFiltered&&baseTotal&&baseTotal.totalN!==totalN?`<small class="cohort-wm-col">全样本 ${baseTotal.doneN}/${baseTotal.totalN}</small>`:'';
 const totalTrack=totalN?`<div class="cohort-month cohort-total-row${isFiltered?' has-watermark':''}" title="${isFiltered?'当前筛选合计':'全样本总计'}：办结 ${doneN}/${totalN}${doneN?`；中位 ${formatDayValue(allMid)}d`:''}${isFiltered&&baseTotal?.mid!=null?`（全样本中位 ${formatDayValue(baseTotal.mid)}d，办结 ${baseTotal.doneN}/${baseTotal.totalN}）`:''}"><time>${isFiltered?'当前筛选合计':'全样本总计'}</time><span class="cohort-track">${trackContent(doneN,allP25,allP75,allMid,done,baseTotal,'')}</span><span class="cohort-done-col col-num"><span>办结 ${doneN}/${totalN}</span>${totalDoneWatermark}</span><span class="cohort-wait-col col-num">${waitN?`在途 ${waitN} · ≥${formatDayValue(allWait)}d`:'全部办结'}</span></div>`:'';

 root.innerHTML=`<section class="cohort-panel${state.cohortCollapsed?' is-collapsed':''}"><header><div class="cohort-header-left"><nav aria-label="监管阶段">${Object.entries(labels).map(([k,label])=>`<button type="button" data-cohort-metric="${k}" aria-pressed="${state.cohortMetric===k}">${label}</button>`).join('')}</nav></div><button type="button" class="cohort-toggle-btn" data-cohort-collapse aria-label="${state.cohortCollapsed?'展开月度图':'收起月度图'}" aria-expanded="${!state.cohortCollapsed}">${state.cohortCollapsed?(allLabels[state.cohortMetric]||'趋势图')+' · 展开趋势图 ↓':'收起趋势图 ↑'}</button></header>${overallStrip}${excludeCompareStrip}${paceIntelStrip}${scopeContextNote}${state.cohortCollapsed?p0FoldedCohort(records):`<div class="cohort-labels"><span>A1 递表月</span><span class="cohort-track cohort-axis-track" aria-hidden="true">${[0,step,step*2,step*3].map(t=>`<i class="axis-tick" style="left:${pos(t)}%">${t?t+'d':'0'}</i>`).join('')}</span><span class="col-num">已办结</span><span class="col-num">在途进度</span></div>${totalTrack}<div class="cohort-months">${groups.length?groups.map(g=>{const bRef=baseline.byMonth.get(g.month);const wmCol=isFiltered&&bRef&&bRef.N!==g.N?`<small class="cohort-wm-col">全样本 ${bRef.n}/${bRef.N}</small>`:'';return `<button type="button" class="cohort-month${state.cohort===g.month?' is-active':''}${isFiltered?' has-watermark':''}" data-cohort-month="${g.month}" title="${g.month}：当前办结 ${g.n}/${g.N}${g.n?`，中位 ${formatDayValue(g.mid)}d，P25–P75 ${formatDayValue(g.p25)}–${formatDayValue(g.p75)}d`:'（尚无办结）'}${isFiltered&&bRef?` ｜ 全样本办结 ${bRef.n}/${bRef.N}${bRef.mid!=null?`，中位 ${formatDayValue(bRef.mid)}d`:''}`:''}${g.wait!==null?`；在途 ${g.pending} 家，中位已等 ${formatDayValue(g.wait)} 天`:''}"><time>${g.month}</time><span class="cohort-track">${trackContent(g.n,g.p25,g.p75,g.mid,g.pts,bRef,g.month)}</span><span class="cohort-done-col col-num"><span>办结 ${g.n}/${g.N}</span>${wmCol}</span><span class="cohort-wait-col col-num">${g.pending?`在途 ${g.pending} · ≥${formatDayValue(g.wait)}d`:'全部办结'}</span></button>`;}).join(''):'<span class="cohort-empty-msg">当前筛选暂无有效月度样本</span>'}</div><p class="cohort-key"><span><i class="legend-swatch is-solid"></i>已办结四分位与中位 (n≥5)　<i class="legend-swatch is-dot"></i>小样本实证点 (1≤n&lt;5)${isFiltered?'　<i class="legend-swatch is-ghost"></i>浅印水印：同批全样本基准':''}　右列单列在途与已等下限</span><span>${state.cohort?`<button type="button" class="cohort-clear-btn" data-cohort-month="">显示全部月份 (${state.cohort} ×)</button>`:''}<time>截至 ${state.data.meta.generatedAt.slice(0,10)}</time></span></p>`}</section>`;
}

// Row-level reading stays separate from cohort eligibility: an HKEX application
// lapse is not a CSRC filing disposition, and an old notice is not a new-round end.
function trackerNoticeWait(record) {
  if(hkexListingStage(record)!=="applying"||record.csrcFilingRequired!==true||
     !["csrc_received","regulator_opinion","supplement_requested","waiting_received"].includes(record.status)||
     (record.noticeDate&&!record.noticeSupersededByCurrentFiling)) return null;
  const current=record.csrcCurrentReceivedDate;
  const historic=record.csrcReceivedDate||record.csrcFirstReceivedDate;
  const start=current?(!record.csrcCurrentReceivedDateIsAsOf?current:null):
    (!record.noticeSupersededByCurrentFiling&&!record.csrcReceivedDateIsAsOf&&!record.csrcFirstReceivedDateIsAsOf?historic:null);
  if(!start) return {days:null,label:record.status==="waiting_received"?"待接收":"接收日未披露",detail:"通知耗时自公开的备案接收日起计"};
  if(record.noticeSupersededByCurrentFiling&&start<=record.noticeDate) return null;
  const asOf=state.data?.meta?.generatedAt?.slice(0,10)||P0_WAITING.asOf;
  const isStale=(record.timelineFlags||[]).includes("csrc_status_absent_from_latest_official_snapshot");
  const reference=isStale?record.csrcCurrentStatusSourceSnapshotDate:asOf;
  const days=reference&&reference<=asOf?p0Elapsed(start,state.dayCountMode,reference):null;
  if(typeof days!=="number")return null;
  return {days,label:isStale?"上次披露":"已等",detail:`${start} 接收 · 截至 ${reference} · ${isStale?"最后一次可核的备案状态":"当前备案轮次"}`};
}
function trackerA1Wait(record) {
  if(hkexListingStage(record)!=="applying"||record.csrcFilingRequired!==true||
     !["csrc_received","regulator_opinion","supplement_requested","waiting_received"].includes(record.status)||
     (record.noticeDate&&!record.noticeSupersededByCurrentFiling)) return null;
  const start=record.noticeSupersededByCurrentFiling?(record.currentA1Date||null):(record.a1Date||record.currentA1Date);
  if(!start) return null;
  const asOf=state.data?.meta?.generatedAt?.slice(0,10)||P0_WAITING.asOf;
  const isStale=(record.timelineFlags||[]).includes("csrc_status_absent_from_latest_official_snapshot");
  const reference=isStale?record.csrcCurrentStatusSourceSnapshotDate:asOf;
  const days=reference&&reference<=asOf?p0Elapsed(start,state.dayCountMode,reference):null;
  if(typeof days!=="number")return null;
  return {days,label:isStale?"上次披露":"已等",detail:`${start} 递交 A1 · 截至 ${reference} · ${isStale?"最后一次可核的备案状态":"当前申报轮次"}`};
}
function trackerRowDays(record,metric) {
  const done=durationValueForStats(record,{metric});
  if(typeof done==="number") return {days:done,label:"",detail:""};
  if(metric==="a1ToNotice"){
    const a1w=trackerA1Wait(record);
    if(a1w)return a1w;
  }
  if(metric==="receivedToNotice"){
    const notice=trackerNoticeWait(record);
    if(notice)return notice;
  }
  const entry=typeof p0CohortEntry==="function"?p0CohortEntry(record,metric):null;
  return entry?.pending?{days:entry.days,label:"已等",detail:""}:{days:null,label:"",detail:""};
}
function renderDays(record) {
 const rawMetric=state.cohortMetric||'a1ToReceived';
 const metric=rawMetric==='receivedToNotice'?'a1ToNotice':rawMetric;
 const entry=typeof p0CohortEntry==='function'?p0CohortEntry(record,metric):null;
 const disp=(m)=>{
  const s=durationValueForStats(record,{metric:m});
  if(typeof s==='number')return s;
  if(typeof durationValueForDisplay==='function'&&!record.noticeSupersededByCurrentFiling){
   const d=durationValueForDisplay(record,m);
   if(typeof d==='number')return d;
  }
  return null;
 };
 const v=disp(metric);
 const vRecv=metric==='a1ToReceived'?v:disp('a1ToReceived');
 const vNotice=metric==='a1ToNotice'?v:disp('a1ToNotice');
 const vRecvNotice=disp('receivedToNotice');
 if(metric==='a1ToNotice'){
  const rowWait=(typeof vNotice==='number'||typeof trackerRowDays!=='function')?null:trackerRowDays(record,'a1ToNotice');
  const recWait=(typeof vNotice==='number'||typeof trackerNoticeWait!=='function')?null:trackerNoticeWait(record);
  const mainTxt=typeof vNotice==='number'
   ? 'A1→备案 '+formatDayValue(vNotice)+'d'
   : (typeof rowWait?.days==='number'?`${rowWait.label?rowWait.label+' ':''}${formatDayValue(rowWait.days)}d`:(rowWait?.label||'—'));
  const subTxt=typeof vNotice==='number'
   ? (typeof vRecvNotice==='number'?'接收→备案 '+formatDayValue(vRecvNotice)+'d':'')
   : (typeof recWait?.days==='number'?`接收→备案 ${recWait.label||'已等'} ${formatDayValue(recWait.days)}d`:(recWait?.label?`接收状态：${recWait.label}`:''));
  const tipAttr=(rowWait?.detail||recWait?.detail)?` title="${escapeHtml([rowWait?.detail,recWait?.detail].filter(Boolean).join(' ｜ '))}"`:'';
  if(!subTxt)return `<span class="single-days"${tipAttr}>${mainTxt}</span>`;
  return `<div class="days-stack"${tipAttr}><span class="single-days">${mainTxt}</span><small class="days-sub">${escapeHtml(subTxt)}</small></div>`;
 }
 if(metric==='a1ToListing'){
  const mainTxt=typeof v==='number'?formatDayValue(v)+'d':entry?.pending?'已等 '+formatDayValue(entry.days)+'d':'—';
  const subTxt=typeof vNotice==='number'
   ? 'A1→备案 '+formatDayValue(vNotice)+'d'+(typeof vRecvNotice==='number'?' · 接收→备案 '+formatDayValue(vRecvNotice)+'d':'')
   : '';
  if(!subTxt)return `<span class="single-days">${mainTxt}</span>`;
  return `<div class="days-stack"><span class="single-days">${mainTxt}</span><small class="days-sub">${subTxt}</small></div>`;
 }
 const mainTxt=typeof vRecv==='number'?formatDayValue(vRecv)+'d':entry?.pending?'已等 '+formatDayValue(entry.days)+'d':'—';
 if(typeof vNotice==='number'){
  const subTxt='A1→备案 '+formatDayValue(vNotice)+'d'+(typeof vRecvNotice==='number'?'（接收→备案 '+formatDayValue(vRecvNotice)+'d）':'');
  return `<div class="days-stack"><span class="single-days">${typeof vRecv==='number'?'A1→接收 '+mainTxt:mainTxt}</span><small class="days-sub">${subTxt}</small></div>`;
 }
 return `<span class="single-days">${mainTxt}</span>`;
}

function renderPagination(total, pageCount, startIndex, endIndex) {
  const pagination = document.getElementById("paginationBar");
  pagination.innerHTML = `
    <div class="pagination-copy">
      <strong>第 ${formatNumber(startIndex + 1, "integer")}–${formatNumber(endIndex, "integer")} 条</strong>
      <span>共 ${formatNumber(total, "integer")} 家 · 第 ${formatNumber(state.page, "integer")} / ${formatNumber(pageCount, "integer")} 页</span>
    </div>
    <div class="pagination-actions">
      <button id="prevPage" type="button" ${state.page <= 1 ? "disabled" : ""}>上一页</button>
      <button id="nextPage" type="button" ${state.page >= pageCount ? "disabled" : ""}>下一页</button>
    </div>
  `;

  document.getElementById("prevPage").addEventListener("click", () => {
    state.page = Math.max(1, state.page - 1);
    syncUrl();
    renderRows();
  });
  document.getElementById("nextPage").addEventListener("click", () => {
    state.page = Math.min(pageCount, state.page + 1);
    syncUrl();
    renderRows();
  });
}

let lastModalTrigger = null;

function closeDetail(updateLocation=true) {
 const modal=document.getElementById('detailModal');if(!modal?.classList.contains('is-open'))return;
 modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';
 const focus=lastModalTrigger;lastModalTrigger=null;if(focus&&document.contains(focus))focus.focus({preventScroll:true});
 if(updateLocation!==false&&state.peek){state.peek='';const info=p0FromUrlInfo();if(info&&info.view===state.view&&!info.params.get('peek'))history.back();else syncUrl('replace');}
}

function openDetail(recordId, updateLocation=true, trigger=document.activeElement) {
 if(!state.data){ensureTrackerLoaded().then(()=>openDetail(recordId,updateLocation,trigger));return;}
 const record=getRecordsByIdMap().get(recordId);if(!record)return;
 if(updateLocation){p0SaveLocation(trigger);const from=location.pathname+location.search;state.peek=recordId;syncUrl('push',from);}
 state.selectedId=recordId;lastModalTrigger=trigger;renderDetail(record);
 const modal=document.getElementById('detailModal');modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('detailClose')?.focus();
}

function trapModalFocus(event) {
  const modal = document.getElementById("detailModal");
  if (!modal || !modal.classList.contains("is-open") || event.key !== "Tab") return;
  const focusable = modal.querySelectorAll("button, a[href], select, input, [tabindex]:not([tabindex='-1'])");
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function selectRecord(recordId, trigger=document.activeElement) {
  openDetail(recordId,true,trigger);
}

function focusRecordInTable(recordId, sortField, sortDir, shouldOpenDetail = false, trigger = null) {
  if (!recordId) return;
  state.sortField = sortField || state.sortField;
  if (daySortFields.includes(state.sortField)) state.daySortField = state.sortField;
  state.sortDir = sortDir === "asc" ? "asc" : "desc";
  state.selectedId = recordId;
  syncControls();
  const rows = getFilteredRecords();
  const index = rows.findIndex((record) => record.id === recordId);
  if (index >= 0) state.page = Math.floor(index / PAGE_SIZE) + 1;
  syncUrl();
  renderChrome();
  renderRows();
  window.requestAnimationFrame(() => {
    const row = [...document.querySelectorAll("#trackerRows [data-record-id]")]
      .find((item) => item.dataset.recordId === recordId);
    if (row) {
      row.classList.add("is-stat-focused");
      row.scrollIntoView({ block: "center", behavior: "smooth" });
      if (!shouldOpenDetail) row.focus({ preventScroll: true });
      window.setTimeout(() => row.classList.remove("is-stat-focused"), 1400);
    }
    if (shouldOpenDetail) openDetail(recordId, true, row || trigger || document.activeElement);
  });
}

function syncStatusCounts() {
  if (!state.data?.records) return;
  const savedStatus = state.status;
  state.status = "all";
  const base = getBaseFilteredRecords();
  state.status = savedStatus;
  const counts = { all: base.length };
  for (const r of base) {
    const k = publicStatusKey(r.status);
    counts[k] = (counts[k] || 0) + 1;
  }
  const labels = {
    all: "全部",
    notice_issued: "已发通知书",
    regulator_opinion: "征询意见",
    supplement_requested: "补材料",
    csrc_received: "已接收",
    waiting_received: "尚未接收"
  };
  document.querySelectorAll(".segment[data-status]").forEach((btn) => {
    const key = btn.dataset.status;
    const n = counts[key] || 0;
    btn.innerHTML = `${labels[key] || key} <span class="seg-count">${n}</span>`;
    btn.setAttribute("aria-pressed", String(state.status === key));
  });
}

function renderRows() {
  renderedViewSig.tracker = computeViewSig("tracker");
  syncStatusCounts();
  renderTrackerExcludeBar();
  const rows = getFilteredRecords();
  renderMetrics(rows);
  const metaStrip = document.getElementById("trackerMetaStrip");
  if (metaStrip) {
    const stageName = { applying: "上市申请中", listed: "已上市", other: "搁置/撤回", all: "全部收录" }[state.hkexStage] || "全部";
    const activeExcludes = parseTrackerExcludes();
    const excludeHint = activeExcludes.length
      ? ` · 已剔除 ${escapeHtml(activeExcludes.map(k => TRACKER_EXCLUDE_OPTIONS.find(o => o.key === k)?.label || k).join("、"))}`
      : "";
    metaStrip.innerHTML = `<span>当前范围：<strong>${escapeHtml(stageName)}</strong> · 共 <strong>${formatNumber(rows.length, "integer")}</strong> 家发行人${state.cohort ? `（已筛起始月 ${escapeHtml(state.cohort)}）` : ""}${excludeHint}</span><span class="meta-strip-hint">港交所 A1 / PHIP 与证监会境外备案公开进度</span>`;
  }

  if (!rows.length) {
    const isLoadFailure = !(state.data?.records || []).length;
    const emptyMessage = isLoadFailure
      ? "数据加载失败，请点击右上角「刷新」重试 / Data failed to load — use Refresh."
      : "当前筛选无匹配发行人，可点击「清除」重置筛选 / No matching issuer — try Clear filters.";
    const visibleColumnCount = state.hkexStage === "all" ? 12 : 10;
    document.getElementById("trackerRows").innerHTML = `
      <tr>
        <td colspan="${visibleColumnCount}" class="muted empty-row">${isLoadFailure?emptyMessage:p0EmptyState('tracker',getBaseFilteredRecords().length)}</td>
      </tr>
    `;
    document.getElementById("paginationBar").innerHTML = "";
    closeDetail(false);
    return;
  }

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  state.page = Math.min(Math.max(1, Number(state.page) || 1), pageCount);
  const startIndex = (state.page - 1) * PAGE_SIZE;
  const pageRows = rows.slice(startIndex, startIndex + PAGE_SIZE);
  const endIndex = startIndex + pageRows.length;

  if (!rows.some((record) => record.id === state.selectedId)) {
    state.selectedId = pageRows[0].id;
  }

  document.getElementById("trackerRows").innerHTML = pageRows
    .map((record) => {
      const selected = record.id === state.selectedId ? "is-selected" : "";
      const names = nameParts(record);
      const { csrcCats, bizTags, fallbackLabel: indFallback } = effectiveIndustryMeta(record);
      const industries = [
        ...csrcCats.slice(0, 2).map((tag) => `<span class="csrc-cat-tag" title="${escapeHtml(tag)}（证监会行业门类）">${escapeHtml(tag)}</span>`),
        ...bizTags.slice(0, 1).map((tag) => `<span title="${escapeHtml(tag)}">${escapeHtml(tag)}</span>`)
      ].join("");
      const sponsors = record.sponsorAppointmentStatus === "waived" ? '<span title="Sponsor appointment waived for this transaction">获豁免委聘</span>' : sponsorDisplayEntries(record)
        .slice(0, 4)
        .map((entry) => `<span title="${escapeHtml(entry.fullName)}">${escapeHtml(entry.shortName)}</span>`)
        .join("");
      const listedPage = state.hkexStage === "listed";
      return `
        <tr class="${selected}" data-record-id="${escapeHtml(record.id)}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(names.primary)}">
          <td class="issuer-cell">
            <strong>${escapeHtml(names.primary)}</strong>
            <span>${escapeHtml(names.secondary)}</span>
            ${renderOfferingBadge(record)}
          </td>
          <td class="status-cell">${renderStatusBadge(record)}</td>
          <td class="date-cell">${renderA1Cell(record)}</td>
          <td class="date-cell">${listedPage ? renderNoticeCell(record, false) : renderReceivedCell(record)}</td>
          <td class="date-cell">${listedPage ? renderListingCell(record) : renderNoticeCell(record, true)}</td>
          <td class="listing-date-cell all-only-col">${renderListingCell(record, false)}</td>
          <td class="days-td">${renderDays(record)}</td>
          <td class="type-cell">${renderIssuerType(record)}</td>
          <td class="mcap-cell">${listedPage ? formatListingMarketCap(record) : renderTrackerCapOrProgressCell(record)}</td>
          <td class="mcap-cell all-only-col">${formatListingMarketCap(record)}</td>
          <td class="industry-cell"><div class="tag-list">${industries || escapeHtml(indFallback)}</div></td>
          <td><div class="tag-list">${sponsors}${renderListingRole(record)}</div></td>
        </tr>
      `;
    })
    .join("");

  renderPagination(rows.length, pageCount, startIndex, endIndex);
}

const listingPdfUrl = url => typeof url === "string" && /^https:\/\/www1?\.hkexnews\.hk\/listedco\/listconews\/sehk\/\d{4}\/\d{4}\/\d+\.pdf$/i.test(url);

function economicsRoute(record) {
  return record.listingEconomics?.route?.value || (record.specialListingRoute === "gem_to_main_transfer" ? "transfer" :
    record.specialListingRoute === "introduction" || record.listingFeeTerms?.noOffering ? "introduction" : "");
}

function renderListingFeeTerms(record) {
  if (record.hkexListingDate && economicsRoute(record) === "introduction") {
    const row = eligibleFeeRoster().find(r => r.route === "introduction" && r.issuerId === record.id);
    const fee = row?.sponsorFee;
    let source;
    try { source = new URL(fee?.source); } catch {}
    if (row?.feeStates?.sponsor === "confirmed" && fee?.scope === "sole_sponsor" && Number(fee.value) > 0 &&
        source?.protocol === "https:" && ["www1.hkexnews.hk","www.hkexnews.hk"].includes(source.hostname) &&
        source.pathname.startsWith("/listedco/listconews/sehk/") && source.pathname.endsWith(".pdf") && /^#page=[1-9][0-9]*$/.test(source.hash)) {
      return `<div class="detail-item"><span>上市费用条款</span><div class="timeline"><div class="timeline-row"><span>独家保荐费</span><strong>${escapeHtml(formatChineseUnitAmount(fee.value, fee.currency))}</strong></div><div class="timeline-row"><span>承销佣金率</span><strong>不适用（介绍上市）</strong></div></div><div class="econ-quiet-sources">${feeRosterSource(fee.source, "披露原件")}</div></div>`;
    }
  }
  const f = record.listingFeeTerms;
  if (!record.hkexListingDate || !f || !listingPdfUrl(f.url)) return "";
  const pct = n => new Intl.NumberFormat("zh-HK", { style: "percent", maximumFractionDigits: 4 }).format(n);
  const allPages = new Set();
  const collectPages = item => {
    for (const p of (Array.isArray(item?.pages) ? item.pages : [])) {
      if (Number.isInteger(p) && p > 0) allPages.add(p);
    }
  };
  const row = (label, value, item) => {
    collectPages(item);
    return `<div class="timeline-row"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`;
  };
  const fee = f.fee || f.feeApprox;
  const rows = [fee
    ? row("保荐费（招股书披露）", `${f.fee ? "" : "约 "}${fee.currency} ${fee.value.toLocaleString("en-US")}${fee.perSponsorCount ? "（按各保荐人约定费用合计）" : ""}`, fee)
    : row("保荐费（招股书披露）", f.feeUnresolved ? "原文披露不一致" : "暂无可核实金额", f.feeUnresolved)];
  const route = economicsRoute(record);
  if (route === "introduction" || route === "transfer") {
    rows.push(row("承销佣金率", route === "transfer" ? "不适用（GEM转主板）" : "不适用（介绍上市）"));
  } else {
    if (f.rate) rows.push(row("固定承销佣金率", pct(f.rate.value), f.rate));
    if (f.hkRate) rows.push(row("香港公开发售佣金率", pct(f.hkRate.value), f.hkRate));
    if (f.intRate) rows.push(row("国际配售佣金率", pct(f.intRate.value), f.intRate));
    if (!f.rate && !f.hkRate && !f.intRate) {
      const item = f.rateConditional, d = item?.disclosure, p = item?.pages;
      const bound = Number.isFinite(d?.rate) && Object.keys(d).length === 2 && d.rate >= 0 && d.rate <= 1 && Array.isArray(p) &&
        p.length === 1 && Number.isInteger(p[0]) && p[0] > 0 && d.source === `${f.url}#page=${p[0]}`;
      rows.push(bound
        ? row("附条件承销佣金率", `${d.rate.toLocaleString("zh-HK", {style: "percent", maximumSignificantDigits: 17})}（附条件）`, item)
        : row("固定承销佣金率", item ? "附条件费率" : "待核实", item));
    }
    if (f.discMax) rows.push(row("酌情奖励费上限", f.discMax.value === 0 ? "无 (0%)" : pct(f.discMax.value), f.discMax));
    else if (f.discRate) rows.push(row("酌情奖励费率", pct(f.discRate.value), f.discRate));
  }
  const pageLinks = [...allPages].sort((a, b) => a - b)
    .map(p => `<a href="${escapeHtml(f.url)}#page=${p}" target="_blank" rel="noreferrer">招股书 p.${p}</a>`).join(" · ");
  return `<div class="detail-item"><span>发行费用条款</span><div class="timeline">${rows.join("")}</div>${pageLinks ? `<div class="econ-quiet-sources">原件页码：${pageLinks}</div>` : ""}</div>`;
}

// The exporter binds these outcome pages to an issuer. The UI checks only publisher/path syntax.
function outcomePublisher(url) {
  if (typeof url !== "string" || /[^\x21-\x7e]/.test(url)) return "";
  if (/^https:\/\/www1\.hkexnews\.hk\/listedco\/listconews\/sehk\/[0-9]{4}\/[0-9]{4}\/[0-9]{13}_c\.pdf$/.test(url)) return "HKEX";
  if (/^https:\/\/disc\.static\.szse\.cn\/disc\/disk03\/finalpage\/20[0-9]{2}-[0-9]{2}-[0-9]{2}\/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\.PDF$/.test(url)) return "SZSE";
  if (/^https:\/\/static\.cninfo\.com\.cn\/finalpage\/20[0-9]{2}-[0-9]{2}-[0-9]{2}\/[0-9]{10}\.PDF$/.test(url)) return "CNINFO";
  return "";
}

// Source decimals are already validated. Format their digits without binary floating point.
function listingDecimal(value, minFraction = 0, shift = 0) {
  if (typeof value !== "string" || !/^\d+(?:\.\d+)?$/.test(value)) return "";
  const [whole, fraction = ""] = value.split(".");
  const integer = (whole + fraction.padEnd(shift, "0").slice(0, shift)).replace(/^0+(?=\d)/, "");
  const tail = fraction.slice(shift).replace(/0+$/, "").padEnd(minFraction, "0");
  return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (tail ? "." + tail : "");
}

function secondarySourceNote(url) {
  let host;
  try { host = new URL(url).hostname; } catch { return ""; }
  if (host === "scribd.com" || host === "www.scribd.com") return " · Scribd 转载 / Secondary repost";
  if (host === "stcn.com" || host === "www.stcn.com") return " · 证券时报转载 / Secondary media source";
  return "";
}

function renderDocumentLink(source, className = "") {
  const title = String(source?.originalLabel || source?.label || "来源 / Source").replace(
    /(?: · (?:未核验 \/ Unchecked|核验已过期 \/ Recheck due|最近核查未确认 \/ Latest check inconclusive))+$/, "");
  const url = source?.url;
  const isWebLink = /^https?:\/\//i.test(url || "");
  const dead = source?.availability === "unavailable";
  const secondary = secondarySourceNote(url).replace(/^ · /, "");
  const hint = dead ? "链接不可用 / Unavailable" : !isWebLink ? "暂无链接 / URL unavailable"
    : source.availability === "relocated" && !secondary ? "官方存档 / Archive" : secondary;
  const tooltip = hint ? ` title="${escapeHtml(hint)}"` : "";
  if (dead || !isWebLink) {
    return `<span class="${className || "muted"}" aria-disabled="true"${tooltip}>${escapeHtml(title)}</span>`;
  }
  const css = className ? ` class="${className}"` : "";
  return `<a${css} href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${tooltip}>${escapeHtml(title)}</a>`;
}

function renderListingEconomics(record) {
  const e = record.listingEconomics;
  if (!record.hkexListingDate || !record.hkexListingStockCode || !e) return "";
  const missing = "待核实";
  const validPage = page => Number.isInteger(page) && page >= 1 && page <= 2147483647;
  const sourcesOf = f => Array.isArray(f?.sources) ? f.sources : [];
  const issued = e.actual?.sizeBasis === "issuer_issued_ipo";
  const unitsOnly = issued && e.actual?.grossMethod === "issued_units_cash_unreconciled";
  const outcomePages = new Map();
  if (e.route?.value === "offering" && (e.shoe?.value === "not_exercised" || (issued && e.shoe?.value === "no_option"))) {
    for (const s of sourcesOf(e.shoe)) {
      const publisher = outcomePublisher(s?.url);
      if (publisher && validPage(s.page)) outcomePages.set(s.url + "#page=" + s.page, publisher);
    }
  }
  const collectedLinks = new Map();
  const collectSources = (facts, allowOutcome = false) => {
    for (const f of facts) for (const s of sourcesOf(f)) {
      if (typeof s?.url !== "string" || /[^\x21-\x7e]/.test(s.url)) continue;
      const year = String(record.hkexListingDate).slice(0, 4);
      if (f === e.route && /^\d{4}$/.test(year) && s.url === "https://www2.hkexnews.hk/-/media/HKEXnews/Homepage/New-Listings/New-Listing-Information/New-Listing-Report/Main/NLR" + year + "_Eng.xlsx" &&
          Number.isSafeInteger(s.row) && s.row > 0 && s.row <= 1048576) {
        collectedLinks.set(s.url + ":" + s.row, '<a target="_blank" rel="noreferrer" href="' + escapeHtml(s.url) + '">港交所新股月报 #' + s.row + '</a>');
        continue;
      }
      if (!validPage(s.page)) continue;
      const href = s.url + "#page=" + s.page;
      const issueField = issued && (f === e.actual.shares || f === e.actual.gross || f === e.actual.estimate ||
        (unitsOnly && (f === e.actual.reportedGross || f === e.actual.unitsTimesPrice)));
      const publisher = (allowOutcome && issueField && outcomePublisher(s.url)) ||
        (allowOutcome && outcomePages.get(href)) || (listingPdfUrl(s.url) && "PDF");
      if (!publisher) continue;
      const file = s.url.split("/").pop();
      const shortPub = publisher === "PDF" ? "披露文件" : publisher === "HKEX" ? "绿鞋公告" : publisher;
      collectedLinks.set(href, '<a target="_blank" rel="noreferrer" href="' + escapeHtml(href) +
        '" title="' + escapeHtml(file) + '">' + shortPub + " p." + s.page + "</a>");
    }
  };
  const pct = f => {
    const digits = listingDecimal(f?.value, 0, 2);
    return digits ? digits + "%" : missing;
  };
  const moneyExact = (p, f) => {
    const digits = listingDecimal(f?.value, 2);
    return digits ? `${p.currency} ${digits}` : "";
  };
  const moneyClean = (p, f) => {
    if (!f?.value) return missing;
    const num = Number(f.value);
    const exact = moneyExact(p, f);
    if (Number.isFinite(num) && num >= 1e5) {
      return `<span title="${escapeHtml(exact)}">${escapeHtml(formatChineseUnitAmount(num, p.currency))}</span>`;
    }
    return escapeHtml(exact || missing);
  };
  const priceClean = (p, f) => {
    const digits = listingDecimal(f?.value, 2);
    return digits ? escapeHtml(`${p.currency} ${digits}`) : missing;
  };
  const reasons = {
    cap: "仅披露上限", nonuniform: "分档费率", unallocated: "基数待定", conditional: "附条件费率"
  };
  const states = {
    not_exercised: "超额配股权未行使",
    no_option: "无超额配股权",
    partial: "部分行使",
    full: "全额行使",
    exercised: "已行使",
    confirmed_zero: "无额外配发"
  };
  const rowHtml = (label, valHtml) => `<div class="econ-line"><dt>${escapeHtml(label)}</dt><dd><strong class="col-num">${valHtml}</strong></dd></div>`;

  const kind = economicsRoute(record);
  let body = "";
  if (kind === "introduction" || kind === "transfer") {
    collectSources([e.route], false);
    body = `<p class="econ-note">${kind === "introduction" ? "介绍上市（无公开发售募资）" : "GEM 转主板（无公开发售募资）"}</p>`;
  } else if (!e.route) {
    body = `<p class="econ-note">${missing}</p>`;
  } else {
    const o = e.offered || {}, a = e.actual || null;
    collectSources([o.gross, o.shares, o.price, o.rate, o.basis, o.estimate, o.tranches?.hk?.gross, o.tranches?.hk?.rate, o.tranches?.international?.gross, o.tranches?.international?.rate], false);
    collectSources([e.shoe], true);
    if (a) collectSources([a.gross, a.shares, a.price, a.rate, a.basis, a.estimate, a.reportedGross, a.unitsTimesPrice], true);

    const shoeText = states[e.shoe?.value] || (e.shoe?.value === "pending" || (!e.shoe && !a) ? "稳定期或待披露" : "待核实");
    const sameAsBase = Boolean(
      a &&
      !issued &&
      a.gross?.value &&
      o.gross?.value &&
      a.gross.value === o.gross.value &&
      (!a.shares?.value || a.shares.value === o.shares?.value)
    );
    const hasDistinctActual = Boolean(a && !sameAsBase && (a.gross?.value || a.shares?.value));
    const shareUnit = e.unit === "HDR" ? "份预托证券" : "股";

    if (!hasDistinctActual) {
      const rows = [
        rowHtml("发售募集总额", o.gross ? moneyClean(o, o.gross) : missing),
        o.shares ? rowHtml("发售股数", escapeHtml(`${listingDecimal(o.shares.value) || missing} ${shareUnit}`)) : "",
        o.price ? rowHtml("最终发售价", priceClean(o, o.price)) : "",
        o.rate ? rowHtml("固定承销费率", escapeHtml(pct(o.rate))) : "",
        ...(["hk", "international"].map(k => {
          const t = o.tranches?.[k];
          if (!t) return "";
          return rowHtml(k === "hk" ? "香港公开发售部分" : "国际配售部分", `${moneyClean(o, t.gross)} × ${escapeHtml(pct(t.rate))}`);
        })),
        rowHtml("固定承销佣金", o.estimate ? moneyClean(o, o.estimate) : escapeHtml(reasons[o.basis?.value] || missing)),
        rowHtml("超额配股权", escapeHtml(shoeText))
      ].filter(Boolean);
      body = `<dl class="econ-clean-list">${rows.join("")}</dl>`;
    } else {
      const topMeta = [
        o.price ? `<span>最终发售价 <strong class="col-num">${priceClean(o, o.price)}</strong></span>` : "",
        o.rate ? `<span>固定费率 <strong class="col-num">${escapeHtml(pct(o.rate))}</strong></span>` : "",
        `<span>超额配股权 <strong>${escapeHtml(shoeText)}</strong></span>`
      ].filter(Boolean).join("");
      const colCard = (title, p, isFinal) => {
        const rows = [
          rowHtml(isFinal && issued ? "新发募集总额" : "募集总额", p?.gross ? moneyClean(p, p.gross) : missing),
          p?.shares ? rowHtml(isFinal && issued ? "新发股数" : "发售股数", escapeHtml(`${listingDecimal(p.shares.value) || missing} ${shareUnit}`)) : "",
          isFinal && unitsOnly && p?.reportedGross ? rowHtml("披露募集总额", moneyClean(p, p.reportedGross)) : "",
          rowHtml("固定承销佣金", p?.estimate ? moneyClean(p, p.estimate) : escapeHtml(reasons[p?.basis?.value] || missing))
        ].filter(Boolean);
        return `<section class="econ-phase-col"><h4>${escapeHtml(title)}</h4><dl class="econ-clean-list">${rows.join("")}</dl></section>`;
      };
      body = `<div class="econ-shared-strip">${topMeta}</div><div class="econ-dual-cols">${colCard("绿鞋前基础发售", o, false)}${colCard(issued ? "最终发行（发行人新股）" : "绿鞋行使后最终发售", a, true)}</div>`;
    }
  }
  const footerLinks = collectedLinks.size ? `<div class="econ-quiet-sources">原件页码：${[...collectedLinks.values()].slice(0, 6).join(" · ")}</div>` : "";
  return `<div class="detail-item listing-economics"><span>发行规模与承销佣金</span>${body}${footerLinks}</div>`;
}

function renderTransactionDisclosures(record) {
  const event = record.transactionDisclosures;
  if (!event) return "";
  const rows = [];
  const row = (label, value) => rows.push(
    `<div class="timeline-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`
  );
  let title;
  if (event.kind === "reverse_takeover_filing_notice") {
    title = "反向收购备案 / Reverse takeover filing";
    row("通知书收件人 / Addressee", event.recipient);
    row("备案通知书 / CSRC notice", event.noticeNumber);
    row("通知书落款 / Signed", formatDate(event.signedDate));
    row("证监会公布 / Published", formatDate(event.publishedDate));
    row("反向收购完成 / Merger completed", formatDate(event.completionDate));
  } else if (event.kind === "holding_company_substitution") {
    title = "控股公司重组及介绍上市 / Holding-company substitution";
    row("原上市公司 / Predecessor", event.predecessorNameZh + " · " + event.predecessorName);
    row("新上市公司 / Successor", event.successorNameZh + " · " + event.successorName);
    row("股东表决通过 / Shareholders approved", formatDate(event.schemeMeetingDate));
    row("法院批准 / Court approval", formatDate(event.courtApprovalDate));
    row("重组计划生效 / Scheme effective", formatDate(event.schemeEffectiveDate));
    row("介绍上市并开始买卖 / Trading began", formatDate(event.mainBoardTradingDate));
  } else if (event.kind === "indirect_transition_disclosure") {
    title = "备案过渡期披露 / CSRC transition disclosure";
    row("发行人招股书 / Prospectus", formatDate(event.prospectusDate));
    row("备案安排", event.issuerDisclosureZh);
    row("Filing arrangements", event.issuerDisclosureEn);
    row("主板开始买卖 / Main Board trading began", formatDate(event.mainBoardTradingDate));
  } else if (event.kind === "gem_board_transfer") {
    title = "GEM 转主板 / Board transfer";
    row("股票代码 / Stock codes", `GEM ${event.gemCode} → 主板 ${event.stockCode}`);
    row("向港交所申请转板 / Transfer application", formatDate(event.applicationDate));
    if (event.resubmissionDate) row("再次递交转板申请 / Resubmission", formatDate(event.resubmissionDate));
    row("港交所原则批准 / HKEX approval in principle", formatDate(event.approvalInPrincipleDate));
    row("转板公告 / Announcement published", formatDate(event.announcementPublishedDate));
    row("主板开始买卖 / Main Board trading began", formatDate(event.mainBoardTradingDate));
    if (event.reportDisclosure) {
      const report = event.reportDisclosure;
      const label = report.status === "intended" ? "公司拟于转板完成并公告后三个工作日内向证监会报告" :
        "公司披露须于转板完成并公告后三个工作日内向证监会报告";
      row("转板后报告 / Post-transfer report", label);
      row("实际提交日期 / Actual submission date", "尚无公开确认 / Unconfirmed");
    }
  } else return "";
  const links = Object.values(event.sources).map(source =>
    `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.locator)}</a>`
  ).join(" · ");
  return `<div class="detail-item"><span>${escapeHtml(title)}</span><div class="timeline">${rows.join("")}</div><small class="source-list">${links}</small></div>`;
}

function renderDetail(record) {
  const detail = document.getElementById("issuerDetail");
  if (!record) {
    detail.innerHTML = `<div class="muted">请选择发行人 / Select an issuer.</div>`;
    return;
  }
  const names = nameParts(record);
  const sponsorList = record.sponsorAppointmentStatus === "waived" ? '<div class="sponsor-detail"><strong>获豁免委聘保荐人</strong><span>Sponsor appointment waived for this transaction</span></div>' : sponsorDisplayEntries(record)
    .map(
      (entry) => {
        const spId = sponsorIdForName(entry.fullName) || sponsorIdForName(entry.shortName);
        return `
        <div class="sponsor-detail">
          <div class="sponsor-detail-head">
            <strong title="${escapeHtml(entry.fullName)}">${escapeHtml(entry.shortName)}</strong>
            ${spId ? `<button type="button" class="sponsor-jump-link" data-global-firm="${escapeHtml(spId)}">保荐人龙虎榜 →</button>` : ""}
          </div>
          <span>${escapeHtml(entry.fullName)}</span>
          ${entry.registered ? `<a href="https://apps.sfc.hk/publicregWeb/corp/${encodeURIComponent(entry.registered.ce)}/details" target="_blank" rel="noopener noreferrer">${escapeHtml(entry.registered.legalNameZh)} · SFC ${escapeHtml(entry.registered.ce)}</a>` : ""}
        </div>
      `;
      }
    )
    .join("");
  const industryEn = record.industryTagEn ? `<span class="pending-en">${escapeHtml(record.industryTagEn)}</span>` : "";
  const { csrcCats: detailCats, bizTags: detailBiz, fallbackLabel: detailIndFallback } = effectiveIndustryMeta(record);
  const industryList = [
    ...detailCats.map((tag) => `<span class="csrc-cat-tag">${escapeHtml(tag)}</span>`),
    ...detailBiz.map((tag) => `<span>${escapeHtml(tag)}</span>`)
  ].join("") + industryEn;
  const regulatorLabels = {
    "MIIT_工信": "工信部 MIIT",
    "CAC_网信数据": "网信办 CAC",
    "NMPA_药监医疗": "药监局 NMPA",
    "NHC_卫健": "卫健委 NHC",
    "MOE_教育": "教育部 MOE",
    "PBOC_NFRA_finance": "央行/金监局 PBOC·NFRA",
    "NDRC_energy": "发改委 NDRC",
    "MNR_resources": "自然资源部 MNR",
    "MEE_environment": "生态环境部 MEE",
    "MOHURD_real_estate": "住建部 MOHURD",
    "SAMR_consumer": "市监总局 SAMR",
    "MCT_tourism": "文旅部 MCT",
    "CSRC_filing_direct_overseas": "证监会 CSRC"
  };
  const regulatorList = (record.regulatoryTags || []).map((tag) => `<span>${escapeHtml(regulatorLabels[tag] || tag)}</span>`).join("");
  const sourceLinks = (record.sourceLinks || [])
    .filter((source) => /^https?:\/\//i.test(String(source.url || "")))
    .map((source) => renderDocumentLink(source))
    .join("");
  const feedbackItems = (record.feedbackItems || [])
    .map((item) => {
      const text = String(item.questionText || "");
      const lead = text.slice(0, 220);
      const rest = text.slice(220);
      const body = rest
        ? `<p>${escapeHtml(lead)}…</p><details><summary>展开全文 Show full text</summary><p>${escapeHtml(text)}</p></details>`
        : `<p>${escapeHtml(text)}</p>`;
      return `
        <article class="feedback-card">
          <strong>${escapeHtml(item.publishedDate || "")} · ${escapeHtml(item.title || "补充材料")}</strong>
          ${body}
        </article>
      `;
    })
    .join("");
  const timelineFlagLabels = {
    hkex_public_first_a1_before_current_local_a1: "曾有更早A1 Earlier A1 cycle",
    csrc_received_before_timeline_anchor_possible_mismatch: "接收早于A1锚点 Received before A1 anchor",
    csrc_received_before_current_a1_after_public_first_a1: "接收属前一周期 Received in prior cycle",
    csrc_notice_before_timeline_anchor_possible_mismatch: "通知书早于公开A1 Notice before public A1",
    csrc_notice_before_current_a1_after_public_first_a1: "通知书属前一周期 Notice in prior cycle",
    csrc_notice_before_received_chronology_conflict: "通知书早于最新接收 Notice predates latest receipt",
    notice_without_status_received_match: "有通知书无接收记录 Notice without received date",
    status_without_notice_match: "已接收待通知书 Received, notice pending",
    feedback_before_timeline_anchor_possible_mismatch: "补充材料早于A1 Feedback before A1",
    filing_not_required_no_csrc_notice_expected: "无需备案，无通知书 Not required, no notice expected",
    csrc_official_status_conflict_same_snapshot: "同一官方快照状态冲突 Official status conflict",
    hkex_phip_public_no_observed_a1: "PHIP已公开但无可观察A1 PHIP public, A1 unobserved",
    same_day_notice_without_status_received_match_possible_missing_anchor: "通知书与A1同日 Notice same day as A1"
  };
  const timelineFlags = (record.timelineFlags || [])
    .map((flag) => timelineFlagLabels[flag])
    .filter(Boolean)
    .slice(0, 5)
    .map((label) => `<span>${escapeHtml(label)}</span>`)
    .join("");
  const historicalAnchorLine = record.historicalTimelineAnchorDate && record.historicalTimelineAnchorDate !== record.a1Date
    ? `<div class="timeline-row"><span>历史最早 A1</span><strong>${formatDate(record.historicalTimelineAnchorDate)}</strong></div>`
    : "";
  const dayFields = {
    a1ToReceived: dayMetricField("a1ToReceived"),
    currentA1ToReceived: dayMetricField("currentA1ToReceived"),
    receivedToNotice: dayMetricField("receivedToNotice"),
    a1ToNotice: dayMetricField("a1ToNotice"),
    a1ToListing: dayMetricField("a1ToListing")
  };
  const dayUnit = dayUnitLabel();
  const listedPage = state.hkexStage === "listed" || ((state.view === "directory" || state.hkexStage === "all") && isHkexListed(record));
  const matchedTx = txForRecord(record);
  const listedTimelineRows = listedPage
    ? `
          <div class="timeline-row"><span>${record.transactionDisclosures?.kind === "holding_company_substitution" ? "重组计划文件" : "港交所招股章程"}</span><strong>${formatDate(record.hkexProspectusDate)}</strong></div>
          <div class="timeline-row"><span>港交所挂牌日</span><strong>${formatDate(record.hkexListingDate)}</strong></div>
      `
    : "";
  const daysRows = listedPage
    ? `
          <div><span>首次 A1 至备案通过</span><strong>${formatDayNumber(durationValueForDisplay(record, "a1ToNotice"), dayUnit)}</strong></div>
          <div><span>首次 A1 至挂牌</span><strong>${formatDayNumber(durationValueForDisplay(record, "a1ToListing"), dayUnit)}</strong></div>
      `
    : `
          <div><span>备案计时至接收</span><strong>${formatDayNumber(durationValueForStats(record, {metric:"a1ToReceived"}), dayUnit)}</strong></div>
          ${!record.a1ReceiptTiming && hkexListingStage(record) !== "listed" && record.calendarDaysA1ToReceived > 180 ? `<div><span>历史 A1 至接收</span><strong>${formatDayNumber(record[dayFields.a1ToReceived], dayUnit)}</strong></div>` : ""}
          ${record.a1ReceiptTiming ? record.a1ReceiptTiming.cycles.map(cycle => `<div><span>${cycle.a1Date} → ${cycle.receivedDate}<br><a href="${escapeHtml(cycle.a1SourceUrl)}" target="_blank" rel="noreferrer">A1</a> · <a href="${escapeHtml(cycle.receivedSourceUrl)}" target="_blank" rel="noreferrer">接收</a></span><strong>${formatDayNumber(cycle[state.dayCountMode === "business" ? "businessDays" : "calendarDays"], dayUnit)}</strong></div>`).join("") : "" }
          ${!record.a1ReceiptTiming?.cycles.some(cycle=>cycle.a1Date===record.currentA1Date&&cycle.receivedDate===record.csrcCurrentReceivedDate) ? `<div><span>当前 A1 至当前接收</span><strong>${formatDayNumber(record[dayFields.currentA1ToReceived], dayUnit)}</strong></div>` : ""}
          <div><span>接收至备案通知</span><strong>${formatDayNumber(record[dayFields.receivedToNotice], dayUnit)}</strong></div>
          <div><span>备案锚点至通知</span><strong>${formatDayNumber(record[dayFields.a1ToNotice], dayUnit)}</strong></div>
      `;

  const noticePredatesKnownAnchor = (record.timelineFlags || []).includes(
    "csrc_notice_before_timeline_anchor_possible_mismatch",
  );
  const confidentialAnchorLabel =
    record.hkexConfidentialFilingDate === record.a1Date
      ? noticePredatesKnownAnchor
        ? "已观察密交AP日 Observed confidential AP"
        : "密交A1锚点 Confidential A1 anchor"
      : "备案A1锚点 A1 anchor";

  const matchedRound = typeof eligibleFeeRoster === "function"
    ? eligibleFeeRoster().find((r) => r.issuerId === record.id)
    : null;
  const qualityMap = {
    complete: "公开节点齐全",
    complete_public_dates: "公开节点齐全",
    partial_public_dates: "按已公开节点核录",
    as_of_received: "接收日采用官方截至快照"
  };
  const qualityLabel = qualityMap[record.timelineQuality] || "按已公开节点核录";

  detail.innerHTML = `
    <div class="detail-header">
      <div>
        <h2>${escapeHtml(names.primary)}</h2>
        <div class="muted">${escapeHtml(names.secondary)}</div>
      </div>
      <div class="detail-header-actions">
        ${matchedRound ? `<a class="dossier-jump-btn" href="${escapeHtml(p0DossierUrl(matchedRound.id))}" data-global-round="${escapeHtml(matchedRound.id)}">${matchedRound.route === "paused_offer" ? "搁置发售档案" : "发行与费用档案"} (${escapeHtml(matchedRound.code)}) →</a>` : ""}
        ${matchedTx ? `<a class="dossier-jump-btn is-tx" href="${escapeHtml(transactionUrl(matchedTx.id))}" data-global-tx="${escapeHtml(matchedTx.id)}">交易先例 →</a>` : ""}
      </div>
    </div>
    ${p0RegulatoryTimeline(record.id, { includeLiveTail: true, compactHeader: true })}
    <div class="detail-grid">
      <div class="detail-item">
        <span>备案与上市状态</span>
        <strong>${renderStatusBadge(record)}</strong>
        ${renderIssuerDisclosure(record)}
        ${renderHkexStatusEvidence(record)}
        ${renderHkexPostings(record)}
        ${record.csrcFilingApplicability && record.csrcFilingApplicability !== "pending" ? `<div class="muted">备案适用性：${escapeHtml({required: "适用", not_required: "无需备案", pending: "待核实"}[record.csrcFilingApplicability] || "")}</div>` : ""}
        ${record.status === "applicability_pending" ? `<div class="muted">证监会公示中未匹配到本次上市的备案记录。<a href="https://www.csrc.gov.cn/csrc/c101935/zfxxgk_zdgk.shtml" target="_blank" rel="noreferrer">查阅证监会公示 ↗</a></div>` : ""}
        ${record.csrcFilingReportingRequired ? `<div>转板后须向证监会报告</div>` : ""}
        ${record.csrcFilingApplicabilityReason && record.csrcFilingApplicability !== "pending" ? `<details><summary>备案依据说明</summary>${record.csrcFilingApplicabilityReasonZh ? `<p>${escapeHtml(record.csrcFilingApplicabilityReasonZh)}</p>` : ""}<p>${escapeHtml(record.csrcFilingApplicabilityReason)}</p>${record.csrcFilingEvidenceLocator ? `<p>${escapeHtml(record.csrcFilingEvidenceLocator)}</p>` : ""}${(record.csrcFilingApplicabilitySourceUrls || []).filter((url) => /^https:\/\//.test(url)).map((url) => `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">原件来源 ↗</a>`).join(" · ")}</details>` : ""}
      </div>
      <div class="detail-item">
        <span>申报与备案时间线</span>
        <div class="timeline">
          ${submissionDateRows(record) || `
          <div class="timeline-row"><span>${confidentialAnchorLabel.replace(/\s+[A-Za-z].*$/, "")}</span><strong>${formatDate(record.a1Date)}</strong></div>
          ${record.hkexConfidentialFilingDate && record.hkexConfidentialFilingDate !== record.a1Date ? `<div class="timeline-row" title="密交递交 Confidential filing · ${escapeHtml(record.hkexConfidentialFilingEvidence || "")}"><span>密交递交</span><strong>${formatDate(record.hkexConfidentialFilingDate)}</strong></div>` : ""}
          ${record.hkexConfidentialFilingDate && (record.hkexPublicFirstPostingDate || record.currentA1Date) ? `<div class="timeline-row"><span>公开 A1</span><strong>${formatDate(record.hkexPublicFirstPostingDate || record.currentA1Date)}</strong></div>` : ""}
          ${record.statsAnchorDate && record.statsAnchorDate !== record.a1Date ? `<div class="timeline-row"><span>统计锚点（新规后首轮 A1）</span><strong>${formatDate(record.statsAnchorDate)}</strong></div>` : ""}
          ${historicalAnchorLine}
          <div class="timeline-row"><span>当前 A1</span><strong>${formatDate(record.currentA1Date)}</strong></div>
          `}
          <div class="timeline-row"><span>${record.csrcReceivedDateIsAsOf ? "首轮接收状态" : "首轮接收"}</span><strong>${renderReceivedDateValue(record.csrcFirstReceivedDate || record.csrcReceivedDate, record.csrcReceivedDateIsAsOf)}</strong></div>
          <div class="timeline-row"><span title="后续备案轮次接收 Later-cycle received">${isLaterCycleReceived(record) ? "后续备案轮次接收" : (record.csrcCurrentReceivedDateIsAsOf ? "当前接收状态" : "当前接收")}</span><strong>${renderReceivedDateValue(record.csrcCurrentReceivedDate, record.csrcCurrentReceivedDateIsAsOf)}</strong></div>
          ${(record.fullCirculationNotices || []).filter((item) => /^https?:\/\//.test(item.sourceUrl || "")).map((item) =>
            `<div class="timeline-row"><span>全流通备案通知书</span><strong><a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noreferrer" title="${escapeHtml(item.title || "")}">${escapeHtml(item.noticeDate || item.publishedDate || "查看通知书")} ↗</a></strong></div>`
          ).join("")}
          <div class="timeline-row"><span>${record.noticeSupersededByCurrentFiling ? "历史备案通知书" : "备案通知书"}</span><strong>${renderNoticeCell(record)}</strong></div>
          ${record.issuerDisclosedHearing ? `<div class="timeline-row"><span>港交所上市聆讯（公司公告）</span><strong><a href="${escapeHtml(record.issuerDisclosedHearing.issuerAnnouncementUrl)}" target="_blank" rel="noreferrer">${formatDate(record.issuerDisclosedHearing.hearingDate)} ↗</a></strong></div>` : ""}
          ${record.noticePublishedDate && record.noticePublishedDate !== record.noticeDate ? `<div class="timeline-row"><span>通知网页发布日</span><strong>${formatDate(record.noticePublishedDate)}</strong></div>` : ""}
          ${record.transactionCompletionDate && record.transactionDisclosures?.kind !== "reverse_takeover_filing_notice" ? `<div class="timeline-row"><span>反向收购完成日</span><strong>${formatDate(record.transactionCompletionDate)}</strong></div>` : ""}
          ${listedTimelineRows}
        </div>
      </div>
      <div class="detail-item">
        <span>阶段耗时 · ${dayUnit}</span>
        <div class="detail-days">
          ${daysRows}
        </div>
      </div>
      <div class="detail-item">
        <span>发行人类别</span>
        <strong>${renderIssuerType(record)}</strong>
      </div>
      <div class="detail-item">
        <span>${listedPage ? "上市日总市值" : "A 股状态与估值"}</span>
        <div>${listedPage ? `<div class="market-cap-detail">${formatListingMarketCap(record)}</div>` : `${escapeHtml(record.aShareStatus)}<div class="market-cap-detail">${formatMarketCap(record)}</div>`}${renderValuationDetails(record, listedPage)}</div>
      </div>
      <div class="detail-item">
        <span>行业分类</span>
        <div class="tag-list">${industryList || escapeHtml(detailIndFallback)}</div>
      </div>
      ${record.historicalApplicantIndustry?.scope === "original_applicant_group_as_filed" ? `
        <div class="detail-item">
          <span>原申请人集团行业（合并前）</span>
          <div>${escapeHtml(record.historicalApplicantIndustry.legalIssuer)} · ${escapeHtml(record.historicalApplicantIndustry.code)} ${escapeHtml(record.historicalApplicantIndustry.label)}</div>
          <div>申请编号 ${escapeHtml(record.historicalApplicantIndustry.applicationId)} · AP ${escapeHtml(record.historicalApplicantIndustry.apDate)} · 财务期末 ${escapeHtml(record.historicalApplicantIndustry.periodEnd)}</div>
        </div>` : ""}
      <div class="detail-item">
        <span>行业与主管部门语境</span>
        <div class="tag-list">${regulatorList || '<span>常规境外上市备案</span>'}</div>
      </div>
      <div class="detail-item">
        <span>时间线核验说明</span>
        <div class="tag-list">${timelineFlags || `<span>${escapeHtml(qualityLabel)}</span>`}</div>
      </div>
      <div class="detail-item">
        <span>保荐机构与协调人</span>
        <div class="sponsor-detail-list">${(sponsorList + renderListingRole(record, true)) || "<span>待披露</span>"}</div>
      </div>
      ${renderTransactionDisclosures(record)}
      ${renderIssuerFees(record)}
      ${renderListingEconomics(record)}
      <div class="detail-item">
        <span>证监会补充材料要求</span>
        <div>${escapeHtml(record.feedbackStatus)}</div>
        ${feedbackItems ? `<div class="feedback-list">${feedbackItems}</div>` : ""}
      </div>
      <div class="detail-item">
        <span>公开披露原件</span>
        <div class="source-list">${sourceLinks || '<span class="muted">暂无公开链接</span>'}</div>
      </div>
    </div>
  `;
}

function trackerTitle() {
  const stageTitles = {
    all: "监管节奏追踪 · 全部",
    applying: "监管节奏追踪 · 上市申请中",
    listed: "监管节奏追踪 · 已上市",
    other: "监管节奏追踪 · 搁置/撤回"
  };
  return stageTitles[state.hkexStage] || "监管节奏追踪";
}

// ============================================================
// 项目总录 (HKEX AP & Listing Master Directory — 858 Issuers)
// ============================================================
function isChapter18Record(record) {
  if (/- ?[bBpPcC]\b/.test(record.issuerName || "")) return true;
  const hay = [...(record.industryTags || []), ...(record.statusTags || []), record.structureType || ""].join(" ");
  return /18[AC]/i.test(hay);
}

const latestHkexDocMemo = new WeakMap();
const zhNumCollator = new Intl.Collator("zh-Hans", { numeric: true, sensitivity: "base" });
const enBaseCollator = new Intl.Collator("en", { sensitivity: "base" });

function latestHkexDoc(record) {
  const bucket = Math.floor(Date.now() / 60000);
  const cached = latestHkexDocMemo.get(record);
  if (cached && cached.roster === state.feeRosterData && cached.bucket === bucket) return cached.doc;
  const doc = computeLatestHkexDoc(record);
  latestHkexDocMemo.set(record, { roster: state.feeRosterData, bucket, doc });
  return doc;
}

function computeLatestHkexDoc(record) {
  const apps = record.hkexPublishedApplications || [];
  const docs = apps.flatMap(a => a.documents || []).filter(d => d && d.date);
  const rankDoc = label => /PHIP/i.test(label) ? 4 : /Application Proof.*Revised/i.test(label) ? 3 : /Application Proof/i.test(label) ? 2 : /OC Announcement/i.test(label) ? 1 : 0;
  docs.sort((a, b) => (b.date < a.date ? -1 : b.date > a.date ? 1 : 0) || rankDoc(b.label) - rankDoc(a.label));
  const roundCount = docs.filter(d => /Application Proof/i.test(d.label || "")).length || apps.length;
  const liveBook = liveBookbuildingByIssuerMap().get(record.id);
  if (liveBook) {
    return { kind: "bookbuilding", labelZh: liveBook.publicOfferClosed ? liveBook.statusLabel : liveBook.isRelaunch ? "搁置后重启招股中" : "公开招股中", date: liveBook.prospectusDate, url: liveBook.sources?.[0] || "", count: docs.length, roundCount, liveBook };
  }
  const notice = currentOfferingNotice(record);
  if (notice) {
    return { kind: "paused_offer", labelZh: offeringNoticeLabels(notice)[2], date: notice.date, url: notice.url, count: docs.length, roundCount };
  }
  const listDate = listingOrCompletionDate(record);
  if (hkexListingStage(record) === "listed" && listDate) {
    const routeLabel = record.specialListingRoute === "rto"
      ? "RTO 反向收购完成"
      : record.specialListingRoute === "introduction"
        ? "介绍上市挂牌"
        : record.specialListingRoute === "de_spac"
          ? "De-SPAC 并购挂牌"
          : record.specialListingRoute === "gem_to_main_transfer"
            ? "GEM 转主板挂牌"
            : "港交所挂牌";
    return { kind: "listed", labelZh: routeLabel, date: listDate, url: record.transactionCompletionSourceUrl || record.hkexListingSourceUrl || "", count: docs.length, roundCount };
  }
  if (docs.length) {
    const top = docs[0], lbl = top.label || "";
    const kind = /PHIP/i.test(lbl) ? "phip" : /Application Proof.*Revised/i.test(lbl) ? "ap_revised" : /Application Proof/i.test(lbl) ? "ap_first" : "oc";
    const labelZh = kind === "phip" ? "PHIP 聆讯后" : kind === "ap_revised" ? "修订 AP" : kind === "ap_first" ? "首次 AP" : /Termination/i.test(lbl) ? "OC 变更" : "OC 委任";
    return { kind, labelZh, date: top.date, url: top.url || "", count: docs.length, roundCount };
  }
  if (record.hkexConfidentialFilingDate) {
    return { kind: "confidential", labelZh: "密交申请", date: record.hkexConfidentialFilingDate, url: "", count: 0, roundCount: 1 };
  }
  if (record.currentA1Date || record.a1Date) {
    return { kind: "a1", labelZh: record.hkexApplicationStatusLabelZh || "A1 递表", date: record.currentA1Date || record.a1Date, url: "", count: 0, roundCount: 1 };
  }
  return { kind: "notice", labelZh: "证监会公示", date: record.noticeDate || record.csrcReceivedDate || "", url: "", count: 0, roundCount: 0 };
}

const dirActivityMemo = new WeakMap();
function directoryActivityDate(record) {
  const doc = latestHkexDoc(record);
  const cached = dirActivityMemo.get(record);
  if (cached && cached.doc === doc) return cached.maxDate;
  let maxDate = "";
  for (const d of [record.issuerListingDecision?.announcedDate, record.hkexLatestDocumentDate, doc.date, record.currentA1Date, listingOrCompletionDate(record), record.noticeDate, record.a1Date]) {
    if (d && d > maxDate) maxDate = d;
  }
  dirActivityMemo.set(record, { doc, maxDate });
  return maxDate;
}

function directoryRecent30Cutoff() {
  const asOf = state.data?.meta?.generatedAt?.slice(0, 10) || P0_WAITING.asOf;
  const ts = Date.parse(`${asOf}T00:00:00Z`);
  if (!Number.isFinite(ts)) return "";
  return new Date(ts - 30 * 864e5).toISOString().slice(0, 10);
}

function isDirectoryRecent30(record) {
  const cutoff = directoryRecent30Cutoff();
  return Boolean(cutoff) && directoryActivityDate(record) >= cutoff;
}

function directoryRecordMatchesDocStatus(record, docFilter) {
  if (!docFilter || docFilter === "all") return true;
  if (docFilter === "recent30") return isDirectoryRecent30(record);
  if (docFilter === "listed") return hkexListingStage(record) === "listed";
  if (docFilter === "paused_offer") return Boolean(currentOfferingNotice(record));
  const docs = (record.hkexPublishedApplications || []).flatMap(a => a.documents || []);
  if (docFilter === "phip") return docs.some(d => /PHIP/i.test(d.label || ""));
  if (docFilter === "ap_revised") return docs.some(d => /Application Proof/i.test(d.label || "") && /Revised/i.test(d.label || ""));
  if (docFilter === "ap_first") return docs.some(d => /Application Proof/i.test(d.label || "") && /1st/i.test(d.label || ""));
  if (docFilter === "oc") return docs.some(d => /OC Announcement/i.test(d.label || ""));
  return true;
}

function getDirectoryFilteredRecords() {
  const all = state.data?.records || [];
  const rawQ = String(state.dirQuery || "").trim();
  const rows = all.filter(r => {
    if (state.dirStage !== "all" && hkexListingStage(r) !== state.dirStage) return false;
    if (state.dirType !== "all") {
      if (state.dirType === "other") {
        if (!["other", "de_spac", "hdr"].includes(issuerTypeKey(r))) return false;
      } else if (!recordMatchesRegimeFilter(r, state.dirType)) {
        return false;
      }
    }
    if (!directoryRecordMatchesDocStatus(r, state.dirDocStatus)) return false;
    if (state.dirIndustry !== "all" && !effectiveIndustryMeta(r).csrcCats.includes(state.dirIndustry) && !effectiveIndustryMeta(r).bizTags.includes(state.dirIndustry)) return false;
    if (state.dirSponsor !== "all" && !(r.sponsors || []).includes(state.dirSponsor) && !sponsorLabels(r).includes(state.dirSponsor)) return false;
    if (rawQ && !recordMatchesSearchQuery(r, rawQ)) return false;
    return true;
  });

  const dir = state.dirSortDir === "asc" ? 1 : -1;
  const keyOf = r => {
    if (state.dirSort === "issuerName") return nameParts(r).primary || r.issuerName || "";
    if (state.dirSort === "currentA1Date") return r.currentA1Date || r.a1Date || "";
    if (state.dirSort === "a1Date") return r.a1Date || "";
    if (state.dirSort === "hkexListingDate") return listingOrCompletionDate(r) || "";
    if (state.dirSort === "marketCap") {
      if (r.listingMarketCapSampleEligible && Number.isFinite(r.listingMarketCapHkdBn)) return r.listingMarketCapHkdBn;
      if (isAhCandidate(r) && r.aShareMarketCapRankEligible && Number.isFinite(r.aShareMarketCapAtA1RmbBn)) return r.aShareMarketCapAtA1RmbBn;
      return null;
    }
    return directoryActivityDate(r);
  };
  const isIsoSort = state.dirSort !== "issuerName" && state.dirSort !== "marketCap";
  const keyed = rows.map(r => ({ r, k: keyOf(r), nm: String(r.issuerName || "") }));
  keyed.sort((a, b) => {
    const ka = a.k, kb = b.k;
    const ma = ka === null || ka === "", mb = kb === null || kb === "";
    if (ma && mb) return enBaseCollator.compare(a.nm, b.nm);
    if (ma) return 1;
    if (mb) return -1;
    if (typeof ka === "number" && typeof kb === "number") return (ka - kb) * dir;
    const cmp = isIsoSort
      ? (ka < kb ? -1 : ka > kb ? 1 : 0)
      : zhNumCollator.compare(String(ka), String(kb));
    return cmp !== 0 ? cmp * dir : enBaseCollator.compare(a.nm, b.nm);
  });
  return keyed.map(x => x.r);
}

function populateDirectoryFilters() {
  if (!state.data?.records) return;
  const indEl = document.getElementById("dirIndustryFilter");
  if (indEl) populateSelect("dirIndustryFilter", getUniqueOptions(r => r.csrcIndustryTags || []), state.dirIndustry, "全部行业", "dirIndustry");
  const spEl = document.getElementById("dirSponsorFilter");
  if (spEl) populateSelect("dirSponsorFilter", getUniqueOptions(r => sponsorLabels(r)), state.dirSponsor, "全部保荐人", "dirSponsor");
}

function renderDirectoryPulse() {
  const root = document.getElementById("directoryPulseStrip");
  if (!root || !state.data?.records) return;
  const all = state.data.records;
  const counts = hkexListingStageCounts(all);
  const recent30 = all.filter(isDirectoryRecent30).length;
  const ahAll = all.filter(r => issuerTypeKey(r) === "a_h");
  const ahApplying = ahAll.filter(r => hkexListingStage(r) === "applying").length;
  const ahListed = ahAll.filter(r => hkexListingStage(r) === "listed").length;
  const pausedCount = all.filter(r => currentOfferingNotice(r)).length;
  const isAllClean = state.dirType === "all" && state.dirDocStatus === "all";

  const cards = [
    { key: "applying", label: "在审申请 (AP)", val: counts.applying, sub: "港交所活跃申报 / 审核中", active: state.dirStage === "applying" && isAllClean },
    { key: "recent30", label: "近30日递表 / 更新", val: recent30, sub: "新交表、PHIP 聆讯与挂牌", active: state.dirDocStatus === "recent30" },
    { key: "ah", label: "A+H 申报与上市", val: ahAll.length, sub: `在审 ${ahApplying} · 已上市 ${ahListed}`, active: state.dirType === "a_h" && state.dirStage === "all" && state.dirDocStatus === "all" },
    { key: "listed", label: "已挂牌上市", val: counts.listed, sub: "2023-03 以来港股主板新股", active: state.dirStage === "listed" && isAllClean },
    { key: "paused", label: "发售搁置 ↗", val: pausedCount, sub: "跳转发售搁置专题工作台", active: false },
    { key: "other", label: "搁置 / 撤回", val: counts.other, sub: "申请失效、撤回或发回", active: state.dirStage === "other" && isAllClean }
  ];

  root.innerHTML = cards.map(c => `<button type="button" class="stat-cell is-clickable dir-pulse-card${c.active ? " is-active" : ""}" data-dir-pulse="${c.key}" aria-pressed="${c.active}"><span class="stat-label">${c.label}</span><strong class="stat-val col-num">${formatNumber(c.val, "integer")}</strong><small class="stat-sub">${c.sub}</small></button>`).join("");

  document.querySelectorAll("[data-dir-stage]").forEach(btn => {
    const active = btn.dataset.dirStage === state.dirStage;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-dir-stage-count]").forEach(el => {
    el.textContent = formatNumber(counts[el.dataset.dirStageCount] || 0, "integer");
  });
}

function directoryListedPublicOfferAnchor(record, round) {
  if (record.specialListingRoute || round?.route !== "listed_offering" || round.issuerId !== record.id
      || round.code !== record.hkexListingStockCode || round.listingDate !== record.hkexListingDate) return "";
  if (round.offered?.currency !== "HKD") return "";
  const gross = Number(round.offered?.gross?.value);
  if (!Number.isFinite(gross) || gross <= 0) return "";
  return `<strong>${formatChineseUnitAmount(gross, "HKD")}</strong><small>公开发售 · 募资总额（绿鞋前）</small>`;
}

function renderDirectory() {
  const tbody = document.getElementById("directoryRows");
  if (!tbody || !state.data?.records) return;
  renderedViewSig.directory = computeViewSig("directory");
  const snap = document.getElementById("dirSnapshotMeta");
  if (snap && state.data.meta?.generatedAt) {
    snap.textContent = `港交所与证监会公开总库 · 共 ${formatNumber(state.data.records.length, "integer")} 家 · 更新于 ${state.data.meta.generatedAt.replace("T", " ").slice(0, 16)}（香港）`;
  }
  const setVal = (id, val) => { const el = document.getElementById(id); if (el && el.value !== val) el.value = val; };
  setVal("dirSearch", state.dirQuery);
  setVal("dirTypeFilter", state.dirType);
  setVal("dirDocFilter", state.dirDocStatus);
  setVal("dirIndustryFilter", state.dirIndustry);
  setVal("dirSponsorFilter", state.dirSponsor);
  setVal("dirSortSelect", state.dirSort);
  renderDirectoryPulse();

  const rows = getDirectoryFilteredRecords();
  const metaStrip = document.getElementById("directoryMetaStrip");
  if (metaStrip) {
    metaStrip.innerHTML = `<span>已筛选 <strong>${formatNumber(rows.length, "integer")}</strong> / ${formatNumber(state.data.records.length, "integer")} 家港股项目</span><span class="meta-strip-hint">港交所主板在审 AP、PHIP 及已挂牌发行人</span>`;
  }

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted empty-row"><div class="empty-state-row"><p>未找到符合当前条件的港股项目</p><button type="button" data-reset-view="directory">清除筛选，恢复全部 ${state.data.records.length} 家</button></div></td></tr>`;
    const pg = document.getElementById("dirPaginationBar");
    if (pg) pg.innerHTML = "";
    return;
  }

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  state.dirPage = Math.min(Math.max(1, Number(state.dirPage) || 1), pageCount);
  const startIndex = (state.dirPage - 1) * PAGE_SIZE;
  const pageRows = rows.slice(startIndex, startIndex + PAGE_SIZE);
  const endIndex = startIndex + pageRows.length;
  const roundByIssuer = new Map([
    ...eligibleFeeRoster().map(r => [r.issuerId, r]),
    ...liveBookbuildingOffers().map(r => [r.issuerId, r])
  ]);
  const specialRouteBadgeLabels = {
    rto: "RTO 反向收购",
    de_spac: "De-SPAC",
    introduction: "介绍上市",
    gem_to_main_transfer: "GEM转主板",
    hdr: "HDR"
  };

  tbody.innerHTML = pageRows.map(record => {
    const names = nameParts(record);
    const stage = hkexListingStage(record);
    const doc = latestHkexDoc(record);
    const matchedRound = roundByIssuer.get(record.id);
    const matchedTx = txForRecord(record);
    const regimeMeta = recordRegimeMeta(record);
    const spRoute = record.specialListingRoute || "";
    const spRouteLabel = specialRouteBadgeLabels[spRoute] || "";
    const regimeBadgesHtml = regimeMeta.badges
      .map(b => `<button type="button" class="dir-regime-tag ${escapeHtml(b.cls)}${state.dirType === b.key ? " is-active" : ""}" data-dir-type-jump="${escapeHtml(b.key)}" title="${escapeHtml(b.title)}">${escapeHtml(b.label)}</button>`)
      .join("");
    const codeTags = [
      record.hkexListingStockCode ? `<span class="mono-code">${escapeHtml(record.hkexListingStockCode)}.HK</span>` : "",
      spRoute === "rto" ? '<span class="dir-tag-route is-rto">RTO 反向收购</span>' : (spRouteLabel ? `<span class="dir-tag-route">${escapeHtml(spRouteLabel)}</span>` : ""),
      record.aShareCode ? `<span class="mono-code is-ashare">A股 ${escapeHtml(record.aShareCode)}</span>` : "",
      regimeBadgesHtml
    ].filter(Boolean).join("");
    const crossLinks = [
      matchedRound ? `<button type="button" class="cross-link-chip${matchedRound.route === "paused_offer" ? " is-paused" : matchedRound.route === "bookbuilding" ? " is-live" : ""}" data-dir-round="${escapeHtml(matchedRound.id)}">${matchedRound.route === "bookbuilding" ? "招股档案" : matchedRound.route === "paused_offer" ? "搁置档案" : "费用档案"} ↗</button>` : "",
      matchedTx ? `<button type="button" class="cross-link-chip is-tx" data-dir-tx="${escapeHtml(matchedTx.id)}">交易先例 ↗</button>` : ""
    ].filter(Boolean).join("");

    // Col 2: HKEX + CSRC unified status (zero empty holes)
    const hkexStagePill = doc.kind === "bookbuilding"
      ? `<span class="dir-hkex-pill is-live">${escapeHtml(doc.liveBook?.publicOfferClosed ? doc.liveBook.statusLabel : "招股中")}</span>`
      : doc.kind === "paused_offer"
        ? '<span class="dir-hkex-pill is-paused">发售搁置</span>'
        : stage === "listed"
          ? `<span class="dir-hkex-pill is-listed">${spRoute === "rto" ? "已挂牌 · RTO" : "已挂牌"}</span>`
          : doc.kind === "phip"
            ? '<span class="dir-hkex-pill is-phip">PHIP 聆讯后</span>'
            : stage === "applying"
              ? '<span class="dir-hkex-pill is-active">在审 AP</span>'
              : `<span class="dir-hkex-pill is-other">${escapeHtml(record.hkexApplicationStatusLabelZh || "失效/撤回")}</span>`;
    const csrcShort = spRoute === "rto" && record.status === "notice_issued" ? "反向收购备案通知" : statusLabel(record.status);

    // Col 3: Latest disclosure milestone
    const milestoneDate = doc.date || record.currentA1Date || record.a1Date || "—";
    const roundMeta = spRoute === "rto" && stage === "listed"
      ? `新上市申请 A1 ${record.a1Date || "—"}${record.currentA1Date && record.currentA1Date !== record.a1Date ? ` · 续发 ${record.currentA1Date}` : ""}`
      : stage === "listed"
        ? (record.hkexProspectusDate ? `招股书 ${record.hkexProspectusDate}` : (record.a1Date ? `首轮 A1 ${record.a1Date}` : "港交所主板"))
        : doc.roundCount > 1
          ? `第 ${doc.roundCount} 轮递表 · ${doc.count} 份文件`
          : record.a1Date && record.a1Date !== milestoneDate
            ? `首轮 A1 ${record.a1Date}`
            : (doc.count ? `${doc.count} 份公开文件` : "公开申请记录");

    // Col 4: Structure & Industry (858/858 populated, zero Undetermined)
    const typePrimary = issuerTypeInfo(record).primary;
    const effInd = effectiveIndustryMeta(record);
    const indTags = [...effInd.csrcCats.slice(0, 1), ...effInd.bizTags.slice(0, 1)];
    const fallbackIndLabel = effInd.fallbackLabel;
    const routeChipHtml = spRouteLabel && spRouteLabel !== typePrimary ? `<span class="dir-type-chip${spRoute === "rto" ? " is-rto" : ""}">${escapeHtml(spRouteLabel)}</span>` : "";

    // Col 5: Zero-Hole Market Cap / Gross / Progress Anchor
    let anchorHtml = "";
    if (stage === "listed" && record.listingMarketCapSampleEligible && Number.isFinite(record.listingMarketCapHkdBn)) {
      const isEst = record.listingMarketCapProvenance?.status === "estimate";
      anchorHtml = `<strong>HKD ${rmbYiFormatter.format(record.listingMarketCapHkdBn * 10)}亿${isEst ? '<sup class="mcap-est-tag" title="按招股书或股权公开口径估值">估</sup>' : ""}</strong><small>上市日总市值${matchedRound?.offered?.gross?.value ? ` · 募 ${formatChineseUnitAmount(matchedRound.offered.gross.value, "HKD")}` : ""}</small>`;
    } else if (doc.kind === "bookbuilding" && doc.liveBook) {
      const b = doc.liveBook;
      anchorHtml = `<strong>HKD ${(Number(b.gross.lowHkd) / 1e8).toFixed(2)}–${(Number(b.gross.highHkd) / 1e8).toFixed(2)}亿</strong><small>${escapeHtml(b.subStatusLabel || "招股建档中")}</small>`;
    } else if (doc.kind === "paused_offer") {
      const notice = currentOfferingNotice(record), f = notice?.research;
      if (f) {
        const hi = f.offerShares * f.priceHigh / 1e8, lo = f.priceLow == null ? null : f.offerShares * f.priceLow / 1e8;
        anchorHtml = `<strong>HKD ${lo == null ? "最高 " : offeringNumber(lo, 1) + "–"}${offeringNumber(hi, 1)}亿</strong><small>拟募资（绿鞋前）</small>`;
      }
    } else if (spRoute === "rto") {
      anchorHtml = `<strong>RTO 反向收购上市</strong><small>${record.transactionCompletionDate ? `交割 ${escapeHtml(record.transactionCompletionDate)}` : "LR 14.06B 新上市申请"}${record.id === "genor biopharma holdings limited" ? " · 联席保荐费 USD 390万" : ""}</small>`;
    } else if (spRoute === "introduction" && stage === "listed") {
      anchorHtml = `<strong>介绍上市（无募资）</strong><small>挂牌 ${escapeHtml(record.hkexListingDate || "—")}</small>`;
    } else if (spRoute === "de_spac" && stage === "listed") {
      anchorHtml = `<strong>De-SPAC 并购上市</strong><small>继承公司挂牌 ${escapeHtml(record.hkexListingDate || "—")}</small>`;
    } else if (spRoute === "gem_to_main_transfer" && stage === "listed") {
      anchorHtml = `<strong>GEM 转主板上市</strong><small>转板生效 ${escapeHtml(record.hkexListingDate || "—")}</small>`;
    } else if (stage === "listed") {
      anchorHtml = directoryListedPublicOfferAnchor(record, matchedRound) ||
        `<strong>已挂牌</strong><small>上市日总市值待补</small>`;
    } else if (isAhCandidate(record) && Number.isFinite(record.aShareMarketCapAtA1RmbBn) && record.aShareMarketCapAtA1RmbBn > 0) {
      anchorHtml = `<strong>CNY ${rmbYiFormatter.format(record.aShareMarketCapAtA1RmbBn * 10)}亿</strong><small>A1 日 A 股参考市值</small>`;
    }
    if (!anchorHtml) {
      const a1 = record.a1Date || record.currentA1Date;
      const elapsed = a1 && typeof p0Elapsed === "function" ? p0Elapsed(a1, "calendar") : null;
      anchorHtml = a1
        ? `<strong>首轮 ${escapeHtml(a1)}</strong><small>${stage === "applying" && typeof elapsed === "number" ? `在途 ${formatDayValue(elapsed)} 自然日` : "历史申报轮次"}</small>`
        : `<strong>${escapeHtml(csrcShort)}</strong><small>${escapeHtml(record.noticeDate || record.csrcReceivedDate || "公开备案")}</small>`;
    }

    // Col 6: Clickable Sponsors
    const spEntries = sponsorDisplayEntries(record);
    const spHtml = record.sponsorAppointmentStatus === "waived"
      ? '<span class="muted">获豁免委聘</span>'
      : spEntries.length
        ? spEntries.slice(0, 3).map(e => renderSponsorJumpChip(e.shortName, sponsorIdForName(e.fullName) || sponsorIdForName(e.shortName), e.fullName)).join(" · ") + (spEntries.length > 3 ? ` <span class="cs-more-count">+${spEntries.length - 3}</span>` : "")
        : (renderListingRole(record) || '<span class="muted">待披露</span>');

    return `<tr class="dir-row" data-dir-record-id="${escapeHtml(record.id)}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(names.primary)}">
      <td class="dir-cell-issuer">
        <div class="dir-issuer-top"><strong>${escapeHtml(names.primary)}</strong>${crossLinks}</div>
        <div class="dir-issuer-sub">${codeTags}<span>${escapeHtml(names.secondary || "")}</span></div>
      </td>
      <td class="dir-cell-status">${hkexStagePill}<span class="badge ${escapeHtml(record.status)}"><b>${escapeHtml(csrcShort)}</b></span></td>
      <td class="dir-cell-milestone"><strong class="col-num">${escapeHtml(milestoneDate)}</strong><span>${escapeHtml(doc.labelZh)}</span><small>${escapeHtml(roundMeta)}</small></td>
      <td class="dir-cell-industry"><div class="dir-type-chips"><span class="dir-type-chip">${escapeHtml(typePrimary)}</span>${routeChipHtml}</div><div class="tag-list">${indTags.map(t => `<span>${escapeHtml(t)}</span>`).join("") || escapeHtml(fallbackIndLabel)}</div></td>
      <td class="dir-cell-anchor col-num">${anchorHtml}</td>
      <td class="dir-cell-sponsors"><div class="dir-sponsors-list">${spHtml}</div></td>
    </tr>`;
  }).join("");

  const pg = document.getElementById("dirPaginationBar");
  if (pg) {
    pg.innerHTML = `
      <div class="pagination-copy"><strong>第 ${formatNumber(startIndex + 1, "integer")}–${formatNumber(endIndex, "integer")} 条</strong><span>共 ${formatNumber(rows.length, "integer")} 家 · 第 ${state.dirPage} / ${pageCount} 页</span></div>
      <div class="pagination-actions"><button type="button" data-dir-page="${state.dirPage - 1}"${state.dirPage <= 1 ? " disabled" : ""}>上一页</button><button type="button" data-dir-page="${state.dirPage + 1}"${state.dirPage >= pageCount ? " disabled" : ""}>下一页</button></div>
    `;
  }
}

function bindDirectoryControls() {
  const root = document.getElementById("directoryView");
  if (!root) return;
  let dirInputRaf = 0;
  const scheduleDirRender = () => {
    if (typeof window.requestAnimationFrame !== "function") {
      state.dirPage = 1;
      renderDirectory();
      syncUrl();
      return;
    }
    if (dirInputRaf) window.cancelAnimationFrame(dirInputRaf);
    dirInputRaf = window.requestAnimationFrame(() => {
      dirInputRaf = 0;
      state.dirPage = 1;
      renderDirectory();
      syncUrl();
    });
  };
  document.getElementById("dirSearch")?.addEventListener("input", e => { state.dirQuery = e.target.value; scheduleDirRender(); });
  for (const [id, key] of [["dirTypeFilter", "dirType"], ["dirDocFilter", "dirDocStatus"], ["dirIndustryFilter", "dirIndustry"], ["dirSponsorFilter", "dirSponsor"], ["dirSortSelect", "dirSort"]]) {
    document.getElementById(id)?.addEventListener("change", e => { state[key] = e.target.value; state.dirPage = 1; renderDirectory(); syncUrl(); });
  }
  document.getElementById("dirResetBtn")?.addEventListener("click", () => p0Reset("directory"));

  root.addEventListener("click", e => {
    const firmBtn = e.target.closest("[data-global-firm]");
    if (firmBtn) return; // handled by global click handler
    const regimeBtn = e.target.closest("[data-dir-type-jump]");
    if (regimeBtn?.dataset?.dirTypeJump) {
      e.stopPropagation();
      const k = regimeBtn.dataset.dirTypeJump;
      state.dirType = state.dirType === k ? "all" : k;
      state.dirPage = 1;
      renderDirectory();
      syncUrl();
      return;
    }
    const roundBtn = e.target.closest("[data-dir-round]");
    if (roundBtn) { e.stopPropagation(); openOfferingDossier(roundBtn.dataset.dirRound); return; }
    const txBtn = e.target.closest("[data-dir-tx]");
    if (txBtn) { e.stopPropagation(); openTransaction(txBtn.dataset.dirTx, txBtn); return; }
    const pulse = e.target.closest("[data-dir-pulse]");
    if (pulse) {
      const k = pulse.dataset.dirPulse;
      if (k === "paused") { switchView("pausedOfferings"); return; }
      const wasActive = pulse.classList.contains("is-active");
      state.dirStage = "all"; state.dirType = "all"; state.dirDocStatus = "all"; state.dirPage = 1;
      if (!wasActive) {
        if (k === "applying" || k === "listed" || k === "other") state.dirStage = k;
        else if (k === "recent30") state.dirDocStatus = "recent30";
        else if (k === "ah") state.dirType = "a_h";
      }
      renderDirectory(); syncUrl(); return;
    }
    const stageBtn = e.target.closest("[data-dir-stage]");
    if (stageBtn) { state.dirStage = stageBtn.dataset.dirStage; state.dirPage = 1; renderDirectory(); syncUrl(); return; }
    const pageBtn = e.target.closest("[data-dir-page]");
    if (pageBtn && !pageBtn.disabled) { state.dirPage = Number(pageBtn.dataset.dirPage); renderDirectory(); syncUrl(); window.scrollTo(0, 0); return; }
    const row = e.target.closest("tr[data-dir-record-id]");
    if (row) openDetail(row.dataset.dirRecordId, true, row);
  });

  root.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("button,a,input,select")) return;
    const row = e.target.closest("tr[data-dir-record-id]");
    if (!row) return;
    e.preventDefault();
    openDetail(row.dataset.dirRecordId, true, row);
  });
}

function bindCornerstoneControls() {
  const root = document.getElementById("cornerstonesView");
  if (!root) return;
  const resetCsList = () => {
    state.csQuery = "";
    state.csArchetype = "all";
    state.csScope = "all";
    state.csSort = "total";
    state.csPage = 1;
    state.csChannel = "all";
    state.csId = "";
  };
  document.getElementById("csSearch")?.addEventListener("input", e => { state.csQuery = e.target.value; state.csPage = 1; renderCornerstones(); syncUrl(); });
  document.getElementById("csSortSelect")?.addEventListener("change", e => { state.csSort = e.target.value || "total"; state.csPage = 1; renderCornerstones(); syncUrl(); });
  document.getElementById("csResetBtn")?.addEventListener("click", () => { resetCsList(); renderCornerstones(); syncUrl(); document.getElementById("csSearch")?.focus(); });
  root.addEventListener("input", e => {
    if (e.target.id === "csSynopticSlider") {
      stopCsSynopticPlay();
      updateCsSynopticFrame(Number(e.target.value));
    }
  });
  let isScrubbingSvg = false;
  const scrubSvgEvent = e => {
    const svg = document.getElementById("csSynopticSvg");
    const syn = csSynopticMemo.data;
    if (!svg || !syn?.months?.length) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = (e.clientX - rect.left) / rect.width;
    const { W, padL, padR } = CS_SYNOPTIC_GEOM;
    const padLFrac = padL / W, padRFrac = padR / W;
    const norm = Math.max(0, Math.min(0.9999, (relX - padLFrac) / (1 - padLFrac - padRFrac)));
    const idx = Math.floor(norm * syn.months.length);
    stopCsSynopticPlay();
    updateCsSynopticFrame(idx, syn);
  };
  root.addEventListener("pointerdown", e => {
    if (e.target.closest("#csSynopticSvg") && !e.target.closest("[data-cs-archetype]")) {
      isScrubbingSvg = true;
      scrubSvgEvent(e);
    }
  });
  window.addEventListener("pointermove", e => { if (isScrubbingSvg) scrubSvgEvent(e); });
  window.addEventListener("pointerup", () => { isScrubbingSvg = false; });
  root.addEventListener("click", e => {
    if (e.target.closest("[data-global-firm]")) return;
    const anchorBtn = e.target.closest("[data-cs-thermo-anchor]");
    if (anchorBtn) {
      csThermoState.includeAnchors = anchorBtn.dataset.csThermoAnchor === "1";
      renderCsSynopticThermometer(document.getElementById("csThermometer"), ensureCornerstoneCache().coverage, ensureCornerstoneCache().profiles, false);
      return;
    }
    const modeBtn = e.target.closest("[data-cs-thermo-mode]");
    if (modeBtn) {
      csThermoState.mode = modeBtn.dataset.csThermoMode || "rolling3m";
      renderCsSynopticThermometer(document.getElementById("csThermometer"), ensureCornerstoneCache().coverage, ensureCornerstoneCache().profiles, false);
      return;
    }
    const metricBtn = e.target.closest("[data-cs-thermo-metric]");
    if (metricBtn) {
      csThermoState.metric = metricBtn.dataset.csThermoMetric || "usd";
      renderCsSynopticThermometer(document.getElementById("csThermometer"), ensureCornerstoneCache().coverage, ensureCornerstoneCache().profiles, false);
      return;
    }
    const collapseBtn = e.target.closest("[data-cs-thermo-collapse]");
    if (collapseBtn) {
      stopCsSynopticPlay();
      csThermoState.collapsed = !csThermoState.collapsed;
      const th = document.getElementById("csThermometer");
      th?.classList.toggle("is-collapsed", csThermoState.collapsed);
      collapseBtn.setAttribute("aria-expanded", String(!csThermoState.collapsed));
      collapseBtn.textContent = csThermoState.collapsed ? "展开气象图 ▾" : "收起 ▴";
      csThermoState.lastSig = "";
      return;
    }
    const playBtn = e.target.closest("[data-cs-thermo-play]");
    if (playBtn) {
      if (csThermoState.playing) {
        stopCsSynopticPlay();
      } else {
        const syn = csSynopticMemo.data;
        if (!syn?.months?.length) return;
        csThermoState.playing = true;
        playBtn.classList.add("is-playing");
        playBtn.textContent = "⏸ 暂停";
        playBtn.setAttribute("aria-pressed", "true");
        if (csThermoState.idx >= syn.months.length - 1) updateCsSynopticFrame(0, syn);
        csThermoState.lastStepAt = performance.now();
        const stepLoop = (now) => {
          if (!csThermoState.playing || state.view !== "cornerstones" || state.csId) {
            stopCsSynopticPlay();
            return;
          }
          if (now - csThermoState.lastStepAt >= 680) {
            csThermoState.lastStepAt = now;
            const next = csThermoState.idx + 1;
            if (next >= syn.months.length) {
              stopCsSynopticPlay();
              return;
            }
            updateCsSynopticFrame(next, syn);
          }
          csThermoState.rafId = window.requestAnimationFrame(stepLoop);
        };
        csThermoState.rafId = window.requestAnimationFrame(stepLoop);
      }
      return;
    }
    const tickEl = e.target.closest("[data-cs-syn-tick],[data-cs-vol-bar]");
    if (tickEl) {
      stopCsSynopticPlay();
      updateCsSynopticFrame(Number(tickEl.dataset.csSynTick ?? tickEl.dataset.csVolBar));
      return;
    }
    const archBtnEarly = e.target.closest("[data-cs-archetype]");
    if (archBtnEarly) {
      const k = archBtnEarly.dataset.csArchetype;
      state.csArchetype = k === "all" ? "all" : (state.csArchetype === k ? "all" : k);
      state.csPage = 1;
      renderCornerstones();
      syncUrl();
      return;
    }
    const dealTrigger = e.target.closest("[data-cs-deal-round]");
    if (dealTrigger) {
      if (e.target.closest("a,details,summary")) return;
      e.stopPropagation();
      openOfferingDossier(dealTrigger.dataset.csDealRound);
      return;
    }
    const chanBtn = e.target.closest("[data-cs-channel]");
    if (chanBtn) { state.csChannel = chanBtn.dataset.csChannel || "all"; renderCornerstones(); return; }
    const pageBtn = e.target.closest("[data-cs-page]");
    if (pageBtn && !pageBtn.disabled) { state.csPage = Math.max(1, Number(pageBtn.dataset.csPage) || 1); renderCornerstones(); syncUrl(); window.scrollTo(0, 0); return; }
    const scopeBtn = e.target.closest("[data-cs-scope]");
    if (scopeBtn) { state.csScope = scopeBtn.dataset.csScope || "all"; state.csPage = 1; renderCornerstones(); syncUrl(); return; }
    const originBtn = e.target.closest("[data-cs-origin-back]");
    if (originBtn) { if (history.state?.fromUrl) history.back(); return; }
    const backBtn = e.target.closest("[data-cs-return]");
    if (backBtn) { returnCornerstones(); return; }
    const resetBtn = e.target.closest("[data-cs-reset]");
    if (resetBtn) { resetCsList(); renderCornerstones(); syncUrl(); return; }
    const archBtn = e.target.closest("[data-cs-archetype]");
    if (archBtn) { state.csArchetype = archBtn.dataset.csArchetype; state.csPage = 1; renderCornerstones(); syncUrl(); return; }
    const row = e.target.closest("tr[data-cs-id]");
    if (row) openCornerstoneProfile(row.dataset.csId, row);
  });
  root.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("button,a,input,select,summary")) return;
    const dealRow = e.target.closest("tr[data-cs-deal-round]");
    if (dealRow) { e.preventDefault(); openOfferingDossier(dealRow.dataset.csDealRound); return; }
    const row = e.target.closest("tr[data-cs-id]");
    if (row) { e.preventDefault(); openCornerstoneProfile(row.dataset.csId, row); }
  });
}

function bindPausedOfferingControls() {
  const root = document.getElementById("offeringsView");
  if (!root) return;
  root.addEventListener("click", e => {
    if (e.target.closest("[data-global-firm],[data-open-cornerstone],[data-offering-detail]")) return;
    const link = e.target.closest("a[data-round-id]");
    if (link) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openOfferingDossier(link.dataset.roundId);
      return;
    }
    if (e.target.closest("button,a,input,select,details,summary")) return;
    const row = e.target.closest("tr[data-paused-round],article[data-offer-round]");
    const roundId = row?.dataset?.pausedRound || row?.dataset?.offerRound;
    if (roundId) openOfferingDossier(roundId);
  });
  root.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("button,a,input,select,details,summary")) return;
    const row = e.target.closest("tr[data-paused-round],article[data-offer-round]");
    const roundId = row?.dataset?.pausedRound || row?.dataset?.offerRound;
    if (roundId) { e.preventDefault(); openOfferingDossier(roundId); }
  });
}

const transactionOpened = new Set();
const transactionRoles = {
  TrafficConsultant: "独立交通顾问",
  FA: "FA 财务顾问",
  OfferAgent: "要约代理",
  IFA: "IFA 独立财务顾问",
  ifa: "IFA 独立财务顾问",
  PlacingAgent: "配售代理／账簿管理人",
  Underwriter: "包销商",
  Sponsor: "保荐人",
  ReitManager: "REIT 基金管理人",
  RestructuringFA: "债务重组财务顾问",
  Accountant: "申报会计师",
  accountant: "鉴证／申报会计师",
  reporting_accountant: "申报会计师",
  auditor: "核数师／备考鉴证",
  "税务顾问": "税务顾问",
  Valuer: "独立估值师",
  valuer: "独立估值师",
  Valuer_All: "估值师及独立专家",
  Valuer_Property: "物业及土地估值师",
  Valuer_Equity: "企业及股权估值师",
  Valuer_Special: "船舶设备估值及专项顾问",
  IndependentExpertAU: "澳洲独立专家",
  legal_adviser: "法律顾问",
  "法律顾问": "法律顾问",
  Legal: "法律顾问",
  FA_IB: "投行 FA／保荐席位"
};
const transactionServices = {
  listing_rules_forecast_due_enquiry: "上市规则14.60A(3) · 盈利预测审阅",
  listing_rules_dcf_compilation: "上市规则14.60A(2) · 折现现金流计算核验",
  listing_rules_proforma_assurance: "备考财务资料鉴证",
  business_equity_valuation: "企业股权估值",
  equity_valuation: "企业股权估值",
  full_equity_valuation: "股东全部权益估值",
  business_valuation: "企业价值评估",
  creditor_rights_valuation: "债权资产估值",
  traffic_toll_forecast: "交通流量及通行费收入预测",
  scheme_opinion: "私有化独立意见",
  offer_opinion: "要约独立意见",
  offer_advice: "要约财务顾问",
  offer_execution: "要约代理",
  transaction_financial_advice: "并购交易财务顾问",
  financial_advice: "交易财务顾问",
  offer_ifa_appointment: "部分要约独立财务顾问委任",
  whitewash_adviser_appointment: "清洗豁免独立财顾委任",
  independent_financial_advice: "独立财务顾问意见",
  restructuring_independent_financial_advice: "重组独立财务顾问意见",
  connected_ifa_opinion: "14A 关连交易独立意见",
  major_vsa_ifa_opinion: "主要／非常重大交易意见",
  whitewash_opinion: "清洗豁免独立意见",
  rto_opinion: "反向收购独立意见",
  spinoff_advisory: "PN15 分拆财务顾问／保荐",
  spinoff_listing_sponsor: "分拆申请文件列示保荐人",
  listing_sponsor: "上市保荐人",
  reit_manager: "公募 REIT 基金管理",
  debt_restructuring_advisory: "境外债务重组顾问",
  placing_bookrunning: "股票配售代理／账簿管理",
  cb_bookrunning: "可转债／可交换债承销",
  rights_underwriting: "供股／公开招股包销",
  takeovers_profit_forecast: "收购守则盈利预测报告",
  profit_forecast_confirmation: "盈利预测确认报告",
  profit_forecast_calculation_assurance: "盈利预测算术核验",
  profit_forecast_arithmetic: "盈利预测计算核验",
  pro_forma_assurance: "备考财务资料鉴证",
  pro_forma: "未经审核备考财务资料鉴证",
  accountants_report: "申报会计师报告",
  financial_information_review: "财务资料审阅",
  historical_financial_information: "标的历史财务资料审阅",
  sse_review_response: "上交所重组问询核查意见",
  asset_transfer_legal_opinion: "资产交割法律意见书",
  property_valuation: "物业估值",
  vessel_valuation: "船舶估值",
  acquisition_due_diligence: "收购及尽职审查",
  australian_scheme_expert: "澳洲安排计划独立专家报告"
};
const transactionEvents = {
  initial_disclosure: "首次披露",
  first_disclosure: "首次披露",
  announcement: "首次披露",
  first_announcement: "首次披露",
  rule_3_5_announcement: "首次披露（3.5 公告）",
  rule_3_7: "首次披露（3.7 公告）",
  memorandum: "首次披露（谅解备忘录）",
  ifa_appointed: "委任独立财务顾问",
  dispatch: "通函／计划文件寄发",
  circular_dispatch: "通函寄发",
  composite_dispatch: "综合要约文件寄发",
  court_meeting: "法院会议表决",
  vote: "股东批准",
  egm: "股东特别大会批准",
  sgm: "股东特别大会批准",
  unconditional: "宣布无条件",
  court_sanction: "法院批准",
  effective: "计划生效",
  delisting: "撤销上市",
  control_completion: "控股权交割",
  share_sale_completion: "控股权交割",
  offer_close: "要约截止",
  offer_closing: "要约截止",
  close_of_offer: "要约截止",
  first_closing: "首个要约截止",
  final_closing: "最终要约截止",
  completion: "合并／交割完成",
  completion_confirmed: "公告确认已完成",
  debt_amendment_effective: "旧可转债修订生效",
  pn15_status_notice: "分拆阶段披露",
  implementation: "计划实施及介绍上市",
  placing_completion: "配售／发行交割",
  lapsed: "要约／计划失效",
  terminated: "协议终止"
};
const TRANSACTION_TIMEZONE_LABELS = {
  "Atlantic/Bermuda": "百慕大当地日期",
  "America/Cayman": "开曼当地日期",
  "Australia/Perth": "澳洲珀斯日期",
  "Australia/Sydney": "澳洲悉尼日期",
  "America/New_York": "美东当地日期",
  "Europe/London": "伦敦当地日期",
  "Asia/Shanghai": "中国内地日期",
  "Asia/Singapore": "新加坡当地日期"
};
function transactionEventLabel(e) {
  if (!e) return "进展节点";
  if(e.kind==="implementation"&&e.scope==="consideration_shares")return "代价股份已发行";
  return e.label || transactionEvents[e.kind] || e.kind || "进展节点";
}
function transactionTimezoneNote(tz) {
  if (!tz || tz === "Asia/Hong_Kong") return "";
  return TRANSACTION_TIMEZONE_LABELS[tz] || `${tz} 当地日期`;
}
const transactionMetricLabels = {last_full_day_premium_pct:"较最后交易日收盘溢价",placing_discount_pct:"配售价折让",conversion_premium_pct:"初始转股溢价",vote_for_pct:"赞成票／无利害关系已投票",against_total_disinterested_pct:"反对票／全部无利害关系股份"};
function normalizeTransactionText(value) { return String(value || "").normalize("NFKC").toLowerCase().replace(/[\s:：()（）.,，\-]/g, ""); }
function transactionMatchesCategory(row, cat) {
  if (!cat || cat === "all") return true;
  const c = String(row?.category || "");
  const rulesBlob = (row?.rules || []).map(r => `${r.code || ""} ${r.label || ""} ${r.application || ""}`).join(" ");
  switch (cat) {
    case "ch14_14a":
      return ["disclosable","discloseable","disclosable_acquisition","disclosable_disposal","share_transaction","major","major_acquisition","major_disposal","vsa","vsd","vsa_vsd","very_substantial_acquisition","very_substantial_disposal","extreme","acquisition","disposal","equipment_purchase","asset_purchase","procurement","connected","continuing_connected"].includes(c)
        || (c !== "reverse_takeover" && /HKEX:14(\.06\([1-5]\)|\.06C|\.33|\.44|A)/i.test(rulesBlob));
    case "disclosable":
      return ["disclosable","discloseable","disclosable_acquisition","disclosable_disposal","share_transaction","equipment_purchase"].includes(c) || /HKEX:14\.06\([12]\)|须予披露|股份交易/.test(rulesBlob);
    case "share_transaction":
      return c === "share_transaction" || /HKEX:14\.06\(1\)|股份交易/.test(rulesBlob);
    case "major":
      return ["major","major_acquisition","major_disposal"].includes(c) || (["acquisition","disposal"].includes(c) && /HKEX:14\.06\(3\)|HKEX:14\.44|主要交易|主要出售|主要收购/.test(rulesBlob));
    case "vsa_vsd":
      return ["vsa","vsd","vsa_vsd","very_substantial_acquisition","very_substantial_disposal","extreme"].includes(c) || (["acquisition","disposal"].includes(c) && /HKEX:14\.06\([45]\)|HKEX:14\.06C|非常重大|极端交易/.test(rulesBlob));
    case "acquisition":
      return ["acquisition","vsa","major_acquisition","disclosable_acquisition","equipment_purchase","asset_purchase"].includes(c);
    case "disposal":
      return ["disposal","vsd","major_disposal","disclosable_disposal"].includes(c);
    case "connected":
      return ["connected","continuing_connected"].includes(c) || /HKEX:14A|关连交易|持续关连/.test(rulesBlob);
    case "continuing_connected":
      return c === "continuing_connected" || /14A\.31|14A\.53|持续关连/.test(rulesBlob);
    case "takeovers":
      return ["scheme","offer","partial_offer","voluntary_offer","mandatory_offer","whitewash","special_deal","share_buyback"].includes(c);
    case "scheme":
      return c === "scheme";
    case "offer":
      return ["offer","partial_offer","voluntary_offer","mandatory_offer"].includes(c);
    case "whitewash":
      return ["whitewash","special_deal"].includes(c) || /清洗豁免|Whitewash|TC:25/i.test(rulesBlob);
    case "share_buyback":
      return c === "share_buyback" || /股份回购守则|Share Buy-backs/i.test(rulesBlob);
    case "reorg":
      return ["reverse_takeover","holding_substitution","spin_off","ah_share_absorption","debt_restructuring"].includes(c);
    case "reorganisation":
      return ["reverse_takeover","holding_substitution"].includes(c);
    case "reverse_takeover":
      return c === "reverse_takeover";
    case "spin_off":
      return c === "spin_off" || /PN15|第15项应用指引/i.test(rulesBlob);
    case "holding_substitution":
      return c === "holding_substitution";
    case "ah_share_absorption":
      return c === "ah_share_absorption";
    case "debt_restructuring":
      return c === "debt_restructuring";
    case "ecm":
      return ["topup_placing","placing","subscription","convertible_bond","exchangeable_bond","cb","rights_issue","open_offer","rights_open_offer"].includes(c);
    case "topup_placing":
      return ["topup_placing","placing","subscription"].includes(c);
    case "convertible_bond":
      return ["convertible_bond","exchangeable_bond","cb"].includes(c);
    case "rights_open_offer":
      return ["rights_issue","open_offer","rights_open_offer"].includes(c);
    default:
      return c === cat;
  }
}
const FIRST_BATCH_PENDING_DIAGRAMS = new Set([]);
const TX_LEAD_IB_ROLES = new Set(["Sponsor", "FA", "RestructuringFA", "PlacingAgent", "Underwriter"]);
const transactionIsLeadIB = m => TX_LEAD_IB_ROLES.has(m.role) && m.service !== "listing_rules_forecast_due_enquiry";
const TX_ROLE_SORT_RANK = {
  Sponsor: 1,
  FA: 2,
  RestructuringFA: 3,
  PlacingAgent: 4,
  Underwriter: 5,
  IFA: 10,
  ifa: 10,
  IndependentExpertAU: 11,
  Accountant: 12,
  reporting_accountant: 12,
  auditor: 12,
  accountant: 12,
  "税务顾问": 12,
  Valuer: 13,
  valuer: 13,
  legal_adviser: 14,
  "法律顾问": 14,
  TrafficConsultant: 15,
  ReitManager: 16
};
const TX_FIRM_PRIMARY_ALIASES = {
  "Jones Lang LaSalle Corporate Appraisal and Advisory Limited": ["Jones Lang LaSalle Limited"],
  "Savills Valuation and Professional Services (China) Limited": ["Savills Valuation and Professional Services Limited"],
  "CHFT Advisory and Appraisal Limited": ["CHFT Advisory and Appraisal Ltd."],
  "Shanghai Orient Appraisal Co., Ltd.": ["Shanghai Orient Appraisal Co., Ltd", "上海東洲資產評估有限公司", "上海东洲资产评估有限公司"],
  "Colliers International (Hong Kong) Limited": ["Colliers Appraisal & Advisory Services (Shanghai) Co., Ltd."],
  "Ernst & Young": ["EY S.p.A.", "安永华明会计师事务所（特殊普通合伙）"],
  "Deloitte Touche Tohmatsu": ["Deloitte", "德勤·關黃陳方會計師行"],
  "KPMG": ["KPMG Huazhen LLP", "畢馬威華振會計師事務所（特殊普通合夥）"],
  "SHINEWING (HK) CPA Limited": ["Shinewing (HK) CPA Limited"],
  "China International Capital Corporation Hong Kong Securities Limited": ["CICC"],
  "CITIC Securities (Hong Kong) Limited": ["CITIC Securities", "中信證券股份有限公司"],
  "Morgan Stanley Asia Limited": ["Morgan Stanley & Co. International plc"],
  "UBS AG Hong Kong Branch": ["UBS"],
  "DBS Asia Capital Limited": ["DBS", "DBS Bank Ltd."],
  "Deutsche Bank AG, Hong Kong Branch": ["Deutsche Bank"],
  "BOCI Asia Limited": ["BOCI"],
  "Guotai Junan Capital Limited": ["Guotai Junan Securities (Hong Kong) Limited", "国泰海通证券股份有限公司"],
  "Zheshang International Financial Holdings Co., Limited": ["Zheshang International", "浙商證券股份有限公司"],
  "Octal Capital Limited": ["OCTAL Capital Limited"],
  "Ignite Capital (Asia Pacific) Limited": ["Ignite Capital"],
  "北京市天元律師事務所": ["天元律師事務所", "北京市天元律师事务所", "天元律师事务所"],
  "方达律师事务所": ["Fangda Partners", "方達律師事務所"],
  "北京市金杜律師事務所": ["King & Wood Mallesons"],
};
const TX_FIRM_ALIAS_TO_PRIMARY = new Map(
  Object.entries(TX_FIRM_PRIMARY_ALIASES).flatMap(([pri, list]) => list.map(alias => [alias, pri]))
);
function txCanonicalPrimaryFirm(firm) {
  const f = String(firm || "").trim();
  return TX_FIRM_ALIAS_TO_PRIMARY.get(f) || f;
}
function transactionAdvisorMatches(mandateFirm, selectedAdvisor) {
  if (!selectedAdvisor || selectedAdvisor === "all") return true;
  const priMandate = txCanonicalPrimaryFirm(mandateFirm);
  const priSelected = txCanonicalPrimaryFirm(selectedAdvisor);
  if (priMandate === priSelected) return true;
  const aliases = TX_FIRM_PRIMARY_ALIASES[priSelected];
  return Boolean(aliases && aliases.includes(mandateFirm));
}
function transactionRoleMatches(mandate, roleFilter) {
  if (!roleFilter || roleFilter === "all") return true;
  const raw = String(mandate?.role || "").trim();
  const rl = raw.toLowerCase();
  if (roleFilter === "FA_IB") return ["fa", "sponsor", "placingagent", "placing agent", "underwriter", "restructuringfa"].includes(rl);
  if (roleFilter === "FA") return rl === "fa";
  if (roleFilter === "IFA") return rl === "ifa";
  if (roleFilter === "Valuer") return rl === "valuer";
  if (roleFilter === "Valuer_All") return ["valuer", "independentexpertau", "trafficconsultant"].includes(rl);
  if (roleFilter === "Valuer_Property") return ["valuer", "independentexpertau", "trafficconsultant"].includes(rl) && txValuerMatchesSubscope(mandate, "property");
  if (roleFilter === "Valuer_Equity") return ["valuer", "independentexpertau", "trafficconsultant"].includes(rl) && txValuerMatchesSubscope(mandate, "equity");
  if (roleFilter === "Valuer_Special") return ["valuer", "independentexpertau", "trafficconsultant"].includes(rl) && txValuerMatchesSubscope(mandate, "special");
  if (roleFilter === "Accountant") return ["accountant", "reporting_accountant", "auditor", "税务顾问"].includes(rl);
  if (roleFilter === "Legal") return ["legal", "legal_adviser", "legal_advisor", "法律顾问", "律师", "律所"].includes(rl);
  return raw === roleFilter;
}
const TX_INSTITUTIONAL_IB_RE = /China International Capital|\bCICC\b|中金|CITIC|CLSA|中信|Morgan Stanley|摩根士丹利|J\.?P\.?\s*Morgan|摩根大通|Goldman Sachs|高盛|\bUBS\b|瑞银|BofA|Merrill Lynch|美银|Citigroup|花旗|Hongkong and Shanghai Banking|\bHSBC\b|汇丰|Deutsche Bank|德意志|\bBNP\b|Barclays|Nomura|野村|Jefferies|Macquarie|麦格理|Shenwan Hongyuan|申万宏源|Haitong|Guotai Junan|国泰君安|海通|Huatai|华泰|GF Capital|GF Securities|广发|China Galaxy|银河|ICBC International|工银国际|CCB International|建银国际|BOCOM International|交银国际|\bBOCI\b|中银国际|CMB International|招银国际|\bABCI\b|农银国际|SPDB International|浦银国际|Cinda International|信达国际|CEB International|光银国际|Everbright|光大|\bCMS\b|China Merchants|招商|Guosen|国信|Orient Capital|东方|China Securities|中信建投|Industrial Securities|兴证|Zhongtai|中泰|Soochow|东吴|Sinolink|国金|Founder|方正|DBS Asia|星展|Standard Chartered|渣打|Daiwa|大和|Mizuho|瑞穗/i;
function txIsInstitutionalIBFirm(firm, mandate) {
  const role = String(mandate?.role || "");
  if (["Sponsor", "RestructuringFA", "PlacingAgent", "Underwriter"].includes(role)) return true;
  const spId = mandate?.sponsorId || sponsorIdForName(firm) || sponsorIdForName(mandate?.firmZh || "");
  if (spId && Array.isArray(feeSponsorFirms)) {
    const meta = feeSponsorFirms.find(f => f.sponsorId === spId);
    if (meta && (meta.sponsorNature === "中资" || meta.sponsorNature === "外资")) return true;
  }
  return TX_INSTITUTIONAL_IB_RE.test(`${firm || ""} ${mandate?.firmZh || ""}`);
}
const TX_FIRM_SHORT_LABELS = {
  "China International Capital Corporation Hong Kong Securities Limited": "中金公司",
  "CITIC Securities (Hong Kong) Limited": "中信证券",
  "Morgan Stanley Asia Limited": "摩根士丹利",
  "J.P. Morgan Securities (Asia Pacific) Limited": "摩根大通",
  "Shenwan Hongyuan Capital (H.K.) Limited": "申万宏源",
  "Goldman Sachs (Asia) L.L.C.": "高盛",
  "Haitong International Capital Limited": "海通国际",
  "ICBC International Capital Limited": "工银国际",
  "Cinda International Capital Limited": "信达国际",
  "China Galaxy International Securities (Hong Kong) Co., Limited": "中国银河国际",
  "SPDB International Capital Limited": "浦银国际",
  "The Hongkong and Shanghai Banking Corporation Limited": "汇丰 HSBC",
  "Quam Capital Limited": "华富建业",
  "Lego Corporate Finance Limited": "力高企业融资",
  "Lego Securities Limited": "力高证券",
  "Somerley Capital Limited": "新百利融资",
  "Rainbow Capital (HK) Limited": "浤博资本",
  "Red Sun Capital Limited": "红日资本",
  "Altus Capital Limited": "浩德融资",
  "Gram Capital Limited": "嘉林资本",
  "Merdeka Corporate Finance Limited": "领智融资",
  "Alpha Financial Group Limited": "首盛资本",
  "Kingston Corporate Finance Limited": "金利丰财顾",
  "Kingston Securities Limited": "金利丰证券",
  "DL Securities (HK) Limited": "德林证券",
  "Ignite Capital (Asia Pacific) Limited": "Ignite Capital",
  "Veda Capital Limited": "智略资本",
  "Maxa Capital Limited": "迈时资本",
  "Maxa Asset Management Limited": "迈时资产管理",
  "Messis Capital Limited": "大有融资",
  "Octal Capital Limited": "八方金融",
  "Grand Moore Capital Limited": "中毅资本",
  "VBG Capital Limited": "建泉融资",
  "Yu Ming Investment Management Limited": "禹铭投资",
  "Anglo Chinese Corporate Finance, Limited": "英高财顾",
  "Cushman & Wakefield Limited": "戴德梁行",
  "Jones Lang LaSalle Corporate Appraisal and Advisory Limited": "仲量联行",
  "Jones Lang LaSalle Limited": "仲量联行",
  "Vincorn Consulting and Appraisal Limited": "泓亮咨询",
  "Peak Vision Appraisals Limited": "浤峰评估",
  "Savills Valuation and Professional Services (China) Limited": "第一太平戴维斯",
  "Savills Valuation and Professional Services Limited": "第一太平戴维斯",
  "Arrow Valuations": "Arrow 船舶估值",
  "BMI Appraisals Limited": "邦盟汇骏",
  "FVA Advisory Limited": "FVA 企业估值",
  "GB Global Pte Ltd": "GB Global",
  "Colliers International (Hong Kong) Limited": "高力国际",
  "Knight Frank Petty Limited": "莱坊测计师行",
  "Kroll (HK) Limited": "德安华 Kroll",
  "Shanghai Orient Appraisal Co., Ltd.": "上海东洲评估",
  "Shanghai Orient Appraisal Co., Ltd": "上海东洲评估",
  "上海東洲資產評估有限公司": "上海东洲评估",
  "CHFT Advisory and Appraisal Limited": "华坊咨询评估 CHFT",
  "CHFT Advisory and Appraisal Ltd.": "华坊咨询评估 CHFT",
  "Colliers Appraisal & Advisory Services (Shanghai) Co., Ltd.": "高力国际",
  "Graval Consulting Limited": "博浩企业顾问",
  "Ravia Global Appraisal Advisory Limited": "瑞丰环球评估",
  "Ascent Partners Valuation Service Limited": "艾升评值",
  "Masterpiece Valuation Advisory Limited": "艾华迪评估",
  "Valtech Valuation Advisory Limited": "方程评估",
  "BOCI Asia Limited": "中银国际",
  "UBS AG Hong Kong Branch": "瑞银 UBS",
  "DBS Asia Capital Limited": "星展亚洲融资",
  "Deutsche Bank AG, Hong Kong Branch": "德意志银行",
  "Guotai Junan Capital Limited": "国泰君安融资",
  "Zheshang International Financial Holdings Co., Limited": "浙商国际",
  "北京市天元律師事務所": "天元律师事务所",
  "天元律師事務所": "天元律师事务所",
  "安永华明会计师事务所（特殊普通合伙）": "安永 EY",
  "KPMG Huazhen LLP": "毕马威 KPMG",
  "SHINEWING (HK) CPA Limited": "信永中和",
  "北京中企华资产评估有限责任公司": "中企华评估",
  "Grant Thornton Corporate Finance Pty Ltd": "致同澳洲专家",
  "WB Group International Limited": "WB 交通顾问",
  "Ernst & Young": "安永 EY",
  "EY S.p.A.": "安永 EY",
  "PricewaterhouseCoopers": "罗兵咸永道 PwC",
  "BDO Limited": "立信德豪 BDO",
  "Crowe (HK) CPA Limited": "国富浩华 Crowe",
  "畢馬威華振會計師事務所（特殊普通合夥）": "毕马威华振 KPMG",
  "德勤·關黃陳方會計師行": "德勤 Deloitte",
  "Deloitte Touche Tohmatsu": "德勤 Deloitte",
  "Deloitte": "德勤 Deloitte",
  "KPMG": "毕马威 KPMG",
  "Baker Tilly Hong Kong Limited": "天职香港",
  "Shinewing (HK) CPA Limited": "信永中和",
  "ZHONGHUI ANDA CPA Limited": "中汇安达",
  "HLB Hodgson Impey Cheng Limited": "国卫会计师",
  "Linklaters": "年利达 Linklaters",
  "北京市金杜律師事務所": "金杜律师事务所",
  "King & Wood Mallesons": "金杜 KWM",
  "國浩律師（上海）事務所": "国浩律师（上海）",
  "方達律師事務所": "方达律师事务所",
  "Fangda Partners": "方达律师事务所",
  "Christopher & Lee Ong": "Christopher & Lee Ong"
};
function txAdvisorShortLabel(firm, firmZh) {
  const raw = String(firm || "").trim();
  if (TX_FIRM_SHORT_LABELS[raw]) return TX_FIRM_SHORT_LABELS[raw];
  if (firmZh && TX_FIRM_SHORT_LABELS[String(firmZh).trim()]) return TX_FIRM_SHORT_LABELS[String(firmZh).trim()];
  const spId = sponsorIdForName(raw) || sponsorIdForName(firmZh || "");
  if (spId) {
    const disp = sponsorDisplayById(spId);
    if (disp && disp !== spId) return disp;
  }
  if (firmZh) {
    return String(firmZh)
      .replace(/[（(]特殊普通合[夥伙][)）]/g, "")
      .replace(/土地房[地產地产]+資?產?評?估?/g, "资产评估")
      .replace(/(?:有限|股份有限|有限责任)?公司$/, "")
      .trim();
  }
  return raw
    .replace(/,?\s*(?:\(Hong Kong\)|\(H\.K\.\)|\(HK\)|\(Asia Pacific\)|\(Asia\)|\(China\)|\(International\))?\s*(?:Company\s+|Co\.,?\s*)?(?:Limited|Ltd\.?|L\.L\.C\.?|LLP|Pty Ltd|S\.p\.A\.?)$/i, "")
    .replace(/\s+(?:Land and Real Estate Asset Appraisal(?:\s+Consulting)?|Asset & Land & Real Estate Valuation|Real Estate Appraisal|Assets? Appraisal|Asset Valuation|Corporate Appraisal and Advisory|Valuation and Professional Services|Consulting and Appraisal|Appraisal & Advisory Services|Valuation Service|Appraisals|Appraisal)$/i, " 评估")
    .replace(/\s+(?:Corporate Finance|Securities|Capital Corporation)$/i, "")
    .trim() || raw;
}
function txValuerMatchesSubscope(mandate, scope) {
  if (!scope || scope === "all") return true;
  const svc = String(mandate?.service || "").toLowerCase();
  const rl = String(mandate?.role || "").toLowerCase();
  if (scope === "property") return /property_valuation|物业|地产|土地|不动产/.test(svc);
  if (scope === "equity") return /equity_valuation|business_valuation|business_equity_valuation|full_equity_valuation|creditor_rights_valuation|sse_review_response|股权|企业|减资|债权/.test(svc);
  if (scope === "special") return /vessel_valuation|australian_scheme_expert|traffic_toll_forecast|船舶|设备|交通|独立专家/.test(svc) || ["independentexpertau", "trafficconsultant"].includes(rl);
  return true;
}
function txValuerSpecialtyTag(mandates) {
  const tags = [];
  const add = t => { if (!tags.includes(t)) tags.push(t); };
  for (const m of mandates) {
    const s = String(m.service || "").toLowerCase();
    const r = String(m.role || "").toLowerCase();
    if (/property_valuation|物业|土地/.test(s)) add("物业");
    else if (/vessel_valuation|船舶/.test(s)) add("船舶");
    else if (/设备/.test(s)) add("设备");
    else if (r === "independentexpertau" || /australian/.test(s)) add("独立专家");
    else if (r === "trafficconsultant" || /traffic/.test(s)) add("交通预测");
    else if (/valuation|评估|估值|sse_review/.test(s)) add("股权");
  }
  return tags.slice(0, 2).join("/");
}
function txLegalRoleTag(mandates) {
  for (const m of mandates) {
    const blob = `${m.service || ""} ${m.side || ""}`;
    if (/境外.*重组|debt_restructuring/i.test(blob)) return "境外重组";
    if (/境内|asset_transfer_legal|上海|中国法律/i.test(blob)) return "境内重组";
    if (/马来西亚|跨境|overseas|foreign/i.test(blob)) return "跨境项目";
    if (/买方|要约人|offeror|buyer/i.test(blob)) return "买方律所";
    if (/公司|目标|issuer|company/i.test(blob)) return "公司律所";
  }
  return "专项法律";
}
const TX_CASE_ENRICHMENTS = {
  "HK-06998-20241007-edding": {
    issuerId: "genor biopharma holdings limited",
    sponsorFee: { value: 3900000, currency: "USD", scope: "joint_aggregate" },
    extraMandates: [
      {
        firm: "Morgan Stanley Asia Limited",
        firmZh: "摩根士丹利亚洲有限公司",
        sponsorId: "ms",
        role: "Sponsor",
        service: "rto_new_listing_sponsor",
        side: "新上市申请联席保荐人（独立保荐人 · 符合 LR 3A.07）",
        feeNote: "联席保荐总费 USD 3.90m（约 HK$3,042万）",
        evidence: { documentId: "YS-20251205-01e78a31469b", pages: [1, 76, 1120] }
      },
      {
        firm: "SPDB International Capital Limited",
        firmZh: "浦银国际融资有限公司",
        sponsorId: "spdb",
        role: "Sponsor",
        service: "rto_new_listing_sponsor",
        side: "新上市申请联席保荐人（浦银系另持标的 2.61% 股权并提供并购授信）",
        feeNote: "共享 USD 3.90m 保荐总费 · 浦银系另供 USD 50m + RMB 508m 融资",
        evidence: { documentId: "YS-20251205-01e78a31469b", pages: [1, 76, 1120, 1121] }
      },
      {
        firm: "Quam Capital Limited",
        firmZh: "华富建业企业融资有限公司",
        sponsorId: "quam",
        role: "FA",
        service: "target_fa",
        side: "标的公司（亿腾医药 Edding Group）财务顾问",
        evidence: { documentId: "YS-20251205-01e78a31469b", pages: [76] }
      }
    ]
  },
  "HK-01712-20260429-holdco": {
    issuerId: "dragon mining limited"
  }
};

const txMandatesMemo = new WeakMap();
function effectiveTransactionMandates(row) {
  if (!row) return [];
  const cached = txMandatesMemo.get(row);
  if (cached) return cached;
  const raw = Array.isArray(row.mandates) ? row.mandates : [];
  const enrich = TX_CASE_ENRICHMENTS[row.id];
  const combined = [...(enrich?.extraMandates || []), ...raw];
  const seen = new Set();
  const deduped = combined.filter(m => {
    if (!m?.firm) return false;
    const k = `${m.firm}|${m.role}|${m.service || ""}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  const sorted = deduped.sort((a, b) => (TX_ROLE_SORT_RANK[a.role] || 99) - (TX_ROLE_SORT_RANK[b.role] || 99));
  txMandatesMemo.set(row, sorted);
  return sorted;
}

const txSearchBlobMemo = new WeakMap();
function getTransactionSearchBlob(row) {
  const cached = txSearchBlobMemo.get(row);
  if (cached !== undefined) return cached;
  const rules = Array.isArray(row.rules) ? row.rules : [];
  const terms = Array.isArray(row.terms) ? row.terms : [];
  const mandates = effectiveTransactionMandates(row);
  const blob = normalizeTransactionText([
    row.name,
    row.code,
    ...(row.aliases || []),
    row.mechanism,
    row.category,
    row.stage?.label,
    ...Object.entries(row.parties || {}).flatMap(([k, v]) => [k, v]),
    ...rules.flatMap(r => [r.code, r.label, r.application]),
    ...terms.flatMap(t => [t.label, t.currency, t.basis, t.value != null ? String(t.value) : ""]),
    ...mandates.flatMap(m => [m.firm, m.firmZh, m.role, transactionRoles[m.role], transactionServices[m.service], m.side, m.feeNote, ...(m.signatories || [])])
  ].join(" "));
  txSearchBlobMemo.set(row, blob);
  return blob;
}

function transactionMatches(row, filters = state, asOf = state.transactionData?.asOf) {
  if (!transactionMatchesCategory(row, filters.transactionCategory)) return false;
  if (filters.transactionStatus !== "all" && row.stage?.status !== filters.transactionStatus) return false;
  const rules = Array.isArray(row.rules) ? row.rules : [];
  const terms = Array.isArray(row.terms) ? row.terms : [];
  const mandates = effectiveTransactionMandates(row);
  if (filters.transactionRule && filters.transactionRule !== "all" && !rules.some(r => r.code === filters.transactionRule)) return false;
  if (filters.transactionCurrency && filters.transactionCurrency !== "all" && !terms.some(t => t.currency === filters.transactionCurrency)) return false;
  const hasMandateFilter =
    (filters.transactionAdvisor && filters.transactionAdvisor !== "all") ||
    (filters.transactionRole && filters.transactionRole !== "all") ||
    (filters.transactionService && filters.transactionService !== "all");
  if (hasMandateFilter) {
    if (!mandates.some(m =>
      transactionAdvisorMatches(m.firm, filters.transactionAdvisor) &&
      transactionRoleMatches(m, filters.transactionRole) &&
      (!filters.transactionService || filters.transactionService === "all" || m.service === filters.transactionService)
    )) return false;
  }
  if (filters.transactionRecent && filters.transactionRecent !== "all") {
    const days = Number(filters.transactionRecent), age = (Date.parse(asOf) - Date.parse(row.progressDate)) / 86400000;
    if (![30, 90].includes(days) || age < 0 || age >= days) return false;
  }
  const qRaw = String(filters.transactionQuery || "").trim();
  if (!qRaw) return true;
  const text = getTransactionSearchBlob(row);
  return qRaw.split(/\s+/).filter(Boolean).every(q => text.includes(normalizeTransactionText(q)));
}
function transactionSource(evidence, text = "原件") {
  const doc = state.transactionData?.documents?.[evidence?.documentId];
  if (!doc) return "";
  const pages = evidence.pages || [];
  const suffix = pages.length ? ` · PDF ${pages.join("、")}页` : "";
  return `<a class="transaction-source" href="${escapeHtml(doc.url + (pages.length ? `#page=${pages[0]}` : ""))}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(doc.title + ' · ' + doc.date)}">${escapeHtml(text + suffix)} ↗</a>`;
}
function transactionDecimalDigits(value) {
  const [coefficient, exponent] = String(value).toLowerCase().split("e");
  return Math.max(0, (coefficient.split(".")[1]?.length || 0) - Number(exponent || 0));
}
function transactionExactAmount(term, minimum = 0) {
  const decimals = Math.max(transactionDecimalDigits(term.value), minimum);
  const prefix = `${term.approximate ? "约 " : ""}${term.currency ? term.currency + " " : ""}`;
  return `${prefix}${term.value.toLocaleString("en-US", {minimumFractionDigits:minimum,maximumFractionDigits:decimals})}${["per_share", "price_per_share", "price"].includes(term.unit) ? "/股" : term.unit === "shares" ? " 股" : ""}`;
}
function transactionAmount(term) {
  if (term?.unit === "date") {
    const v = term.value;
    if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return "—";
    const d = new Date(v + "T00:00:00Z");
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === v ? v : "—";
  }
  if (!term || !Number.isFinite(term.value)) return "—";
  if (term.unit === "ratio") return term.value.toFixed(term.precision) + " : 1";
  if (term.unit === "percent") return term.value.toFixed(term.precision) + "%";
  if (["per_share", "price_per_share", "price"].includes(term.unit)) return transactionExactAmount(term, 2);
  if (["money", "shares"].includes(term.unit)) {
    const n = Math.abs(term.value);
    if (n < 1e4) return transactionExactAmount(term);
    const [scale, suffix] = n >= 1e8 ? [1e8,"亿"] : [1e4,"万"];
    const prefix = `${term.approximate ? "约 " : ""}${term.currency ? term.currency + " " : ""}`;
    return `${prefix}${(term.value / scale).toLocaleString("en-US",{maximumFractionDigits:1})}${suffix}${term.unit === "shares" ? "股" : ""}`;
  }
  return `${term.value.toLocaleString("en-US",{minimumFractionDigits:term.precision,maximumFractionDigits:term.precision})}${term.unit === "shares" ? " 股" : ""}`;
}
function transactionDisplayAmount(term) {
  const text = transactionAmount(term);
  if (text === "—") return text;
  if (!["money","shares","per_share","price_per_share","price"].includes(term.unit)) return escapeHtml(text);
  return `<span class="amt-cn" title="${escapeHtml(transactionExactAmount(term, ["per_share","price_per_share","price"].includes(term.unit) || !Number.isInteger(term.value) ? 2 : 0))}">${escapeHtml(text)}</span>`;
}
function transactionTerm(row, key) { return (row.terms || []).find(t => t.key === key); }
function transactionHeadlineTerm(row) {
 if(row?.category==="spin_off"&&row.headlineKey===null)return undefined;
 return transactionTerm(row,row.headlineKey)||(row.terms||[])[0];
}
function resolveTransactionIssuerLinks(row) {
  if (!row) return { records: [], rounds: [] };
  const issuerIds = new Set();
  const roundIds = new Set();
  const addIssuer = v => { if (typeof v === "string" && v.trim()) issuerIds.add(v.trim()); };
  const addRound = v => { if (typeof v === "string" && v.trim()) roundIds.add(v.trim()); };
  addIssuer(row.issuerId);
  addIssuer(TX_CASE_ENRICHMENTS[row.id]?.issuerId);
  addIssuer(row.relatedIssuerId);
  addIssuer(row.trackerIssuerId);
  for (const link of state.transactionData?.issuerLinks || []) {
    if (link.caseId === row.id) addIssuer(link.issuerId);
  }
  addRound(row.roundId);
  addRound(row.offeringRoundId);
  addRound(row.dossierId);
  for (const obj of [row.issuerLink, row.issuerRelation, row.linkedIssuer, ...(Array.isArray(row.relatedIssuers) ? row.relatedIssuers : []), ...(Array.isArray(row.issuerLinks) ? row.issuerLinks : [])]) {
    if (!obj) continue;
    if (typeof obj === "string") addIssuer(obj);
    else if (typeof obj === "object") {
      addIssuer(obj.issuerId || obj.id || obj.recordId);
      addRound(obj.roundId || obj.offeringRoundId || obj.dossierId);
    }
  }
  if (!issuerIds.size && !roundIds.size) return { records: [], rounds: [] };
  const allRecords = state.data?.records || [];
  const allRounds = eligibleFeeRoster();
  const matchedRecords = [...issuerIds].map(id => allRecords.find(x => x.id === id)).filter(Boolean);
  const matchedRounds = [...roundIds].map(id => allRounds.find(x => x.id === id)).filter(Boolean);
  for (const rec of matchedRecords) {
    const rHit = allRounds.find(x => x.issuerId === rec.id);
    if (rHit && !matchedRounds.some(m => m.id === rHit.id)) matchedRounds.push(rHit);
  }
  return { records: matchedRecords, rounds: matchedRounds };
}
function renderTransactionIssuerLinkButtons(row, compact = false) {
  const { records, rounds } = resolveTransactionIssuerLinks(row);
  if (!records.length && !rounds.length) return "";
  const btns = [];
  for (const rd of rounds) {
    btns.push(`<button type="button" class="${compact ? "tx-advisor-chip" : "action-link-btn"} tx-issuer-jump" data-tx-jump-round="${escapeHtml(rd.id)}">${compact ? "新股档案 ↗" : `关联新股档案：${escapeHtml(rd.name)} (${rd.code}) ↗`}</button>`);
  }
  for (const rec of records) {
    if (rounds.some(rd => rd.issuerId === rec.id) && compact) continue;
    const nm = rec.issuerName || rec.csrcName || rec.hkexCoverChineseName || rec.id;
    btns.push(`<button type="button" class="${compact ? "tx-advisor-chip" : "action-link-btn"} tx-issuer-jump" data-tx-jump-issuer="${escapeHtml(rec.id)}">${compact ? "申报档案 ↗" : `关联发行人申报档案：${escapeHtml(nm)} ↗`}</button>`);
  }
  return `<div class="tx-issuer-links">${btns.join("")}</div>`;
}
function renderIssuerRelatedTransactions(issuerId) {
  if (!issuerId) return "";
  const cases = (state.transactionData?.cases || []).filter(c => {
    const { records } = resolveTransactionIssuerLinks(c);
    return records.some(r => r.id === issuerId);
  });
  if (!cases.length) return "";
  return `<div class="issuer-tx-crosslinks">${cases.map(c => `<a class="action-link-btn" href="${escapeHtml(transactionUrl(c.id))}" data-global-tx="${escapeHtml(c.id)}">交易先例：${escapeHtml(c.name)} (${c.code}) · ${escapeHtml(c.mechanism)} ↗</a>`).join("")}</div>`;
}
function transactionSelection() {
  const valid = new Set((state.transactionData?.cases || []).map(r=>r.id));
  return [...new Set(state.transactionCompare.split(",").filter(id=>valid.has(id)))].slice(0,4);
}
function transactionConsolidatedSources(row) {
  const out = [], seen = new Set();
  const push = (ev, label) => {
    const html = transactionSource(ev, label);
    if (html && !seen.has(html)) { seen.add(html); out.push(html); }
  };
  for (const m of effectiveTransactionMandates(row)) {
    const signed = ["scheme_opinion","takeovers_profit_forecast","property_valuation","vessel_valuation","rto_opinion","australian_scheme_expert","connected_ifa_opinion","major_vsa_ifa_opinion","whitewash_opinion"].includes(m.service);
    push(m.evidence, signed ? "签署报告" : "角色原件");
    if (m.signatureEvidence) push(m.signatureEvidence, "签字页");
  }
  for (const t of (row.terms || [])) push(t.evidence, t.label);
  for (const [, ev] of Object.entries(row.comparisonEvidence || {})) push(ev, "披露");
  for (const r of (row.rules || [])) push(r.evidence, r.label);
  for (const e of (row.processEvents || [])) push(e.evidence, e.label || transactionProcessLabels[e.kind] || "进展");
  return `<div class="tx-consolidated-links">${out.join("") || '<span class="data-missing">—</span>'}</div>`;
}
function transactionComparisonRows(rows) {
  const diagramKit = typeof window !== "undefined" ? window.YingSightDealDiagramKit : null;
  const result = [
    ["交易结构", r => `${escapeHtml(r.mechanism)}${diagramKit && !FIRST_BATCH_PENDING_DIAGRAMS.has(r.id) ? diagramKit.renderCompactFlowBadge(r,state.transactionData?.documents) : ""}`],
    ["已确认阶段", r => `<span class="tx-stage-pill is-${escapeHtml(r.stage?.status || "active")}">${escapeHtml(r.stage?.label || "—")}</span><small>${r.stage?.date || ""}</small>`],
    ["核心条款（各案原币）", r => {
      const h = transactionHeadlineTerm(r);
      if (!h) return '<span class="data-missing">—</span>';
      const ccyTag = h.currency ? `<span class="tx-ccy-pill">${escapeHtml(h.currency)}</span> ` : "";
      return `${ccyTag}<strong class="col-num">${transactionDisplayAmount(h)}</strong><small>${escapeHtml(h.label + (h.basis ? " · " + h.basis : ""))}</small>`;
    }]
  ];
  const preferredKeys = ["scheme_cash","control_block","offer_value","offer_cash_cap","cash_settlement","contract_price","prepayment_offset","advance_payment_offset","proposed_purchase","translated_purchase","equity_value","asset_valuation","gross_proceeds","net_proceeds","annual_cap","per_scheme_share","offer_price","issue_price","placing_price","conversion_price","subscription_price","consideration_shares","exchange_ratio","enlarged_stake","highest_percentage_ratio_pct","placing_commission_bps","underwriting_commission_bps","coupon_pct"];
  const presentKeys = [...new Set(rows.flatMap(r => (r.terms || []).map(t => t.key)).filter(Boolean))];
  const orderedKeys = [...new Set([...preferredKeys.filter(k => presentKeys.includes(k)), ...presentKeys])];
  for (const key of orderedKeys) {
    const exemplar = rows.flatMap(r => r.terms || []).find(t => t.key === key);
    if (exemplar) result.push([key === "consideration_shares" ? "代价股份" : exemplar.label, r => {
      const t = transactionTerm(r, key);
      return t ? `<strong class="col-num">${transactionDisplayAmount(t)}</strong><small>${escapeHtml(t.basis || "")}</small>` : '<span class="data-missing">—</span>';
    }]);
  }
  for (const [key, label] of Object.entries(transactionMetricLabels)) {
    if (rows.some(r => Number.isFinite(r.comparables?.[key]))) result.push([label, r => Number.isFinite(r.comparables?.[key]) ? `<strong class="col-num">${r.comparables[key]}%</strong>` : '<span class="data-missing">—</span>']);
  }
  for (const [key, label] of [["announcementToDispatch","首次公告 → 文件寄发"],["dispatchToVote","文件寄发 → 股东批准"],["voteToEffective","股东批准 → 计划生效"]]) {
    if (rows.some(r => Number.isInteger(r.intervals?.[key]))) result.push([label, r => Number.isInteger(r.intervals?.[key]) ? `<strong class="col-num">${r.intervals[key]} 天</strong>` : '<span class="data-missing">—</span>']);
  }
  if (rows.some(r => r.lifecycle)) result.push(["首次公告 → 完成／实施", r => r.lifecycle ? `<strong class="col-num">${r.lifecycle.naturalDays} 天</strong><small>${r.lifecycle.start} → ${r.lifecycle.end}</small>` : '<span class="data-missing">—</span>']);
  if (rows.some(r => resolveTransactionIssuerLinks(r).records.length || resolveTransactionIssuerLinks(r).rounds.length)) {
    result.push(["关联发行人档案", r => renderTransactionIssuerLinkButtons(r, true) || '<span class="data-missing">—</span>']);
  }
  result.push(["规则与分类", r => (r.rules || []).map(x => `<div class="tx-rule-line"><b>${escapeHtml(x.label)}</b><small>${escapeHtml(x.application)}</small></div>`).join("") || '<span class="data-missing">—</span>']);
  result.push(["延寄与停复牌", r => transactionProcess(r)], ["中介与签署原件", r => transactionMandates(r)]);
  result.push(["披露原件与页码", r => transactionConsolidatedSources(r)]);
  return result;
}

const transactionFilterControls=[["transactionSearch","transactionQuery"],["transactionCategory","transactionCategory"],["transactionStatus","transactionStatus"],["transactionRole","transactionRole"],["transactionService","transactionService"],["transactionRecent","transactionRecent"],["transactionRule","transactionRule"],["transactionCurrency","transactionCurrency"],["transactionAdvisor","transactionAdvisor"]];
const transactionProcessLabels={pn15_observation:"分拆相关披露",dispatch_extension:"寄发延期",supplement:"补充文件",court_rescheduled:"法院排期调整",trading_halt:"股份停牌",trading_resume:"股份复牌"};
let transactionDisclosureState=new Map();
function transactionRows(filters=state){return (state.transactionData?.cases||[]).filter(r=>transactionMatches(r,{...defaults,...filters})).sort((a,b)=>b.progressDate.localeCompare(a.progressDate));}
function transactionCase(id){return (state.transactionData?.cases||[]).find(r=>r.id===id);}
function transactionUrl(id="",mode="list"){
 const p=new URLSearchParams(location.search);
 for(const k of trackedStateKeys){p.delete(k);const v=state[k];if(v!==defaults[k]&&v!==""&&v!=null)p.set(k,String(v));}
 for(const k of ["compare","mode","group","focus","from","to"])p.delete(k);
 p.set("view","transactions");if(id)p.set("transactionId",id);else p.delete("transactionId");
 if(mode==="compare")p.set("transactionMode","compare");else p.delete("transactionMode");
 return location.pathname+"?"+p;
}
function transactionTitleLink(row,origin="list"){
 return '<a class="transaction-title-link" data-tx-open="'+escapeHtml(row.id)+'" data-tx-origin="'+origin+'" href="'+escapeHtml(transactionUrl(row.id))+'"><strong>'+escapeHtml(row.name)+'</strong> <span class="mono-code">'+row.code+'</span></a>';
}
const TRANSACTION_MANDATE_LABELS = {
 "Accountant:target_special_audit": "会计师｜标的专项审计",
 "IFA:scheme_opinion": "IFA 独立财务顾问｜协议安排意见",
 "IFA:takeovers_profit_forecast": "IFA 独立财务顾问｜Rule 10 盈利预测报告",
 "Accountant:takeovers_profit_forecast": "申报会计师｜Rule 10 盈利预测报告",
 "Valuer:vessel_valuation": "估值师｜船舶估值",
 "Valuer:property_valuation": "估值师｜物业估值",
 "IndependentExpertAU:australian_scheme_expert": "澳洲独立专家｜Part 5.1 报告",
 "IFA:rto_opinion": "IFA 独立财务顾问｜反向收购独立意见",
 "IFA:offer_opinion": "IFA 独立财务顾问｜全面要约独立意见",
 "IFA:offer_ifa_appointment": "IFA 独立财务顾问｜部分要约委任",
 "IFA:connected_ifa_opinion": "IFA 独立财务顾问｜14A 关连交易意见",
 "IFA:major_vsa_ifa_opinion": "IFA 独立财务顾问｜主要／非常重大交易意见",
 "IFA:whitewash_opinion": "IFA 独立财务顾问｜清洗豁免意见",
 "FA:offer_advice": "FA 财务顾问｜要约财务顾问",
 "OfferAgent:offer_execution": "要约代理｜代表要约人发出要约",
 "FA:target_fa": "FA 财务顾问｜标的公司财务顾问",
 "FA:acquisition_due_diligence": "FA 财务顾问｜收购及尽职审查",
 "FA:spinoff_advisory": "FA 财务顾问｜PN15 分拆财务顾问",
 "Sponsor:spinoff_advisory": "保荐人｜PN15 分拆上市保荐",
 "Sponsor:rto_new_listing_sponsor": "联席保荐人｜LR 14.54 反向收购新上市保荐",
 "RestructuringFA:debt_restructuring_advisory": "重组财务顾问｜境外债务重组",
 "PlacingAgent:placing_bookrunning": "配售代理／账簿管理人｜股票配售",
 "PlacingAgent:cb_bookrunning": "牵头经办／配售代理｜可转债承销",
 "Underwriter:rights_underwriting": "包销商｜供股／公开招股包销"
};
function transactionMandateDisplay(m){
 return TRANSACTION_MANDATE_LABELS[`${m.role}:${m.service}`] || `${transactionRoles[m.role]||m.role}｜${transactionServices[m.service]||m.service}`;
}
function transactionTimingMetrics(row, asOf = state.transactionData?.asOf){
 const dayDiff=(a,b)=>{if(!a||!b)return null;const d=Math.round((Date.parse(b)-Date.parse(a))/86400000);return Number.isFinite(d)&&d>=0?d:null;};
 const disp=Number.isInteger(row.intervals?.announcementToDispatch)?`${row.intervals.announcementToDispatch} 天`:(row.stage.status==="active"?"待寄发":"—");
 const vote=Number.isInteger(row.intervals?.dispatchToVote)?`${row.intervals.dispatchToVote} 天`:"—";
 const firstDate=(row.events||[]).filter(e=>e.kind==="first_announcement"&&e.state==="actual").map(e=>e.date).sort()[0]||"";
 let totalLabel="总历时",totalVal="—",totalSub="",isLive=false;
 const issue=(row.events||[]).find(e=>e.kind==="implementation"&&e.scope==="consideration_shares"&&e.state==="actual");
 if(issue&&row.stage.status==="implemented"){
  totalLabel="首公至发股";totalVal=`${dayDiff(firstDate,issue.date)} 天`;totalSub=`${firstDate} → ${issue.date}`;
 }else if(row.stage.eventKind==="debt_amendment_effective"&&row.stage.status==="closed"){
  const d=dayDiff(firstDate,row.stage.date);
  totalLabel="首公至修订生效";totalVal=d!=null?`${d} 天`:"—";totalSub=`生效日 ${row.stage.date}`;
 }else if(row.stage.eventKind==="completion_confirmed"&&row.stage.status==="closed"){
  const d=dayDiff(firstDate,row.stage.date);
  totalLabel="首公至完成公告";totalVal=d!=null?`${d} 天`:"—";totalSub=`公告日 ${row.stage.date}`;
 }else if(row.lifecycle&&Number.isInteger(row.lifecycle.naturalDays)){
  totalLabel="总历时";totalVal=`${row.lifecycle.naturalDays} 天`;totalSub=`${row.lifecycle.start} → ${row.lifecycle.end}`;
 }else if(row.stage.status==="closed"){
  const d=dayDiff(firstDate,row.stage.date);
  totalLabel=d==null&&firstDate&&row.stage.eventKind==="completion"&&row.stage.date<firstDate?"交割早于首公":"总历时";totalVal=d!=null?`${d} 天`:"—";totalSub=firstDate?`${firstDate} → ${row.stage.date}`:row.stage.date;
 }else if(row.stage.status==="terminated"){
  const d=dayDiff(firstDate,row.stage.date);
  totalLabel="历时至终止";totalVal=d!=null?`${d} 天`:"—";totalSub=firstDate?`${firstDate} → ${row.stage.date}`:row.stage.date;
 }else{
  const d=dayDiff(firstDate,asOf||row.stage.date);
  totalLabel=row.stage.status==="approved"?"已历（待交割）":"已历（进行中）";
  totalVal=d!=null?`${d} 天`:"—";totalSub=firstDate?`首公 ${firstDate} 起`:row.stage.date;isLive=true;
 }
 return {disp,vote,totalLabel,totalVal,totalSub,isLive};
}
function renderSingleTxMandateCard(row, m, isLeadIb = false) {
 const spId = m.sponsorId || sponsorIdForName(m.firm) || sponsorIdForName(m.firmZh || "");
 const firmPrimary = m.firmZh ? `${escapeHtml(m.firmZh)} <span class="tx-mandate-en">${escapeHtml(m.firm)}</span>` : escapeHtml(m.firm);
 const firmHtml = spId
  ? `<button type="button" class="sponsor-jump-link tx-mandate-firm-btn" data-global-firm="${escapeHtml(spId)}" title="查看 ${escapeHtml(m.firmZh || m.firm)} 保荐与FA执业档案">${firmPrimary} ↗</button>`
  : `<b>${firmPrimary}</b>`;
 const feeBadge = m.feeNote ? `<span class="tx-mandate-fee-note">${escapeHtml(m.feeNote)}</span>` : "";
 const sigHtml = m.signatureEvidence && Array.isArray(m.signatories) && m.signatories.length ? `<span class="transaction-signatories">签署人：${escapeHtml(m.signatories.join(" · "))}</span>` : "";
 return `<div class="tx-mandate-card${isLeadIb ? " is-lead-ib" : " is-opinion"}" data-tx-id="${escapeHtml(row.id)}"><div class="tx-mandate-head">${firmHtml}<small>${escapeHtml(m.side || "")}</small></div><div class="tx-mandate-meta"><span class="tx-mandate-role">${escapeHtml(transactionMandateDisplay(m))}</span>${feeBadge}</div>${sigHtml}</div>`;
}
function transactionMandates(row){
 const list=effectiveTransactionMandates(row);
 if(!list.length)return '<span class="data-missing">公告暂未披露外聘中介机构</span>';
 const leadList=list.filter(m=>transactionIsLeadIB(m));
 const opinionList=list.filter(m=>!transactionIsLeadIB(m));
 if(leadList.length&&opinionList.length){
  return `<div class="transaction-mandates is-tiered"><div class="tx-mandate-group"><div class="tx-mandate-group-head"><span>主导投行 · 保荐 / 财务顾问 / 承销</span><em>已披露席位 (${leadList.length})</em></div>${leadList.map(m=>renderSingleTxMandateCard(row,m,true)).join("")}</div><div class="tx-mandate-group is-secondary"><div class="tx-mandate-group-head"><span>独立意见、鉴证与其他中介</span><em>专业意见及顾问机构 (${opinionList.length})</em></div>${opinionList.map(m=>renderSingleTxMandateCard(row,m,false)).join("")}</div></div>`;
 }
 return `<div class="transaction-mandates">${list.map(m=>renderSingleTxMandateCard(row,m,transactionIsLeadIB(m))).join("")}</div>`;
}
function transactionProcess(row){
 return (row.processEvents||[]).map(e=>'<div class="transaction-process-event"><time>'+e.date+'</time><b>'+escapeHtml(e.label||transactionProcessLabels[e.kind]||e.kind||"进展")+'</b>'+(e.detail?'<span>'+escapeHtml(e.detail)+'</span>':"")+'</div>').join("")||'<span class="data-missing">—</span>';
}
function transactionDisclosure(row,key,title,body){
 const k=row.id+":"+key,defaultOpen=key!=="documents"&&!window.matchMedia?.("(max-width: 767px)").matches,open=transactionDisclosureState.has(k)?transactionDisclosureState.get(k):defaultOpen;
 return '<details class="transaction-section" data-tx-section="'+escapeHtml(k)+'"'+(open?" open":"")+'><summary>'+title+'</summary><div class="transaction-section-body">'+body+'</div></details>';
}
function transactionDetail(row){
 const headline=transactionHeadlineTerm(row),ids=transactionSelection(),inCompare=ids.includes(row.id);
 const allRefs=[
  ...(effectiveTransactionMandates(row)).flatMap(m=>{const signed=["scheme_opinion","takeovers_profit_forecast","property_valuation","vessel_valuation","rto_opinion","australian_scheme_expert","connected_ifa_opinion","major_vsa_ifa_opinion","whitewash_opinion"].includes(m.service);return [{evidence:m.evidence,label:signed?"签署报告":"角色原件"},...(m.signatureEvidence?[{evidence:m.signatureEvidence,label:"签字页"}]:[])];}),
  ...(row.terms||[]).map(t=>({evidence:t.evidence,label:t.label})),
  ...(row.rules||[]).map(r=>({evidence:r.evidence,label:r.label})),
  ...(row.events||[]).map(e=>({evidence:e.evidence,label:transactionEventLabel(e)})),
  ...(row.processEvents||[]).map(e=>({evidence:e.evidence,label:e.label||transactionProcessLabels[e.kind]||e.kind||"进展"}))
 ].filter(x=>x.evidence?.documentId);
 const sourceIds=new Set(allRefs.map(x=>x.evidence.documentId));
 const docs=[...sourceIds].map(id=>state.transactionData?.documents?.[id]).filter(Boolean).sort((a,b)=>String(b.date||b.documentDate||"").localeCompare(String(a.date||a.documentDate||"")));
 const terms='<dl class="transaction-terms">'+(row.terms||[]).map(t=>'<div><dt>'+escapeHtml(t.label)+'</dt><dd><strong class="col-num">'+transactionDisplayAmount(t)+'</strong><span>'+escapeHtml(t.basis||"")+'</span></dd></div>').join("")+'</dl><dl class="transaction-parties">'+Object.entries(row.parties||{}).map(([k,v])=>'<div><dt>'+escapeHtml(k)+'</dt><dd>'+escapeHtml(v)+'</dd></div>').join("")+'</dl>';
 const timeline='<ol class="transaction-timeline">'+(row.events||[]).map(e=>{const tzNote=transactionTimezoneNote(e.timeZone||e.timezone);return '<li class="'+(e.state==="actual"?"is-actual":"is-scheduled")+'" data-tx-id="'+row.id+'" data-tx-event-kind="'+escapeHtml(e.kind||"")+'"><time>'+e.date+'</time><div><b>'+escapeHtml(transactionEventLabel(e))+(e.state!=="actual"?"（公告预计）":"")+'</b>'+(tzNote?'<small>'+escapeHtml(tzNote)+'</small>':"")+'</div></li>';}).join("")+'</ol>';
 const rules='<div class="transaction-rules">'+(row.rules||[]).map(r=>'<div><b>'+escapeHtml(r.label)+'</b><span>'+escapeHtml(r.application||"")+'</span></div>').join("")+'</div>';
 const documents='<div class="transaction-doc-list">'+docs.map(d=>{
  const docRefs=[],seenHref=new Set();
  for(const ref of allRefs.filter(x=>x.evidence.documentId===d.id)){
   const isMandateLabel=["签署报告","角色原件","签字页"].includes(ref.label);
   if(!isMandateLabel&&!(ref.evidence.pages||[]).length)continue;
   const linkHtml=transactionSource(ref.evidence,ref.label);
   const dedupKey=isMandateLabel?linkHtml:(ref.evidence.pages||[]).join(",");
   if(linkHtml&&!seenHref.has(dedupKey)){seenHref.add(dedupKey);docRefs.push(linkHtml);}
  }
  return '<div class="transaction-document"><div class="tx-doc-main"><time>文件 '+(d.date||d.documentDate||"")+'</time><a href="'+escapeHtml(d.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(d.title)+' ↗</a>'+(d.publishedAt?'<small>发布 '+escapeHtml(d.publishedAt.slice(0,16).replace("T"," "))+' 香港</small>':"")+'</div>'+(docRefs.length?'<div class="tx-doc-pages">'+docRefs.join("")+'</div>':"")+'</div>';
 }).join("")+'</div>';
 const compBadges=Object.entries(transactionMetricLabels).filter(([k])=>Number.isFinite(row.comparables?.[k])).map(([k,l])=>`<span class="tx-hero-comp">${escapeHtml(l)} <strong class="col-num">${row.comparables[k]}%</strong></span>`).join("");
 const issuerLinkHtml=renderTransactionIssuerLinkButtons(row,false);
 const diagramKit=typeof window!=="undefined"?window.YingSightDealDiagramKit:null;
 const diagramHtml=diagramKit && !FIRST_BATCH_PENDING_DIAGRAMS.has(row.id)?diagramKit.renderDealDiagram(row,{documents:state.transactionData?.documents,sourceLink:transactionSource}):"";
 const tm=transactionTimingMetrics(row);
 const timingStripHtml=`<div class="tx-timing-strip"><div><span>首公 → 寄发</span><strong class="col-num">${escapeHtml(tm.disp)}</strong></div><div><span>寄发 → 表决</span><strong class="col-num">${escapeHtml(tm.vote)}</strong></div><div class="${tm.isLive?"is-live":""}"><span>${escapeHtml(tm.totalLabel)}</span><strong class="col-num">${escapeHtml(tm.totalVal)}</strong><small>${escapeHtml(tm.totalSub)}</small></div></div>`;
 const txFrom=p0FromUrlInfo();
 const txFromCompare=Boolean(txFrom&&txFrom.view==="precedents"&&!txFrom.params.get("transactionId")&&(txFrom.params.get("transactionMode")==="compare"||txFrom.params.get("mode")==="compare"));
 const txOtherOrigin=txFrom&&txFrom.view!=="precedents"?({directory:"项目总录",tracker:"监管节奏",fees:"新股与费用",pausedOfferings:"发售搁置",cornerstones:"基石画像",sponsorLeaderboard:"保荐人龙虎榜",sponsorPk:"保荐人擂台",dossiers:"新股档案"}[txFrom.view]||""):"";
 const txBackBar=txFromCompare
  ? '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><button type="button" class="back-pill" data-tx-return>← 返回并列比较</button><button type="button" class="back-pill" data-tx-force-list>返回交易列表</button></div>'
  : '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><button type="button" class="back-pill" data-tx-return>← 返回交易列表</button>'+(txOtherOrigin?'<button type="button" class="back-pill" data-tx-origin-back>↩ 返回'+escapeHtml(txOtherOrigin)+'</button>':'')+'</div>';
 return '<header class="transaction-detail-heading"><div class="tx-detail-topbar">'+txBackBar+'<button type="button" class="tx-compare-btn" data-compare-transaction="'+row.id+'" aria-pressed="'+inCompare+'"'+(ids.length>=4&&!inCompare?" disabled":"")+'>'+(inCompare?"已入对比篮 ✓":"＋ 加入对比篮")+'</button></div><div class="tx-detail-hero"><div><p class="tx-detail-kicker"><span class="tx-stage-pill is-'+escapeHtml(row.stage.status)+'">'+escapeHtml(row.stage.label)+'</span> · 更新至 '+row.stage.date+'</p><h2 id="transactionDetailTitle" tabindex="-1">'+escapeHtml(row.name)+' <span class="mono-code">'+row.code+'.HK</span></h2><p class="tx-detail-mech">'+escapeHtml(row.mechanism)+'</p>'+(compBadges?'<div class="tx-hero-comps">'+compBadges+'</div>':"")+issuerLinkHtml+'</div>'+(headline?'<div class="transaction-detail-value"><span>'+escapeHtml(headline.label)+'</span><strong class="col-num">'+transactionDisplayAmount(headline)+'</strong></div>':"")+'</div></header>'+diagramHtml+'<div class="tx-detail-grid">'+
 transactionDisclosure(row,"structure","交易结构与核心条款",terms)+transactionDisclosure(row,"events","批准与交割时间线",timingStripHtml+(row.lifecycle?'<p class="transaction-lifecycle"><strong class="col-num">'+row.lifecycle.naturalDays+' 天</strong><span>首次公告 → '+escapeHtml(transactionEvents[row.lifecycle.endKind]||row.lifecycle.endKind)+'（'+row.lifecycle.start+' → '+row.lifecycle.end+'）</span></p>':"")+timeline)+
 ((row.processEvents||[]).length?transactionDisclosure(row,"process",row.category==="spin_off"?"分拆相关披露":"延寄与停复牌事件",transactionProcess(row)):"")+
 transactionDisclosure(row,"mandates","中介与签署机构",transactionMandates(row))+transactionDisclosure(row,"rules","规则与分类依据",rules)+transactionDisclosure(row,"documents","公告与通函原件 · "+docs.length,documents)+'</div>';
}
function transactionSlots(ids=transactionSelection()){
 if(!ids.includes(state.transactionA))state.transactionA=ids[0]||"";
 if(!ids.includes(state.transactionB)||state.transactionB===state.transactionA)state.transactionB=ids.find(id=>id!==state.transactionA)||"";
 return [state.transactionA,state.transactionB];
}
function transactionSlotClass(id){return id===state.transactionA?" tx-slot-a":id===state.transactionB?" tx-slot-b":"";}
function updateTransactionSlots(){
 transactionSlots();
 document.querySelectorAll("#transactionComparison [data-tx-id]").forEach(el=>{
  el.classList.toggle("tx-slot-a",el.dataset.txId===state.transactionA);
  el.classList.toggle("tx-slot-b",el.dataset.txId===state.transactionB);
 });
 for(const slot of ["A","B"]){const select=document.getElementById("transactionSlot"+slot);if(select){select.value=state["transaction"+slot];Array.from(select.options||[]).forEach(o=>o.disabled=o.value===state["transaction"+(slot==="A"?"B":"A")]);}}
}
function renderTransactionComparison(){
 const node=document.getElementById("transactionComparison"),ids=transactionSelection(),rows=ids.map(transactionCase);
 node.hidden=state.transactionMode!=="compare";if(node.hidden){node.innerHTML="";return;}
 transactionSlots(ids);
 const slot=(key)=>'<label><span>对比 '+key+'</span><select id="transactionSlot'+key+'" data-tx-slot="'+key+'" aria-label="对比槽位 '+key+'">'+rows.map(r=>'<option value="'+r.id+'"'+(state["transaction"+key]===r.id?' selected':"")+'>'+escapeHtml(r.name)+' ('+r.code+')</option>').join("")+'</select></label>';
 node.innerHTML='<header class="transaction-compare-heading"><button type="button" class="back-pill" data-tx-return>← 返回交易列表</button><h2 id="transactionCompareTitle" tabindex="-1">交易先例并列比较 <span>'+rows.length+' / 4 宗</span></h2><label class="transaction-differences"><input type="checkbox" id="transactionDifferences"'+(state.transactionDifferences==="true"?" checked":"")+'>仅看差异</label></header><div class="transaction-slot-switch">'+slot("A")+slot("B")+'</div><div class="transaction-compare-grid" style="--compare-count:'+Math.max(rows.length,1)+'"><div class="transaction-compare-row transaction-compare-names"><div class="transaction-compare-label">先例项目</div>'+rows.map(r=>'<div class="transaction-compare-cell'+transactionSlotClass(r.id)+'" data-tx-id="'+r.id+'">'+transactionTitleLink(r,"comparison")+'<button type="button" class="tx-remove-inline" data-remove-comparison="'+r.id+'" aria-label="移除 '+escapeHtml(r.name)+'">移除</button></div>').join("")+'</div>'+transactionComparisonRows(rows).filter(([,cell])=>state.transactionDifferences!=="true"||new Set(rows.map(r=>cell(r).replace(/<a\b[^>]*>.*?<\/a>/gs,"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim())).size>1).map(([label,cell])=>'<div class="transaction-compare-row"><div class="transaction-compare-label">'+escapeHtml(label)+'</div>'+rows.map(r=>'<div class="transaction-compare-cell'+transactionSlotClass(r.id)+'" data-tx-id="'+r.id+'">'+cell(r)+'</div>').join("")+'</div>').join("")+'</div>';
 updateTransactionSlots();
}
const TRANSACTION_PILLAR_CONFIG = [
 {
  key: "ch14_14a",
  label: "第 14 / 14A 章 · 并购与关连",
  sub: "须予披露 (<25%) · 主要 · VSA/VSD · 14A",
  defaultArch: "disclosable_major",
  subtiers: [
   { key: "ch14_14a", label: "全部 14/14A 章", arch: "disclosable_major" },
   { key: "disclosable", label: "须予披露 / 股份 (<25% · 仅公告)", arch: "disclosable_major" },
   { key: "major", label: "主要交易 (Major · 25%+)", arch: "disclosable_major" },
   { key: "vsa_vsd", label: "非常重大 / 极端 (VSA / VSD)", arch: "acquisition" },
   { key: "connected", label: "14A 关连及持续关连 (CCT)", arch: "connected_whitewash" }
  ]
 },
 {
  key: "takeovers",
  label: "收购守则 · 私有化与要约",
  sub: "TC 2.10 私有化 · TC 26.1 要约 · 清洗豁免",
  defaultArch: "scheme",
  subtiers: [
   { key: "takeovers", label: "全部收购守则", arch: "scheme" },
   { key: "scheme", label: "协议安排私有化 (TC 2.10)", arch: "scheme" },
   { key: "offer", label: "全面 / 部分要约 (TC 26.1 / 28)", arch: "offer" },
   { key: "whitewash", label: "清洗豁免 / 特别交易", arch: "connected_whitewash" },
   { key: "share_buyback", label: "场外 / 要约股份回购", arch: "offer" }
  ]
 },
 {
  key: "reorg",
  label: "集团重组 · 分拆与化债",
  sub: "RTO · PN15 分拆 · 控司/A+H 换股 · 化债",
  defaultArch: "reverse_takeover",
  subtiers: [
   { key: "reorg", label: "全部重组分拆", arch: "reverse_takeover" },
   { key: "reorganisation", label: "反收购 / 更换控司", arch: "reverse_takeover" },
   { key: "reverse_takeover", label: "反向收购 RTO (LR 14.06B)", arch: "reverse_takeover" },
   { key: "spin_off", label: "PN15 分拆上市", arch: "spin_off" },
   { key: "ah_share_absorption", label: "A+H 换股吸收合并", arch: "ah_share_absorption" },
   { key: "debt_restructuring", label: "境外债务重组 / 债转股", arch: "debt_restructuring" }
  ]
 },
 {
  key: "ecm",
  label: "再融资配售 · CB 与供股",
  sub: "先旧后新 / 新股配售 · 可转债 CB · 供股包销",
  defaultArch: "topup_placing",
  subtiers: [
   { key: "ecm", label: "全部再融资 ECM", arch: "topup_placing" },
   { key: "topup_placing", label: "先旧后新 / 新股配售", arch: "topup_placing" },
   { key: "convertible_bond", label: "可转债 / 可交换债 (CB/EB)", arch: "convertible_bond" },
   { key: "rights_open_offer", label: "供股 / 公开招股包销", arch: "rights_open_offer" }
  ]
 }
];
function txActivePillarForCategory(cat) {
 if (!cat || cat === "all") return null;
 if (["acquisition","disposal","share_transaction","continuing_connected"].includes(cat)) {
  return TRANSACTION_PILLAR_CONFIG[0];
 }
 if (cat === "holding_substitution") return TRANSACTION_PILLAR_CONFIG[2];
 return TRANSACTION_PILLAR_CONFIG.find(p => p.key === cat || p.subtiers.some(s => s.key === cat)) || null;
}
function txDefaultArchetypeForCategory(cat) {
 const map = {
  ch14_14a: "disclosable_major",
  disclosable: "disclosable_major",
  share_transaction: "disclosable_major",
  major: "disclosable_major",
  vsa_vsd: "acquisition",
  acquisition: "acquisition",
  disposal: "disposal",
  connected: "connected_whitewash",
  continuing_connected: "connected_whitewash",
  takeovers: "scheme",
  scheme: "scheme",
  offer: "offer",
  whitewash: "connected_whitewash",
  share_buyback: "offer",
  reorg: "reverse_takeover",
  reorganisation: "reverse_takeover",
  reverse_takeover: "reverse_takeover",
  spin_off: "spin_off",
  holding_substitution: "holding_substitution",
  ah_share_absorption: "ah_share_absorption",
  debt_restructuring: "debt_restructuring",
  ecm: "topup_placing",
  topup_placing: "topup_placing",
  convertible_bond: "convertible_bond",
  rights_open_offer: "rights_open_offer"
 };
 return map[cat] || "";
}
const TX_PREMIER_FIRM_RE = /Pricewaterhouse|Ernst & Young|\bDeloitte\b|KPMG|畢馬威|毕马威|Linklaters|Clifford Chance|Freshfields|Davis Polk|Skadden|Kirkland|Sidley|Latham|Allen & Overy| Slaughter|King & Wood|金杜|方達|方达|君合|中倫|中伦|國浩|国浩|競天|竞天|通商|海問|海问|Cushman|Jones Lang|Savills|Colliers|Knight Frank|Kroll/i;
let txFaLaneScope="ib";
let txValuerLaneScope="all";
let txLanesCollapsed=(()=>{try{return sessionStorage.getItem("ys_tx_lanes_collapsed")==="1";}catch{return false;}})();
let txStaticCorpusMemo = { txData: null, stats: null };
let lastTxSummaryRenderSig = "";
let lastTxTableRenderSig = "";
let txSelectOptionsDataRef = null;

function getTxStaticCorpusStats(all) {
  if (txStaticCorpusMemo.txData === state.transactionData && txStaticCorpusMemo.stats) return txStaticCorpusMemo.stats;
  const schemes = all.filter(r => ["scheme", "scheme_privatisation"].includes(r.category));
  const schemeClosed = schemes.filter(r => ["closed", "completed", "effective"].includes(r.stage?.status)).length;
  const schemeActive = schemes.filter(r => ["active", "approved"].includes(r.stage?.status)).length;
  const schemeTerm = schemes.filter(r => ["terminated", "lapsed"].includes(r.stage?.status)).length;
  const schemeStageSub = schemes.length
    ? `安排计划 ${schemes.length} 宗：${schemeClosed} 完成 · ${schemeActive} 进行中${schemeTerm ? ` · ${schemeTerm} 终止` : ""}`
    : "暂无安排计划样本";
  const premiums = schemes.map(r => r.comparables?.last_full_day_premium_pct).filter(Number.isFinite);
  const reorgs = all.filter(r => ["reverse_takeover", "holding_substitution"].includes(r.category));
  const reorgDays = reorgs.map(r => r.lifecycle?.naturalDays).filter(Number.isInteger).sort((a, b) => a - b);
  const noMandateCount = all.filter(r => !effectiveTransactionMandates(r).length).length;
  const distinctAllFirms = new Set();
  for (const r of all) for (const m of effectiveTransactionMandates(r)) if (m.firm) distinctAllFirms.add(txCanonicalPrimaryFirm(m.firm));
  const currencies = [...new Set(all.flatMap(r => (r.terms || []).map(t => t.currency)).filter(Boolean))];
  const pillarCards = [
    { key: "all", label: "全部先例", sub: `已收录 ${all.length} 宗${noMandateCount ? `（含 ${noMandateCount} 宗待披露中介）` : ""}`, n: all.length, badge: `${all.length} 宗` },
    ...TRANSACTION_PILLAR_CONFIG.map(p => {
      const cnt = all.filter(r => transactionMatchesCategory(r, p.key)).length;
      return { key: p.key, label: p.label, sub: p.sub, n: cnt, badge: `${cnt} 宗` };
    }),
  ];
  const subtierCounts = new Map();
  for (const p of TRANSACTION_PILLAR_CONFIG) {
    for (const s of p.subtiers) {
      if (!subtierCounts.has(s.key)) subtierCounts.set(s.key, all.filter(r => transactionMatchesCategory(r, s.key)).length);
    }
  }
  const stats = { schemes, schemeStageSub, premiums, reorgDays, noMandateCount, distinctAllFirms, currencies, pillarCards, subtierCounts };
  txStaticCorpusMemo = { txData: state.transactionData, stats };
  return stats;
}

function renderTransactionSummaryStrip(all, compare, row){
 const strip=document.getElementById("transactionSummaryStrip");if(!strip)return;
 strip.hidden=compare||Boolean(row)||!all.length;
 if(strip.hidden){if(!all.length)strip.innerHTML="";return;}
 const summarySig=[
  state.transactionData?.asOf||"",
  all.length,
  state.transactionCategory,
  state.transactionStatus,
  state.transactionRule,
  state.transactionCurrency,
  state.transactionRecent,
  state.transactionQuery,
  state.transactionAdvisor,
  state.transactionRole,
  state.transactionService,
  txFaLaneScope,
  txValuerLaneScope,
  txLanesCollapsed ? 1 : 0,
 ].join("|");
 if(summarySig===lastTxSummaryRenderSig&&strip.children.length>0)return;
 lastTxSummaryRenderSig=summarySig;
 const {schemes,schemeStageSub,premiums,reorgDays,noMandateCount,distinctAllFirms,currencies,pillarCards,subtierCounts}=getTxStaticCorpusStats(all);
 const scopedRows=all.filter(r=>transactionMatches(r,{...defaults,...state,transactionAdvisor:"all",transactionRole:"all",transactionService:"all"}));
 const lanePool=scopedRows;
 const expandedAdvisorLanes=new Set([...strip.querySelectorAll("details[data-tx-full-advisors][open]")].map(e=>e.dataset.txFullAdvisors));
 const collectLane=(roleKey,pred)=>{
  const map=new Map();
  const byShort=new Map();
  for(const r of lanePool){
   for(const m of effectiveTransactionMandates(r)){
    if(!m.firm||!transactionRoleMatches(m,roleKey))continue;
    if(pred&&!pred(m))continue;
    const pri=txCanonicalPrimaryFirm(m.firm);
    const sLbl=txAdvisorShortLabel(pri,m.firmZh||"");
    let rec=map.get(pri)||byShort.get(sLbl);
    if(!rec){
     rec={firm:pri,firmZh:m.firmZh||"",caseIds:new Set(),mandates:[],isIB:false,roles:new Set()};
     map.set(pri,rec);
     if(sLbl)byShort.set(sLbl,rec);
    }
    rec.caseIds.add(r.id);
    rec.mandates.push(m);
    rec.roles.add(String(m.role||""));
    if(!rec.firmZh&&m.firmZh)rec.firmZh=m.firmZh;
    if(txIsInstitutionalIBFirm(pri,m)||TX_PREMIER_FIRM_RE.test(`${pri} ${m.firmZh||""}`))rec.isIB=true;
   }
  }
  return [...new Set(map.values())]
   .sort((a,b)=>(b.caseIds.size-a.caseIds.size)||(Number(b.isIB)-Number(a.isIB))||a.firm.localeCompare(b.firm));
 };
 const faList=collectLane(
  "FA_IB",
  txFaLaneScope==="ib"
   ? m=>txIsInstitutionalIBFirm(txCanonicalPrimaryFirm(m.firm),m)
   : txFaLaneScope==="cf"
     ? m=>!txIsInstitutionalIBFirm(txCanonicalPrimaryFirm(m.firm),m)
     : null
 );
 const ifaList=collectLane("IFA",null);
 const valuerList=collectLane("Valuer_All",m=>txValuerMatchesSubscope(m,txValuerLaneScope));
 const acctList=collectLane("Accountant",null);
 const legalList=collectLane("Legal",null);
 const renderLaneChip=(entry,rolePick,tagText,rank)=>{
  const isAct=state.transactionAdvisor===entry.firm&&(state.transactionRole===rolePick||state.transactionRole==="all");
  const shortName=txAdvisorShortLabel(entry.firm,entry.firmZh);
  const rankHtml=rank?`<span class="tx-chip-rank">${rank}</span>`:"";
  const tagHtml=tagText?`<em class="tx-chip-subtag">${escapeHtml(tagText)}</em>`:"";
  const tip=`${entry.firm}${entry.firmZh?` (${entry.firmZh})`:""} · 当前口径 ${entry.caseIds.size} 宗（点击按机构＋角色筛选）`;
  return `<button type="button" class="tx-advisor-chip${isAct?" is-active":""}" data-tx-advisor-pick="${escapeHtml(entry.firm)}" data-tx-role-pick="${escapeHtml(rolePick)}" aria-pressed="${isAct}" title="${escapeHtml(tip)}">${rankHtml}<span class="tx-chip-firm">${escapeHtml(shortName)}</span>${tagHtml}<b class="tx-chip-cnt col-num">${entry.caseIds.size}</b></button>`;
 };
 const valuerRoleFor=entry=>{
  if(txValuerLaneScope==="property")return "Valuer_Property";
  if(txValuerLaneScope==="equity")return "Valuer_Equity";
  if(txValuerLaneScope==="special")return "Valuer_Special";
  const rls=[...entry.roles];
  if(rls.length===1&&rls[0]==="IndependentExpertAU")return "IndependentExpertAU";
  if(rls.length===1&&rls[0]==="TrafficConsultant")return "TrafficConsultant";
  return "Valuer";
 };
 const showLane=(id,list,chip,empty="当前筛选暂无")=>{
  if(!list.length)return `<span class="tx-lane-empty">${empty}</span>`;
  const featured=list.slice(0,5).map((e,idx)=>chip(e,idx+1)).join("");
  if(list.length<=5)return featured;
  return featured+`<details data-tx-full-advisors="${id}"${expandedAdvisorLanes.has(id)?" open":""}><summary>查看全部 ${list.length} 家</summary><div class="tx-advisor-pills">${list.slice(5).map((e,idx)=>chip(e,idx+6)).join("")}</div></details>`;
 };
 const hasIntermediaryFilter=(state.transactionAdvisor&&state.transactionAdvisor!=="all")||(state.transactionRole&&state.transactionRole!=="all");
 const activeFilterLabel=hasIntermediaryFilter
  ? [
     state.transactionAdvisor!=="all"?txAdvisorShortLabel(state.transactionAdvisor):"",
     state.transactionRole!=="all"?(transactionRoles[state.transactionRole]||(state.transactionRole==="FA_IB"?"投行 FA／保荐席位":state.transactionRole==="Valuer_All"?"估值师及专家":state.transactionRole)):""
    ].filter(Boolean).join(" · ")
  : "";
 const activePillar=txActivePillarForCategory(state.transactionCategory);
 const subtierHtml=activePillar
  ? `<div class="tx-subtier-ribbon" role="group" aria-label="${escapeHtml(activePillar.label)} 细分结构">
      <span class="tx-subtier-kicker">${escapeHtml(activePillar.label)} · 细分：</span>
      <div class="tx-subtier-pills">${activePillar.subtiers.map(s=>{
       const cnt=subtierCounts.get(s.key)||0;
       const active=state.transactionCategory===s.key;
       return `<button type="button" class="tx-subtier-pill${active?' is-active':''}" data-tx-cat="${escapeHtml(s.key)}" aria-pressed="${active}">${escapeHtml(s.label)}${cnt>0?` <em>${cnt}</em>`:""}</button>`;
      }).join('')}</div>
     </div>`
  : "";
 const previewPairs=[
  ["FA",faList[0]],
  ["IFA",ifaList[0]],
  ["估值",valuerList[0]],
  ["会计师",acctList[0]],
  ["律所",legalList[0]]
 ].filter(([,e])=>e).map(([lbl,e])=>`<span class="tx-lanes-preview-item">${lbl} · ${escapeHtml(txAdvisorShortLabel(e.firm,e.firmZh))} <b>${e.caseIds.size}</b></span>`).join("");
 const lanesHtml=`<div class="tx-advisor-lanes${txLanesCollapsed?" is-collapsed":""}" role="region" aria-label="披露中介分角色席位榜">
  <div class="tx-lanes-topbar">
   <div class="tx-lanes-left">
    <span class="tx-lanes-kicker">活跃中介分席榜 <em>按专业角色独立排位（计去重交易宗数 · 点击机构联动筛选角色）</em></span>
    <span class="tx-lanes-collapsed-preview">${previewPairs}</span>
   </div>
   <div class="tx-lanes-right">
    ${hasIntermediaryFilter
      ? `<div class="tx-lanes-active"><span class="tx-lanes-active-badge">已筛：${escapeHtml(activeFilterLabel)}</span><button type="button" class="tx-lanes-clear" data-tx-advisor-clear>清除中介筛选 ×</button></div>`
      : `<span class="tx-lanes-note">默认全量（含 ${noMandateCount} 宗待披露）</span>`}
    <button type="button" class="tx-lanes-toggle-btn" data-tx-lanes-toggle aria-expanded="${!txLanesCollapsed}">${txLanesCollapsed?"展开 5 类分席榜 ▾":"收起分席榜 ▴"}</button>
   </div>
  </div>
  <div class="tx-lanes-grid">
   <div class="tx-advisor-lane" data-tx-lane="fa">
    <div class="tx-lane-head">
     <span class="tx-lane-title">FA · 保荐／配售</span>
     <div class="tx-lane-scopes" role="group" aria-label="FA席位口径">
      <button type="button" class="tx-lane-scope-btn${txFaLaneScope==="ib"?" is-active":""}" data-tx-fa-scope="ib" aria-pressed="${txFaLaneScope==="ib"}">投行</button>
      <button type="button" class="tx-lane-scope-btn${txFaLaneScope==="cf"?" is-active":""}" data-tx-fa-scope="cf" aria-pressed="${txFaLaneScope==="cf"}">专牌</button>
      <button type="button" class="tx-lane-scope-btn${txFaLaneScope==="all"?" is-active":""}" data-tx-fa-scope="all" aria-pressed="${txFaLaneScope==="all"}">全部</button>
     </div>
    </div>
    <div class="tx-advisor-pills">${showLane("fa",faList,(e,rk)=>renderLaneChip(e,"FA_IB","",rk),"当前筛选暂无")}</div>
   </div>
   <div class="tx-advisor-lane" data-tx-lane="ifa">
    <div class="tx-lane-head">
     <span class="tx-lane-title">独立财顾 IFA</span>
     <small class="tx-lane-sub">14A / 私有化 / 要约</small>
    </div>
    <div class="tx-advisor-pills">${showLane("ifa",ifaList,(e,rk)=>renderLaneChip(e,"IFA","",rk),"当前筛选暂无")}</div>
   </div>
   <div class="tx-advisor-lane" data-tx-lane="valuer">
    <div class="tx-lane-head">
     <span class="tx-lane-title">各类估值师</span>
     <div class="tx-lane-scopes" role="group" aria-label="估值细分类型">
      <button type="button" class="tx-lane-scope-btn${txValuerLaneScope==="all"?" is-active":""}" data-tx-valuer-scope="all" aria-pressed="${txValuerLaneScope==="all"}">全部</button>
      <button type="button" class="tx-lane-scope-btn${txValuerLaneScope==="property"?" is-active":""}" data-tx-valuer-scope="property" aria-pressed="${txValuerLaneScope==="property"}">物业</button>
      <button type="button" class="tx-lane-scope-btn${txValuerLaneScope==="equity"?" is-active":""}" data-tx-valuer-scope="equity" aria-pressed="${txValuerLaneScope==="equity"}">股权</button>
      <button type="button" class="tx-lane-scope-btn${txValuerLaneScope==="special"?" is-active":""}" data-tx-valuer-scope="special" aria-pressed="${txValuerLaneScope==="special"}">船舶专项</button>
     </div>
    </div>
    <div class="tx-advisor-pills">${showLane("valuer",valuerList,(e,rk)=>renderLaneChip(e,valuerRoleFor(e),txValuerLaneScope==="all"?txValuerSpecialtyTag(e.mandates):"",rk),"当前细分暂无")}</div>
   </div>
   <div class="tx-advisor-lane" data-tx-lane="accountant">
    <div class="tx-lane-head">
     <span class="tx-lane-title">会计师 · 核数师</span>
     <small class="tx-lane-sub">盈利预测 / 备考鉴证</small>
    </div>
    <div class="tx-advisor-pills">${showLane("accountant",acctList,(e,rk)=>renderLaneChip(e,"Accountant","",rk),"当前筛选暂无")}</div>
   </div>
   <div class="tx-advisor-lane" data-tx-lane="legal">
    <div class="tx-lane-head">
     <span class="tx-lane-title">各方律所</span>
     <small class="tx-lane-sub">重组 / 跨境 / 境内</small>
    </div>
    <div class="tx-advisor-pills">${showLane("legal",legalList,(e,rk)=>renderLaneChip(e,"Legal",txLegalRoleTag(e.mandates),rk),"通函原件提取中")}</div>
   </div>
  </div>
 </div>`;
 strip.innerHTML=`<div class="terminal-stat-strip tx-insight-strip">
  <div class="stat-cell"><span class="stat-label">安排计划私有化阶段分布</span><strong class="stat-val col-num">${premiums.length?`中位溢价 ${offeringNumber(p0Quantile(premiums,.5),1)}%`:`${schemes.length} 宗`}</strong><small class="stat-sub">${escapeHtml(schemeStageSub)}</small></div>
  <div class="stat-cell"><span class="stat-label">重组与并购披露周期</span><strong class="stat-val col-num">${reorgDays.length?`${reorgDays[0]}–${reorgDays.at(-1)} 天`:`${all.length} 宗`}</strong><small class="stat-sub">覆盖第 14 / 14A 章、收购守则、集团重组与再融资先例</small></div>
  <div class="stat-cell"><span class="stat-label">已披露中介机构覆盖</span><strong class="stat-val col-num">${distinctAllFirms.size} 家专业机构 · 5 类席位</strong><small class="stat-sub">投行FA、独立财顾、估值师、会计师与各国律所独立分列</small></div>
 </div>
 ${lanesHtml}
 <div class="terminal-stat-strip tx-category-strip">${pillarCards.map(c=>{const active=c.key==="all"?state.transactionCategory==="all":(activePillar?.key===c.key);return `<button type="button" class="stat-cell is-clickable tx-summary-card${active?' is-active':''}" data-tx-cat="${c.key}" aria-pressed="${active}"><span class="stat-label">${c.label}</span><strong class="stat-val col-num">${c.badge}</strong><small class="stat-sub">${c.sub}</small></button>`;}).join('')}</div>${subtierHtml}`;
}
let activeTxAtlasArchetype="scheme";
let activeTxAtlasPillar="takeovers";
function renderTransactionArchetypeAtlas(all,compare,row){
 const atlas=document.getElementById("transactionArchetypeAtlas");
 const toggleBtn=document.getElementById("transactionAtlasToggle");
 const devAtlas=typeof location!=="undefined"&&new URLSearchParams(location.search).get("devAtlas")==="1";
 const kit=typeof window!=="undefined"?window.YingSightDealDiagramKit:null;
 if(!devAtlas||!atlas||!kit||!kit.ARCHETYPES){
  if(atlas){atlas.hidden=true;atlas.innerHTML="";}
  if(toggleBtn)toggleBtn.hidden=true;
  return;
 }
 if(toggleBtn)toggleBtn.hidden=compare||Boolean(row);
 atlas.hidden=compare||Boolean(row);
 if(atlas.hidden)return;
 const archetypes=Object.values(kit.ARCHETYPES);
 if(!kit.ARCHETYPES[activeTxAtlasArchetype])activeTxAtlasArchetype=archetypes[0]?.id||"scheme";
 const pillars=Array.isArray(kit.PILLAR_GROUPS)&&kit.PILLAR_GROUPS.length?kit.PILLAR_GROUPS:[{id:"all",labelZh:"全部标准架构",shortZh:"全部架构",subZh:"",archetypes:archetypes.map(a=>a.id)}];
 if(!pillars.some(p=>p.id===activeTxAtlasPillar||p.archetypes.includes(activeTxAtlasArchetype))){
  activeTxAtlasPillar=pillars[0].id;
 }
 const activePillarObj=pillars.find(p=>p.id===activeTxAtlasPillar&&p.archetypes.includes(activeTxAtlasArchetype))||pillars.find(p=>p.archetypes.includes(activeTxAtlasArchetype))||pillars[0];
 activeTxAtlasPillar=activePillarObj.id;
 const liveByArch=new Map();
 for(const c of all){
  const k=kit.detectArchetype(c);
  if(!liveByArch.has(k))liveByArch.set(k,[]);
  liveByArch.get(k).push(c);
 }
 const current=kit.ARCHETYPES[activeTxAtlasArchetype];
 const currentCases=liveByArch.get(current.id)||[];
 const pillarTabsHtml=pillars.length>1
  ? `<div class="tx-atlas-pillar-bar" role="tablist" aria-label="四大投行收入板块">${pillars.map(p=>{
     const active=p.id===activePillarObj.id;
     const liveCnt=[...new Set(p.archetypes)].reduce((sum,aid)=>sum+(liveByArch.get(aid)?.length||0),0);
     return `<button type="button" class="tx-atlas-pillar-btn${active?" is-active":""}" data-tx-atlas-pillar="${escapeHtml(p.id)}" aria-pressed="${active}"><span>${escapeHtml(p.shortZh||p.labelZh)}</span><small>${p.archetypes.length} 范式${liveCnt?` · ${liveCnt}实案`:""}</small></button>`;
    }).join("")}</div>`
  : "";
 const visibleArchetypes=activePillarObj.archetypes.map(id=>kit.ARCHETYPES[id]).filter(Boolean);
 const tabsHtml=visibleArchetypes.map(a=>{
  const cnt=(liveByArch.get(a.id)||[]).length;
  const active=a.id===current.id;
  return `<button type="button" class="dir-stage-btn${active?" is-active":""}" data-tx-atlas-arch="${escapeHtml(a.id)}" aria-pressed="${active}">${escapeHtml(a.shortZh)}<strong>${cnt?`${cnt}宗`:"模板"}</strong></button>`;
 }).join("");
 const rulesHtml=(current.ruleTriggers||[]).map(r=>`<span class="tx-rule-chip">${escapeHtml(r)}</span>`).join("");
 const caseLinksHtml=currentCases.length
  ? currentCases.map(c=>`<button type="button" class="tx-advisor-chip" data-tx-atlas-case="${escapeHtml(c.id)}">查看实案：${escapeHtml(c.name)} (${c.code}) →</button>`).join("")
  : '<span class="tx-rule-chip">标准交易架构与收费范式</span>';
 atlas.innerHTML=`<summary><span>港股投行并购重组与再融资十四大标准架构图谱 <small style="font-weight:500;color:var(--muted);margin-left:6px">14/14A 章 · 收购守则 · 重组分拆化债 · 配售 / CB / 供股 · 14 大范式</small></span></summary><div class="transaction-section-body">${pillarTabsHtml}<div class="dir-stage-tabs" role="tablist" aria-label="${escapeHtml(activePillarObj.labelZh)}标准架构" style="width:100%;margin-bottom:10px">${tabsHtml}</div><div style="display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;padding:8px 12px;background:var(--bg-subtle);border:1px solid var(--line);border-radius:4px;font-size:12px"><div style="min-width:0;flex:1 1 360px"><strong>${escapeHtml(current.labelZh)}</strong> <span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);margin-left:4px">${escapeHtml(current.labelEn)}</span><p style="margin:4px 0 0;color:var(--ink-2);line-height:1.45">${escapeHtml(current.summaryZh)}</p></div><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${rulesHtml}${caseLinksHtml}</div></div>${kit.renderDealDiagram(current.codexTemplate)}</div>`;
}
function renderTransactions(){
 const all=state.transactionData?.cases||[],ids=transactionSelection();state.transactionCompare=ids.join(",");
 renderedViewSig.precedents=computeViewSig("precedents");
 const diagramKit=typeof window!=="undefined"?window.YingSightDealDiagramKit:null;
 if(txSelectOptionsDataRef!==state.transactionData&&all.length){
  const options=(id,values,label)=>{const n=document.getElementById(id);if(n)n.innerHTML='<option value="all">'+label+'</option>'+values.map(([v,t])=>'<option value="'+escapeHtml(v)+'">'+escapeHtml(t)+'</option>').join("");};
  const rules=new Map(all.flatMap(r=>(r.rules||[]).map(x=>[x.code,x.label])));options("transactionRule",[...rules],"全部规则");
  options("transactionCurrency",[...new Set(all.flatMap(r=>(r.terms||[]).map(t=>t.currency)).filter(Boolean))].sort().map(x=>[x,x]),"全部币种");
  options("transactionAdvisor",[...new Set(all.flatMap(r=>effectiveTransactionMandates(r).map(m=>m.firm)).filter(Boolean))].sort().map(x=>[x,x]),"全部机构");
  txSelectOptionsDataRef=state.transactionData;
 }
 for(const [id,key] of transactionFilterControls){const ctl=document.getElementById(id);if(ctl&&ctl.value!==state[key])ctl.value=state[key];}
 const rows=transactionRows(),row=transactionCase(state.transactionId),compare=state.transactionMode==="compare";
 renderTransactionSummaryStrip(all,compare,row);
 document.getElementById("transactionCount").textContent=state.transactionData?"精选交易 "+rows.length+" / "+all.length+" 宗 · 截至 "+state.transactionData.asOf:"交易资料载入中…";
 const workspace=document.getElementById("transactionWorkspace");workspace.hidden=compare;workspace.classList.toggle("has-detail",!!row);
 const cardsEl=document.getElementById("transactionCards");
 const tableSig=[state.transactionData?.asOf||"",all.length,Boolean(diagramKit),state.transactionCompare,rows.map(r=>r.id).join(",")].join("|");
 if(tableSig===lastTxTableRenderSig&&cardsEl.children.length>0){
  cardsEl.querySelectorAll("tr.transaction-result.is-selected").forEach(tr=>{if(tr.dataset.transactionId!==state.transactionId)tr.classList.remove("is-selected");});
  if(state.transactionId){const sel=cardsEl.querySelector(`tr.transaction-result[data-transaction-id="${CSS.escape(state.transactionId)}"]`);if(sel)sel.classList.add("is-selected");}
 }else{
  lastTxTableRenderSig=tableSig;
  const emptyTxHtml='<div class="transaction-empty empty-state-row"><p>未找到符合当前筛选的交易先例</p><button type="button" data-tx-reset>清除筛选条件</button></div>';
  cardsEl.innerHTML=rows.length?'<div class="tx-table-wrap"><table class="tx-table"><thead><tr><th scope="col">公司 / 交易各方</th><th scope="col">交易结构与规则</th><th scope="col">确认阶段</th><th scope="col" class="col-num">核心对价 / 比率</th><th scope="col" class="col-num">首公→寄发 / 寄发→表决 / 总历时</th><th scope="col" class="col-action">比较</th></tr></thead><tbody>'+rows.map(r=>{
   const effM=effectiveTransactionMandates(r),leadM=effM.filter(m=>transactionIsLeadIB(m));
   const t=transactionHeadlineTerm(r),partyEntry=Object.entries(r.parties||{})[0],advisors=[...new Set((leadM.length?leadM:effM).map(m=>m.firmZh||m.firm).filter(Boolean))].slice(0,3).join(" · ");
   const rulePills=(r.rules||[]).slice(0,3).map(x=>'<span class="tx-rule-chip">'+escapeHtml(x.label)+'</span>').join("");
   const flowBadge=diagramKit && !FIRST_BATCH_PENDING_DIAGRAMS.has(r.id)?diagramKit.renderCompactFlowBadge(r,state.transactionData?.documents):"";
   const ratioTerm=transactionTerm(r,"exchange_ratio");
   const extraMetric=Number.isFinite(r.comparables?.last_full_day_premium_pct)?`溢价 ${r.comparables.last_full_day_premium_pct}%`:(ratioTerm&&ratioTerm.key!==t?.key?`换股 ${transactionAmount(ratioTerm)}`:"");
   const tm=transactionTimingMetrics(r);
   const cycleHtml=`<div class="tx-timing-mini"><strong class="col-num${tm.isLive?" is-live":""}">${escapeHtml(tm.totalLabel)} ${escapeHtml(tm.totalVal)}</strong><small class="col-num">寄发 ${escapeHtml(tm.disp)} · 表决 ${escapeHtml(tm.vote)}</small><small>${escapeHtml(tm.totalSub)}</small></div>`;
   return '<tr tabindex="0" role="button" class="transaction-result'+(r.id===state.transactionId?' is-selected':"")+'" data-transaction-id="'+r.id+'"><th scope="row" class="tx-col-company">'+transactionTitleLink(r)+(partyEntry?'<small class="tx-party-sub">'+escapeHtml(partyEntry[0]+'：'+partyEntry[1])+'</small>':"")+'</th><td class="tx-col-mech" data-label="结构与规则"><span class="tx-mech-text">'+escapeHtml(r.mechanism)+'</span><div class="tx-rule-chips">'+rulePills+'</div>'+flowBadge+(advisors?'<small class="tx-advisor-sub">'+escapeHtml(advisors)+'</small>':"")+'</td><td class="tx-col-stage" data-label="阶段"><span class="tx-stage-pill is-'+escapeHtml(r.stage.status)+'">'+escapeHtml(r.stage.label)+'</span><time>'+r.stage.date+'</time></td><td class="col-num tx-col-amount" data-label="核心条款"><div class="transaction-result-value"><strong>'+(t?transactionDisplayAmount(t):'—')+'</strong><span>'+(t?escapeHtml(t.label)+(extraMetric?' · '+escapeHtml(extraMetric):''):'')+'</span></div></td><td class="col-num tx-col-cycle" data-label="节点周期">'+cycleHtml+'</td><td class="tx-col-action"><button type="button" data-compare-transaction="'+r.id+'" class="tx-compare-btn" aria-pressed="'+ids.includes(r.id)+'" aria-label="'+(ids.includes(r.id)?"取消比较 ":"加入比较 ")+escapeHtml(r.name)+'"'+(ids.length>=4&&!ids.includes(r.id)?" disabled":"")+'>'+(ids.includes(r.id)?"已选 ✓":"＋对比")+'</button></td></tr>';
  }).join("")+'</tbody></table></div>':emptyTxHtml;
 }
 const detail=document.getElementById("transactionDetail");detail.hidden=!row;
 if(row){
  if(detail.dataset.renderedTxId!==row.id||detail.dataset.hasDdk!==String(Boolean(diagramKit))||detail.dataset.inCompare!==String(ids.includes(row.id))||detail.dataset.hasIssuerData!==String(Boolean(state.data))){
   detail.innerHTML=transactionDetail(row);
   detail.dataset.renderedTxId=row.id;
   detail.dataset.hasDdk=String(Boolean(diagramKit));
   detail.dataset.inCompare=String(ids.includes(row.id));
   detail.dataset.hasIssuerData=String(Boolean(state.data));
  }
 }else{
  detail.innerHTML="";
  detail.dataset.renderedTxId="";
 }
 const empty=document.getElementById("transactionDetailEmpty");empty.hidden=true;empty.textContent="";
 renderTransactionArchetypeAtlas(all,compare,row);
 const basket=document.getElementById("transactionBasket");basket.hidden=!ids.length||compare;
 basket.innerHTML=ids.length?'<span class="tx-basket-count">已选 '+ids.length+' / 4 宗</span><div class="tx-basket-pills">'+ids.map(id=>{const r=transactionCase(id);return '<button type="button" class="tx-basket-pill" data-remove-comparison="'+id+'" aria-label="移除 '+escapeHtml(r.name)+'">'+escapeHtml(r.name)+' ('+r.code+') ×</button>';}).join("")+'</div><div class="tx-basket-actions"><button type="button" id="transactionCompareOpen" class="tx-basket-go" data-tx-compare-open'+(ids.length<2?" disabled":"")+'>'+(ids.length<2?"再选 1 宗可并排对比":"并排对比 ("+ids.length+") →")+'</button><button type="button" class="tx-basket-clear" data-clear-comparison>清空</button></div>':"";
 renderTransactionComparison();
}
function openTransaction(id,trigger=document.activeElement){
 if(!state.transactionData){
  p0SaveLocation(trigger);
  const previous=location.pathname+location.search;
  state.transactionId=id;state.transactionMode="list";state.view="precedents";
  syncUrl("push",previous);
  switchView("precedents",false);
  return true;
 }
 if(!transactionCase(id))return false;
 p0SaveLocation(trigger);const previous=location.pathname+location.search;const needSwitch=state.view!=="precedents";state.transactionId=id;state.transactionMode="list";state.view="precedents";syncUrl("push",previous);if(needSwitch)switchView("precedents",false);else renderTransactions();document.getElementById("transactionDetailTitle")?.focus({preventScroll:true});if(needSwitch||window.matchMedia?.("(max-width: 767px)").matches)window.scrollTo(0,0);return true;
}
function openTransactionComparison(trigger=document.activeElement){
 if(transactionSelection().length<2)return false;
 p0SaveLocation(trigger);const previous=location.pathname+location.search;state.view="precedents";state.transactionId="";state.transactionMode="compare";transactionSlots();syncUrl("push",previous);renderTransactions();document.getElementById("transactionCompareTitle")?.focus({preventScroll:true});window.scrollTo(0,0);return true;
}
function returnTransaction(forceList=false){
 const info=p0FromUrlInfo();
 if(!forceList&&info&&info.view==="precedents"&&!info.params.get("transactionId")){
  const fromCompare=info.params.get("transactionMode")==="compare"||info.params.get("mode")==="compare";
  if(state.transactionMode!=="compare"||!fromCompare){history.back();return;}
 }
 const id=state.transactionId;state.transactionId="";state.transactionMode="list";state.view="precedents";renderTransactions();syncUrl("push","");window.scrollTo(0,0);
 (id&&document.querySelector('#transactionCards [data-tx-open="'+CSS.escape(id)+'"]')||document.getElementById("transactionSearch"))?.focus({preventScroll:true});
}
function openReorganisationExamples(trigger=document.activeElement){
 p0SaveLocation(trigger);const previous=location.pathname+location.search;
 for(const [,key] of transactionFilterControls)state[key]=defaults[key];
 state.transactionCategory="reorganisation";state.transactionId="";state.transactionMode="list";state.view="precedents";
 renderTransactions();syncUrl("push",previous);document.getElementById("transactionSearch")?.focus({preventScroll:true});
}
function resetTransactionFilters(){
 for(const [,key] of transactionFilterControls)state[key]=defaults[key];renderTransactions();syncUrl();document.getElementById("transactionSearch")?.focus({preventScroll:true});
}
function transactionCompareAction(button){
 const toggle=button.dataset.compareTransaction,remove=button.dataset.removeComparison,clear=button.hasAttribute("data-clear-comparison"),id=toggle||remove;
 if(!toggle&&!remove&&!clear)return false;
 let ids=transactionSelection();
 if(clear)ids=[];else if(remove)ids=ids.filter(x=>x!==remove);else if(ids.includes(id))ids=ids.filter(x=>x!==id);else if(transactionCase(id)&&ids.length<4)ids.push(id);else return true;
 state.transactionCompare=ids.join(",");if(ids.length<2&&state.transactionMode==="compare")state.transactionMode="list";
 renderTransactions();syncUrl();
 const focus=clear?document.getElementById("transactionSearch"):state.transactionMode==="compare"?document.querySelector("#transactionComparison [data-remove-comparison]"):document.querySelector('#transactionCards [data-compare-transaction="'+CSS.escape(id)+'"]')||document.querySelector('#transactionBasket [data-remove-comparison]')||document.getElementById("transactionSearch");
 focus?.focus({preventScroll:true});return true;
}
function bindTransactionControls(){
 let txSearchRaf=0;
 for(const [id,key] of transactionFilterControls){
  document.getElementById(id).addEventListener(id==="transactionSearch"?"input":"change",e=>{
   state[key]=e.target.value;
   if(id==="transactionSearch"){
    if(txSearchRaf)cancelAnimationFrame(txSearchRaf);
    txSearchRaf=requestAnimationFrame(()=>{txSearchRaf=0;renderTransactions();syncUrl();});
   }else{
    renderTransactions();syncUrl();
   }
  });
 }
 document.getElementById("clearTransactions").addEventListener("click",resetTransactionFilters);
 const root=document.getElementById("precedentsView");
 root.addEventListener("click",e=>{
  const a=e.target.closest("a[data-tx-open]");
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&(e.button==null||e.button===0)){e.preventDefault();openTransaction(a.dataset.txOpen,a);return;}
  const b=e.target.closest("button");
  if(b){
   if(b.hasAttribute("data-ddk-filter-btn"))return;
   if(b.dataset.ddkRuleSearch){
    const ruleCode=b.dataset.ddkRuleSearch;
    const hasOpt=Boolean((state.transactionData?.cases||[]).some(c=>(c.rules||[]).some(r=>r.code===ruleCode)));
    state.transactionId="";
    state.transactionMode="list";
    if(hasOpt){
     state.transactionRule=ruleCode;
     state.transactionQuery="";
    }else{
     state.transactionRule="all";
     state.transactionQuery=b.dataset.ddkRuleQuery||ruleCode;
    }
    renderTransactions();
    syncUrl("push");
    document.getElementById("transactionSearch")?.focus({preventScroll:true});
    return;
   }
   if(b.hasAttribute("data-tx-atlas-toggle")){
    const atlas=document.getElementById("transactionArchetypeAtlas");
    if(atlas){atlas.hidden=false;atlas.open=!atlas.open;if(atlas.open)atlas.scrollIntoView?.({behavior:"smooth",block:"nearest"});}
    return;
   }
   if(b.dataset.txAtlasPillar){
    const kit=typeof window!=="undefined"?window.YingSightDealDiagramKit:null;
    const pObj=kit?.PILLAR_GROUPS?.find(p=>p.id===b.dataset.txAtlasPillar);
    if(pObj){
     activeTxAtlasPillar=pObj.id;
     if(!pObj.archetypes.includes(activeTxAtlasArchetype))activeTxAtlasArchetype=pObj.archetypes[0];
     renderTransactionArchetypeAtlas(state.transactionData?.cases||[],state.transactionMode==="compare",transactionCase(state.transactionId));
     const atlas=document.getElementById("transactionArchetypeAtlas");
     if(atlas)atlas.open=true;
    }
    return;
   }
   if(b.dataset.txOpenAtlasArch){
    activeTxAtlasArchetype=b.dataset.txOpenAtlasArch;
    const kit=typeof window!=="undefined"?window.YingSightDealDiagramKit:null;
    const pObj=kit?.PILLAR_GROUPS?.find(p=>p.archetypes.includes(activeTxAtlasArchetype));
    if(pObj)activeTxAtlasPillar=pObj.id;
    renderTransactionArchetypeAtlas(state.transactionData?.cases||[],state.transactionMode==="compare",transactionCase(state.transactionId));
    const atlas=document.getElementById("transactionArchetypeAtlas");
    if(atlas){atlas.hidden=false;atlas.open=true;atlas.scrollIntoView?.({behavior:"smooth",block:"nearest"});}
    return;
   }
   if(b.dataset.txAtlasArch){
    activeTxAtlasArchetype=b.dataset.txAtlasArch;
    renderTransactionArchetypeAtlas(state.transactionData?.cases||[],state.transactionMode==="compare",transactionCase(state.transactionId));
    const atlas=document.getElementById("transactionArchetypeAtlas");
    if(atlas)atlas.open=true;
    return;
   }
   if(b.dataset.txJumpRound){openOfferingDossier(b.dataset.txJumpRound);return;}
   if(b.dataset.txJumpIssuer){openDetail(b.dataset.txJumpIssuer);return;}
   if(b.dataset.txAtlasCase){openTransaction(b.dataset.txAtlasCase,b);return;}
   if(b.dataset.txCat){
    const targetCat=b.dataset.txCat;
    state.transactionCategory=targetCat==="all"?"all":(state.transactionCategory===targetCat?"all":targetCat);
    const syncedArch=txDefaultArchetypeForCategory(state.transactionCategory);
    if(syncedArch){
     activeTxAtlasArchetype=syncedArch;
     const kit=typeof window!=="undefined"?window.YingSightDealDiagramKit:null;
     const pObj=kit?.PILLAR_GROUPS?.find(p=>p.archetypes.includes(syncedArch));
     if(pObj)activeTxAtlasPillar=pObj.id;
    }
    state.transactionId="";renderTransactions();syncUrl();return;
   }
   if(b.hasAttribute("data-tx-lanes-toggle")){
    txLanesCollapsed=!txLanesCollapsed;
    try{sessionStorage.setItem("ys_tx_lanes_collapsed",txLanesCollapsed?"1":"0");}catch{}
    const box=b.closest(".tx-advisor-lanes");
    if(box){
     box.classList.toggle("is-collapsed",txLanesCollapsed);
     b.setAttribute("aria-expanded",String(!txLanesCollapsed));
     b.textContent=txLanesCollapsed?"展开 5 类分席榜 ▾":"收起分席榜 ▴";
    }
    lastTxSummaryRenderSig="";
    return;
   }
   if(b.dataset.txFaScope){
    txFaLaneScope=b.dataset.txFaScope;
    renderTransactionSummaryStrip(state.transactionData?.cases||[],state.transactionMode==="compare",transactionCase(state.transactionId));
    return;
   }
   if(b.dataset.txValuerScope){
    txValuerLaneScope=b.dataset.txValuerScope;
    renderTransactionSummaryStrip(state.transactionData?.cases||[],state.transactionMode==="compare",transactionCase(state.transactionId));
    return;
   }
   if(b.hasAttribute("data-tx-advisor-clear")){
    state.transactionAdvisor="all";state.transactionRole="all";state.transactionService="all";state.transactionId="";
    renderTransactions();syncUrl();return;
   }
   if(b.dataset.txAdvisorPick){
    const pickFirm=b.dataset.txAdvisorPick;
    const pickRole=b.dataset.txRolePick||"all";
    const sameActive=state.transactionAdvisor===pickFirm&&(pickRole==="all"||state.transactionRole===pickRole||state.transactionRole==="all");
    if(sameActive){
     state.transactionAdvisor="all";
     if(pickRole!=="all")state.transactionRole="all";
    }else{
     state.transactionAdvisor=pickFirm;
     if(pickRole!=="all")state.transactionRole=pickRole;
     state.transactionService="all";
    }
    state.transactionId="";renderTransactions();syncUrl();return;
   }
   if(b.hasAttribute("data-tx-reorganisation")){openReorganisationExamples(b);return;}
   if(transactionCompareAction(b))return;
   if(b.hasAttribute("data-tx-origin-back")){if(history.state?.fromUrl)history.back();return;}
   if(b.hasAttribute("data-tx-force-list")){returnTransaction(true);return;}
   if(b.hasAttribute("data-tx-return"))returnTransaction(false);
   else if(b.hasAttribute("data-tx-compare-open"))openTransactionComparison(b);
   else if(b.hasAttribute("data-tx-reset"))resetTransactionFilters();
   return;
  }
  if(e.target.closest("a,input,select,summary,label,.ddk-board"))return;
  const row=e.target.closest("tr[data-transaction-id]");
  if(row){const link=row.querySelector("a[data-tx-open]");openTransaction(row.dataset.transactionId,link||row);return;}
  const cmpCell=e.target.closest(".transaction-compare-names .transaction-compare-cell[data-tx-id]");
  if(cmpCell){const link=cmpCell.querySelector("a[data-tx-open]");openTransaction(cmpCell.dataset.txId,link||cmpCell);}
 });
 root.addEventListener("keydown",e=>{
  if(e.key!=="Enter"&&e.key!==" ")return;
  if(e.target.closest("button,a,input,select,summary"))return;
  const row=e.target.closest("tr[data-transaction-id]");
  if(!row)return;
  e.preventDefault();
  const link=row.querySelector("a[data-tx-open]");
  openTransaction(row.dataset.transactionId,link||row);
 });
 root.addEventListener("toggle",e=>{if(e.target.dataset?.txSection&&e.target.isConnected)transactionDisclosureState.set(e.target.dataset.txSection,e.target.open);},true);
 root.addEventListener("change",e=>{
  const slot=e.target.dataset.txSlot;
  if(slot){const value=e.target.value,other=slot==="A"?"B":"A";if(transactionSelection().includes(value)&&value!==state["transaction"+other]){state["transaction"+slot]=value;updateTransactionSlots();syncUrl();}return;}
  if(e.target.id==="transactionDifferences"){state.transactionDifferences=e.target.checked?"true":"";renderTransactionComparison();syncUrl();document.getElementById("transactionDifferences")?.focus({preventScroll:true});}
 });
}
function isTransactionsReady() {
  return Boolean(state.transactionData);
}
function assertTransactionsReady() {
  if (!isTransactionsReady()) {
    throw new Error("YingSightTransactions is still loading; check YingSightTransactions.isReady() or await YingSightTransactions.ready() first.");
  }
}
if (typeof window !== "undefined") {
  window.__yingsightDataKey=() => [state.feeRosterData?.rows?.length||0,state.feeRosterData?.paused?.length||0,state.transactionData?.cases?.length||0,state.transactionData?.cases?.[0]?.id||"",state.transactionData?.cases?.at?.(-1)?.id||""].join(":");
  window.YingSightTransactions=Object.freeze({
    schemaVersion:1,
    isReady:()=>isTransactionsReady(),
    ready:async()=>{await ensureTransactionsLoaded();return window.YingSightTransactions;},
    getCases:()=>{assertTransactionsReady();return structuredClone(state.transactionData?.cases||[]);},
    getEffectiveMandates:rowOrId=>{if(typeof rowOrId==="string")assertTransactionsReady();const r=typeof rowOrId==="string"?transactionCase(rowOrId):rowOrId;return structuredClone(effectiveTransactionMandates(r));},
    getCaseEnrichment:id=>structuredClone(TX_CASE_ENRICHMENTS[id]||null),
    select:filters=>{assertTransactionsReady();return structuredClone(transactionRows({...defaults,...filters}));},
    getCase:id=>{assertTransactionsReady();return structuredClone(transactionCase(id)||null);},
    getDocuments:()=>{assertTransactionsReady();return structuredClone(state.transactionData?.documents||{});}
  });
}

const renderedViewSig = {
  directory: "",
  tracker: "",
  fees: "",
  pausedOfferings: "",
  cornerstones: "",
  dossiers: "",
  precedents: "",
};

function resetAllRenderedViewSigs() {
  for (const k of Object.keys(renderedViewSig)) renderedViewSig[k] = "";
  lastTxSummaryRenderSig = "";
  lastTxTableRenderSig = "";
  lastCsListRenderKey = "";
}

function computeViewSig(view) {
  switch (view) {
    case "directory":
      return [
        state.data?.records?.length || 0,
        state.feeRosterData ? 1 : 0,
        state.transactionData?.cases?.length || 0,
        state.dirQuery,
        state.dirStage,
        state.dirType,
        state.dirIndustry,
        state.dirSponsor,
        state.dirDocStatus,
        state.dirSort,
        state.dirSortDir,
        state.dirPage,
      ].join("|");
    case "tracker":
      return [
        state.data?.records?.length || 0,
        state.hkexStage,
        state.status,
        state.query,
        state.structure,
        state.excludeTypes,
        state.industry,
        state.sponsor,
        state.dateField,
        state.dateFrom,
        state.dateTo,
        state.marketCapMin,
        state.marketCapMax,
        state.sortField,
        state.sortDir,
        state.dayCountMode,
        state.daySortField,
        state.cohort,
        state.cohortMetric,
        state.cohortCollapsed,
        state.page,
      ].join("|");
    case "fees":
      return [
        state.data ? 1 : 0,
        state.feeData ? 1 : 0,
        state.feeRosterData ? 1 : 0,
        feeSponsorFirms ? 1 : 0,
        state.feePhase,
        state.shoeBasis,
        state.feeQuery,
        state.feeIndustry,
        state.feeInstitution,
        state.feeSponsorRole,
        state.feeEconMetric,
        state.feeEconSplit,
        state.feeCurrency,
        state.feeType,
        state.feeDateFrom,
        state.feeDateTo,
        state.feeMin,
        state.feeMax,
        state.sizeBand,
        state.feeSort,
        state.feeSortDir,
        state.feeRoundId,
        state.feeCompare,
        state.feePage,
      ].join("|");
    case "pausedOfferings":
      return [state.data ? 1 : 0, state.feeData ? 1 : 0, state.offeringQuery].join("|");
    case "cornerstones":
      return [
        state.data ? 1 : 0,
        state.feeRosterData ? 1 : 0,
        state.dossierData ? 1 : 0,
        csQuotesRevision,
        state.csId,
        state.csChannel,
        state.csQuery,
        state.csArchetype,
        state.csScope,
        state.csSort,
        state.csPage,
      ].join("|");
    case "dossiers":
      return [
        state.data ? 1 : 0,
        state.feeData ? 1 : 0,
        state.feeRosterData ? 1 : 0,
        state.dossierData ? 1 : 0,
        state.roundId || state.dossierId,
        history.state?.fromUrl || "",
      ].join("|");
    case "precedents":
      return [
        state.transactionData?.cases?.length || 0,
        Boolean(typeof window !== "undefined" && window.YingSightDealDiagramKit),
        state.transactionId && state.data ? 1 : 0,
        state.transactionId,
        state.transactionMode,
        state.transactionCategory,
        state.transactionStatus,
        state.transactionRule,
        state.transactionCurrency,
        state.transactionAdvisor,
        state.transactionRole,
        state.transactionService,
        state.transactionRecent,
        state.transactionQuery,
        state.transactionCompare,
        state.transactionA,
        state.transactionB,
        state.transactionDifferences,
        txFaLaneScope,
        txValuerLaneScope,
      ].join("|");
    default:
      return "";
  }
}

function isDataReadyForView(view) {
  if (view === "precedents") return Boolean(state.transactionData && (typeof window === "undefined" || window.YingSightDealDiagramKit || !document.getElementById("ddkScriptLoader")));
  if (view === "sponsorLeaderboard" || view === "sponsorPk") return true;
  if (view === "directory" || view === "tracker") return Boolean(state.data && state.feeData && state.feeRosterData);
  if (view === "pausedOfferings") return Boolean(state.data && state.feeData);
  if (view === "fees") return Boolean(state.data && state.feeData && state.feeRosterData);
  if (view === "cornerstones" || view === "dossiers") return Boolean(state.data && state.feeData && state.feeRosterData && state.dossierData);
  return Boolean(state.data);
}

function renderSingleView(view, force = false) {
  const sig = computeViewSig(view);
  if (!force && sig && renderedViewSig[view] === sig) return;
  if (view === "directory" && state.data) renderDirectory();
  else if (view === "fees") renderFeeComparison();
  else if (view === "pausedOfferings" && state.data) renderOfferings();
  else if (view === "cornerstones") renderCornerstones();
  else if (view === "dossiers") renderDossiers();
  else if (view === "precedents") renderTransactions();
  else if (view === "tracker" && state.data) renderRows();
}

let activeViewNavToken = 0;

function switchView(view, updateLocation=true) {
  const aliases={ap:"directory",pace:"tracker",paused:"pausedOfferings",offerings:"pausedOfferings",sponsors:"sponsorLeaderboard",dossier:"dossiers",transactions:"precedents"};view=aliases[view]||view;
  if(["signals","research"].includes(view))view="tracker";
  const previous=window.location.pathname+window.location.search;
  const moved=p0CanonicalLocationView()!==view||(view==='dossiers'&&(new URLSearchParams(location.search).get('roundId')||new URLSearchParams(location.search).get('dossierId'))!==(state.roundId||state.dossierId));
  if(updateLocation&&moved)p0SaveLocation();
  state.view=viewTitles[view]?view:"directory";
  const panelId=state.view==="pausedOfferings"?"offeringsView":`${state.view}View`;
  document.querySelectorAll('.view-panel').forEach(p=>{
    const visible=p.id===panelId;
    p.classList.toggle('is-visible',visible);
    if(p.id==='offeringsView')p.hidden=!visible;
  });
  const active=state.view==="dossiers"?"fees":state.view==="sponsorPk"?"sponsorLeaderboard":state.view;
  document.querySelectorAll('.nav-item').forEach(n=>{n.classList.toggle('is-active',n.dataset.view===active);if(n.dataset.view===active)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});
  document.getElementById('viewTitle').textContent=state.view==='tracker'&&state.data?trackerTitle():(viewTitles[state.view]||'追瑞');
  document.getElementById('mobileViewTitle').textContent=active==="directory"?'项目总录':active==="fees"?'新股与费用':active==="pausedOfferings"?'发售搁置':active==="cornerstones"?'基石画像':active==="sponsorLeaderboard"?(state.view==="sponsorPk"?'保荐人擂台':'保荐人龙虎榜'):active==="precedents"?'交易与重组':'监管节奏';
  document.getElementById('listingStagePanel').style.display=state.view==='tracker'?'':'none';
  if(updateLocation){syncUrl(moved?'push':'replace',state.view==='dossiers'?previous:'');if(moved)window.scrollTo(0,0);}
  renderChrome();
  const token = ++activeViewNavToken;
  if (isDataReadyForView(state.view)) {
    renderSingleView(state.view, false);
    if (state.view === "dossiers" && state.dossierSection) {
      document.getElementById(state.dossierSection)?.scrollIntoView({ block: "start" });
    }
  } else {
    ensureDataForView(state.view).then(() => {
      if (token !== activeViewNavToken || state.view !== (viewTitles[view] ? view : "directory")) return;
      renderChrome();
      renderSingleView(state.view, true);
      if (state.view === "precedents" && state.transactionId) {
        document.getElementById("transactionDetailTitle")?.focus({ preventScroll: true });
      } else if (state.view === "cornerstones" && state.csId) {
        document.getElementById("csProfileTitle")?.focus({ preventScroll: true });
      } else if (state.view === "dossiers") {
        document.querySelector("#dossierReturn button")?.focus({ preventScroll: true });
      }
    });
  }
  window.dispatchEvent(new CustomEvent('yingsight:view',{detail:{view:state.view,firm:state.firm}}));
}

function renderChrome() {
  if (!state.data) {
    const sp = document.getElementById("sourcePill");
    if (sp) {
      sp.textContent = state.view === "precedents" && state.transactionData
        ? `精选交易 · ${state.transactionData.cases?.length || 0} 宗`
        : "";
    }
    const sm = document.getElementById("snapshotMeta");
    if (sm && state.transactionData?.asOf) {
      sm.textContent = `港交所公开披露资料 · 截至 ${state.transactionData.asOf}`;
    }
    return;
  }
  const meta = state.data.meta || {};
  const summary = state.data.summary || {};
  const coverage = summary.listingMarketCapCoverage;
  const coverageNote = document.getElementById("listingMarketCapCoverageNote");
  if (coverageNote) {
    const valid = [coverage?.total, coverage?.verified, coverage?.estimate, coverage?.excluded]
      .every(n => Number.isSafeInteger(n) && n >= 0)
      && coverage.verified + coverage.estimate + coverage.excluded === coverage.total;
    coverageNote.hidden = !valid;
    coverageNote.textContent = valid
      ? `上市市值覆盖 ${coverage.total} 家：已核实 ${coverage.verified} 家，估算 ${coverage.estimate} 家，未纳入 ${coverage.excluded} 家。 / Listing market caps: ${coverage.verified} verified, ${coverage.estimate} estimated, ${coverage.excluded} excluded (${coverage.total} total).`
      : "";
  }
  document.getElementById("sourcePill").textContent = state.view === "fees" ? feeCoverageLabel() : state.view === "dossiers" ? (state.dossierData ? `新股发行 · ${eligibleOfferingDossiers().length} 家` : "") : state.view === "directory" || state.view === "tracker" ? `${state.data.records.length} 家发行人` : `公开披露 · ${formatNumber(summary.trackedIssuers || state.data.records.length, "integer")} 家`;
  document.getElementById("dataMode").textContent =
    meta.sourceMode === "live_snapshot" ? "公开资料" : "限量样本";
  document.getElementById("snapshotMeta").textContent =
    meta.generatedAt
      ? `港交所及中国证监会公开资料 · 更新时间 ${meta.generatedAt.replace("T", " ").slice(0, 16)}（香港）`
      : meta.disclaimerZh || meta.marketCapNoteZh || "";
  if (state.view === "tracker") {
    document.getElementById("viewTitle").textContent = trackerTitle();
  }
  syncListingStageButtons();
  syncTrackerTableMode();
}

function emptyPayload(message) {
  return {
    meta: { labelZh: "加载失败", marketCapNoteZh: message },
    summary: {},
    records: []
  };
}

function applyStateFromUrl() {
  const p=new URLSearchParams(window.location.search);
  for(const k of trackedStateKeys) state[k]=defaults[k];
  for(const k of trackedStateKeys) if(p.has(k)) state[k]=["page","feePage","dirPage","csPage"].includes(k)?Math.max(1,Math.floor(Number(p.get(k))||1)):k==="cohortCollapsed"?p.get(k)==="true":p.get(k);
  const alias={ap:"directory",pace:"tracker",paused:"pausedOfferings",offerings:"pausedOfferings",sponsors:"sponsorLeaderboard",dossier:"dossiers",transactions:"precedents"};state.view=alias[state.view]||state.view;
  if(p.has("group"))state.feePhase={paused:"paused",priced:"listed",other:"other"}[p.get("group")]||state.feePhase;
  state.roundId=p.get("roundId")||p.get("dossierId")||"";state.dossierId=state.roundId;
  if(p.get("structure")==="AH")state.structure="a_h";
  if(p.has("exclude")&&!p.has("excludeTypes"))state.excludeTypes=p.get("exclude");
  if(p.has("focus"))state.feeRoundId=p.get("focus");
  if(p.has("compare"))state[state.view==="precedents"?"transactionCompare":"feeCompare"]=p.get("compare");
  if(state.view==="precedents"&&p.get("mode")==="compare")state.transactionMode="compare";
  if(p.has("from"))state[state.view==="fees"?"feeDateFrom":"dateFrom"]=p.get("from");
  if(p.has("to"))state[state.view==="fees"?"feeDateTo":"dateTo"]=p.get("to");
  if(state.cohortMetric==="receivedToNotice")state.cohortMetric="a1ToNotice";
  if(state.daySortField==="calendarDaysReceivedToNotice")state.daySortField="calendarDaysA1ToNotice";
  if(state.daySortField==="businessDaysReceivedToNotice")state.daySortField="businessDaysA1ToNotice";
  if(state.sortField==="calendarDaysReceivedToNotice")state.sortField="calendarDaysA1ToNotice";
  if(state.sortField==="businessDaysReceivedToNotice")state.sortField="businessDaysA1ToNotice";
  if((state.hkexStage==="applying"||state.hkexStage==="other")&&state.cohortMetric==="a1ToListing")state.cohortMetric="a1ToReceived";
}

function syncUrl(mode="replace", fromUrl="") {
  const p=new URLSearchParams(window.location.search);
  for(const k of trackedStateKeys){p.delete(k);const v=state[k];if(v!==defaults[k]&&v!==""&&v!==null&&v!==undefined)p.set(k,String(v));}
  p.set("view",({directory:"directory",tracker:"pace",pausedOfferings:"paused",cornerstones:"cornerstones",sponsorLeaderboard:"sponsors",dossiers:"dossier",precedents:"transactions"})[state.view]||state.view);
  if(state.view==="dossiers"){p.set("roundId",state.roundId||state.dossierId);p.delete("dossierId");}
  else {p.delete("roundId");p.delete("dossierId");}
  for(const k of ["group","focus","compare","mode","from","to"])p.delete(k);
  const next=window.location.pathname+"?"+p;
  const current=window.history.state||{};
  const inDetail=Boolean(state.view==="dossiers"||state.roundId||state.dossierId||state.transactionId||state.transactionMode==="compare"||state.csId||state.peek||state.firm);
  if(mode==="push")window.history.pushState({fromUrl:inDetail?fromUrl:"",scrollY:0,triggerSelector:p0LastTrigger},"",next);
  else window.history.replaceState({...current,fromUrl:inDetail?(current.fromUrl||""):"",scrollY:window.scrollY},"",next);
}

function syncControls() {
  const listed = state.hkexStage === "listed";
  if (listed && state.sortField === "aShareMarketCapAtA1RmbBn") state.sortField = "listingMarketCapHkdBn";
  if (!listed && state.sortField === "listingMarketCapHkdBn") state.sortField = "aShareMarketCapAtA1RmbBn";
  state.daySortField = fieldForDayMode(state.daySortField, state.dayCountMode);
  if (daySortFields.includes(state.sortField)) state.sortField = fieldForDayMode(state.sortField, state.dayCountMode);
  setDaySelectOptions();
  syncTrackerTableMode();
  document.getElementById("issuerSearch").value = state.query;
  document.getElementById("dateField").value = state.dateField;
  document.getElementById("dateFrom").value = state.dateFrom;
  document.getElementById("dateTo").value = state.dateTo;
  document.getElementById("structureFilter").value = state.structure;
  document.getElementById("industryFilter").value = state.industry;
  document.getElementById("sponsorFilter").value = state.sponsor;
  document.getElementById("marketCapMin").value = state.marketCapMin;
  document.getElementById("marketCapMax").value = state.marketCapMax;
  document.getElementById("sortField").value = daySortFields.includes(state.sortField) ? "__days__" : state.sortField;
  document.getElementById("daySortField").value = state.daySortField;
  document.querySelectorAll("[data-day-count-mode]").forEach((button) => {
    const active = button.dataset.dayCountMode === state.dayCountMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const dayModeHint = document.getElementById("dayModeHint");
  if (dayModeHint) dayModeHint.textContent = dayBasisNote();
  document.getElementById("sortDirection").textContent = state.sortDir === "asc" ? "升序" : "降序";
  document.getElementById("sortDirection").dataset.dir = state.sortDir;
  document.querySelectorAll(".segment").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.status === state.status);
  });
  syncListingStageButtons();
  syncSortHeaders();
}

function updateTracker(partial = {}, options = {}) {
  Object.assign(state, partial);
  if ((state.hkexStage === "applying" || state.hkexStage === "other") && state.cohortMetric === "a1ToListing") {
    state.cohortMetric = "a1ToReceived";
    state.cohort = "";
    if (dayMetricForField(state.daySortField) === "a1ToListing") state.daySortField = dayMetricField("a1ToReceived");
    if (dayMetricForField(state.sortField) === "a1ToListing") state.sortField = state.daySortField;
  }
  if (options.resetPage !== false) state.page = 1;
  if (!state.data) {
    syncUrl();
    return;
  }
  if (options.debounce) {
    renderInputLater();
    return;
  }
  syncControls();
  syncUrl();
  renderChrome();
  renderRows();
  if (document.getElementById("detailModal")?.classList.contains("is-open")) {
    renderDetail(state.data.records.find((item) => item.id === state.selectedId));
  }
}

function defaultSortDir(field) {
  return descendingDefaultSortFields.has(field) ? "desc" : "asc";
}

function syncSortHeaders() {
  document.querySelectorAll(".th-sort").forEach((button) => {
    const field = button.dataset.sortField === "__days__" ? state.daySortField : button.dataset.sortField;
    const active = field === state.sortField;
    button.classList.toggle("is-active", active);
    const th = button.closest("th");
    if (th) th.setAttribute("aria-sort", active ? (state.sortDir === "asc" ? "ascending" : "descending") : "none");
    const indicator = button.querySelector(".sort-indicator");
    if (indicator) indicator.textContent = active ? (state.sortDir === "asc" ? "↑" : "↓") : "";
  });
}

function updateSortField(field) {
  const nextField = field === "__days__" ? state.daySortField : field;
  const nextDir = state.sortField === nextField
    ? (state.sortDir === "asc" ? "desc" : "asc")
    : defaultSortDir(nextField);
  updateTracker({ sortField: nextField, sortDir: nextDir });
}

let ddkScriptPromise = null;
function ensureDealDiagramKit() {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.YingSightDealDiagramKit) return Promise.resolve(window.YingSightDealDiagramKit);
  if (ddkScriptPromise) return ddkScriptPromise;
  const tpl = document.getElementById("ddkScriptLoader");
  const tplScript = tpl?.content?.querySelector?.("script");
  const src = tplScript?.getAttribute("src") || "deal_diagram_kit.js";
  if (!document.head?.appendChild) return Promise.resolve(null);
  ddkScriptPromise = new Promise(resolve => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve(window.YingSightDealDiagramKit || null);
    s.onerror = () => {
      ddkScriptPromise = null;
      resolve(null);
    };
    document.head.appendChild(s);
  });
  return ddkScriptPromise;
}

const bundleFetchPromises = {
  tracker: null,
  feesRoster: null,
  dossiers: null,
  transactions: null,
};

async function readJsonUrl(url) {
  const early = typeof window !== "undefined" && window.__ysEarlyJson?.[url];
  if (early) {
    delete window.__ysEarlyJson[url];
    return early;
  }
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

function hydrateTrackerPayload(rawValue) {
  state.data = applyIssuerListingDecisions(applyVerifiedKuxinHearing(applyIssuerDisclosedRegulatoryFact(applyConfirmedIntroductionListing(applyPublishedListingFact(applyVerifiedReceiptCycles(rawValue))))));
  if (typeof window !== "undefined") window.__yingsightCsrcRecords = state.data.records || [];
  stageCountsCache = null;
  sponsorShortNameCache.clear();
  if (!["calendar", "business"].includes(state.dayCountMode)) state.dayCountMode = "calendar";
  if (state.sortField === "__days__") state.sortField = state.daySortField;
  state.daySortField = fieldForDayMode(state.daySortField, state.dayCountMode);
  if (daySortFields.includes(state.sortField)) {
    state.sortField = fieldForDayMode(state.sortField, state.dayCountMode);
    state.daySortField = state.sortField;
  }
  if (!state.selectedId) state.selectedId = state.data.records[0]?.id || null;
  populateFilters();
  populateDirectoryFilters();
  syncControls();
}

function ensureTrackerLoaded() {
  if (state.data) return Promise.resolve(state.data);
  if (bundleFetchPromises.tracker) return bundleFetchPromises.tracker;
  const read = readJsonUrl;
  bundleFetchPromises.tracker = read(DATA_URL)
    .then(val => {
      hydrateTrackerPayload(val);
      if (state.feeRosterData && typeof window !== "undefined") {
        window.dispatchEvent?.(new CustomEvent("yingsight:fees-ready"));
      }
      if (state.view === "precedents" && state.transactionId) {
        renderedViewSig.precedents = "";
        renderTransactions();
      }
      renderChrome();
      return state.data;
    })
    .catch(() => {
      state.data = emptyPayload(`无法读取 ${DATA_URL}，请检查本地 server。`);
      populateFilters();
      populateDirectoryFilters();
      syncControls();
      return state.data;
    });
  return bundleFetchPromises.tracker;
}
if (typeof window !== "undefined") {
  window.__yingsightEnsureTrackerRecords = () => ensureTrackerLoaded().then(d => d?.records || []);
}

function ensureFeesAndRosterLoaded() {
  if (state.feeData && state.feeRosterData) return Promise.resolve(true);
  if (bundleFetchPromises.feesRoster) return bundleFetchPromises.feesRoster;
  const read = readJsonUrl;
  bundleFetchPromises.feesRoster = Promise.allSettled([read(OFFERING_FEES_URL), read(FEE_ROSTER_URL)]).then(([fees, roster]) => {
    state.feeData = fees.status === "fulfilled" ? fees.value : null;
    state.feeRosterData = roster.status === "fulfilled" ? withSponsorRosterDisplay(roster.value) : null;
    if (state.data && typeof window !== "undefined") {
      window.dispatchEvent?.(new CustomEvent("yingsight:fees-ready"));
    }
    return true;
  });
  return bundleFetchPromises.feesRoster;
}

function ensureDossiersLoaded() {
  if (state.dossierData) return Promise.resolve(state.dossierData);
  if (bundleFetchPromises.dossiers) return bundleFetchPromises.dossiers;
  const read = readJsonUrl;
  bundleFetchPromises.dossiers = read(OFFERING_DOSSIERS_URL)
    .then(val => {
      state.dossierData = val;
      renderChrome();
      return val;
    })
    .catch(() => {
      state.dossierData = null;
      return null;
    });
  return bundleFetchPromises.dossiers;
}

function ensureTransactionsLoaded() {
  if (state.transactionData) return Promise.resolve(state.transactionData);
  if (bundleFetchPromises.transactions) return bundleFetchPromises.transactions;
  const read = readJsonUrl;
  bundleFetchPromises.transactions = read(TRANSACTION_CASES_URL)
    .then(val => {
      state.transactionData = val;
      if (typeof window !== "undefined") window.dispatchEvent?.(new CustomEvent("yingsight:fees-ready"));
      if (state.view === "directory" && state.data) {
        renderedViewSig.directory = "";
        renderDirectory();
      }
      return val;
    })
    .catch(() => {
      state.transactionData = null;
      return null;
    });
  return bundleFetchPromises.transactions;
}

function ensureAllCoreDataLoaded() {
  return Promise.all([
    ensureTrackerLoaded(),
    ensureFeesAndRosterLoaded(),
    ensureDossiersLoaded(),
    ensureTransactionsLoaded(),
  ]);
}

async function ensureDataForView(view) {
  if (view === "precedents") {
    await Promise.all([ensureTransactionsLoaded(), ensureDealDiagramKit()]);
    return;
  }
  if (view === "sponsorLeaderboard" || view === "sponsorPk") {
    if (typeof window !== "undefined" && typeof window.__yingsightLoadSponsorPayload === "function") {
      await window.__yingsightLoadSponsorPayload().catch(() => null);
    }
    return;
  }
  if (view === "directory" || view === "tracker") {
    await Promise.all([ensureTrackerLoaded(), ensureFeesAndRosterLoaded()]);
    return;
  }
  if (view === "pausedOfferings") {
    await Promise.all([ensureTrackerLoaded(), ensureFeesAndRosterLoaded()]);
    return;
  }
  if (view === "fees") {
    await Promise.all([ensureTrackerLoaded(), ensureFeesAndRosterLoaded(), ensureDossiersLoaded()]);
    return;
  }
  if (view === "cornerstones" || view === "dossiers") {
    await Promise.all([ensureTrackerLoaded(), ensureFeesAndRosterLoaded(), ensureDossiersLoaded()]);
    return;
  }
  await ensureAllCoreDataLoaded();
}

function scheduleIdleDataWarmup(initialView) {
  if (typeof window === "undefined") return;
  const runIdle = typeof window.requestIdleCallback === "function"
    ? fn => window.requestIdleCallback(fn, { timeout: 1200 })
    : fn => window.setTimeout(fn, 240);
  runIdle(() => {
    if (!state.transactionData) ensureTransactionsLoaded();
    if (!state.feeData || !state.feeRosterData) ensureFeesAndRosterLoaded();
    if (!state.data) ensureTrackerLoaded();
    if (!state.dossierData) ensureDossiersLoaded();
    if (initialView !== "precedents") {
      runIdle(() => {
        ensureDealDiagramKit();
      });
    }
  });
}

async function loadData(forceReload = false) {
  setLoading(true);
  if (forceReload) {
    state.data = null;
    state.feeData = null;
    state.feeRosterData = null;
    state.dossierData = null;
    state.transactionData = null;
    bundleFetchPromises.tracker = null;
    bundleFetchPromises.feesRoster = null;
    bundleFetchPromises.dossiers = null;
    bundleFetchPromises.transactions = null;
    sharedSponsorPayloadPromise = null;
    resetAllRenderedViewSigs();
  }
  const isAutomatedVm = typeof window === "undefined" || !window.requestAnimationFrame || String(window.location?.hostname || "").endsWith(".invalid");
  if (isAutomatedVm) {
    await ensureAllCoreDataLoaded();
    switchView(state.view, false);
    if (state.peek) openDetail(state.peek, false);
    setLoading(false);
    return;
  }
  const targetView = viewTitles[state.view] ? state.view : "directory";
  await ensureDataForView(targetView);
  if (state.peek && !state.data) await ensureTrackerLoaded();
  switchView(targetView, false);
  if (state.peek) openDetail(state.peek, false);
  window.requestAnimationFrame(() => setLoading(false));
  scheduleIdleDataWarmup(targetView);
}

function render() {
  resetAllRenderedViewSigs();
  renderChrome();
  if (state.data) {
    renderDirectory();
    renderRows();
    renderOfferings();
  }
  if (isCornerstonesReady()) {
    renderCornerstones();
    renderDossiers();
  }
  if (isOfferingFeesReady()) {
    renderFeeComparison();
  }
  if (state.transactionData) {
    renderTransactions();
  }
}

function activateTopNavView(rawView) {
  closeDetail(false);
  if (rawView === "precedents" || rawView === "transactions") {
    const inSub = Boolean(state.transactionId) || state.transactionMode === "compare";
    state.transactionId = "";
    state.transactionMode = "list";
    if (state.view === "precedents" && inSub) {
      renderTransactions();
      syncUrl("push", "");
      window.scrollTo(0, 0);
      return;
    }
  } else if (rawView === "cornerstones") {
    const inSub = Boolean(state.csId);
    state.csId = "";
    if (state.view === "cornerstones" && inSub) {
      renderCornerstones();
      syncUrl("push", "");
      window.scrollTo(0, 0);
      return;
    }
  } else if (rawView === "fees") {
    state.roundId = "";
    state.dossierId = "";
  } else if (rawView === "sponsorLeaderboard") {
    state.firm = "";
  }
  switchView(rawView);
}

document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
  button.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    activateTopNavView(button.dataset.view);
  });
});

document.querySelector(".brand-home")?.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  activateTopNavView("directory");
});

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    const nextStatus = button.dataset.status;
    const patch = { status: nextStatus };
    if (nextStatus === "notice_issued") {
      patch.cohortMetric = "a1ToNotice";
      patch.cohort = "";
      patch.daySortField = dayMetricField("a1ToNotice");
    } else if (["csrc_received", "waiting_received"].includes(nextStatus) && state.cohortMetric === "a1ToNotice") {
      patch.cohortMetric = "a1ToReceived";
      patch.cohort = "";
      patch.daySortField = dayMetricField("a1ToReceived");
    }
    updateTracker(patch);
  });
});

document.querySelectorAll("[data-hkex-stage]").forEach((button) => {
  button.addEventListener("click", () => updateTracker({ hkexStage: button.dataset.hkexStage }));
});

function debounce(fn, wait = 160) {
  let timer = null;
  return (...args) => {
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

// Capture input immediately; coalesce rendering per animation frame so hydration cannot erase a keystroke.
let trackerInputRaf = 0;
const renderInputLater = () => {
  if (typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") {
    updateTracker({}, { resetPage: false });
    return;
  }
  if (trackerInputRaf) window.cancelAnimationFrame(trackerInputRaf);
  trackerInputRaf = window.requestAnimationFrame(() => {
    trackerInputRaf = 0;
    updateTracker({}, { resetPage: false });
  });
};
for (const [id, key] of [["issuerSearch", "query"], ["marketCapMin", "marketCapMin"], ["marketCapMax", "marketCapMax"]]) {
  document.getElementById(id).addEventListener("input", event => updateTracker({ [key]: event.target.value }, { debounce: true }));
}

document.getElementById("dateField").addEventListener("change", (event) => {
  updateTracker({ dateField: event.target.value });
});

document.getElementById("dateFrom").addEventListener("change", (event) => {
  updateTracker({ dateFrom: event.target.value });
});

document.getElementById("dateTo").addEventListener("change", (event) => {
  updateTracker({ dateTo: event.target.value });
});

document.getElementById("structureFilter").addEventListener("change", (event) => {
  updateTracker({ structure: event.target.value });
});

document.getElementById("industryFilter").addEventListener("change", (event) => {
  updateTracker({ industry: event.target.value });
});

document.getElementById("sponsorFilter").addEventListener("change", (event) => {
  updateTracker({ sponsor: event.target.value });
});

document.getElementById("sortField").addEventListener("change", (event) => {
  const nextField = event.target.value === "__days__" ? state.daySortField : event.target.value;
  const patch = { sortField: nextField };
  if (daySortFields.includes(nextField)) patch.daySortField = nextField;
  updateTracker(patch);
});

document.getElementById("daySortField").addEventListener("change", (event) => {
  const nextField = event.target.value;
  const nextMetric = dayMetricForField(nextField);
  updateTracker({
    daySortField: nextField,
    sortField: nextField,
    sortDir: defaultSortDir(nextField),
    ...(nextMetric && ["a1ToReceived", "a1ToNotice", "a1ToListing"].includes(nextMetric) ? { cohortMetric: nextMetric, cohort: "" } : {})
  });
});

document.querySelectorAll("[data-day-count-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    const nextMode = button.dataset.dayCountMode;
    const nextDaySortField = fieldForDayMode(state.daySortField, nextMode);
    const nextSortField = daySortFields.includes(state.sortField)
      ? fieldForDayMode(state.sortField, nextMode)
      : state.sortField;
    updateTracker({
      dayCountMode: nextMode,
      daySortField: nextDaySortField,
      sortField: nextSortField
    });
  });
});

document.getElementById("sortDirection").addEventListener("click", () => {
  updateTracker({ sortDir: state.sortDir === "asc" ? "desc" : "asc" });
});

document.querySelectorAll(".th-sort").forEach((button) => {
  button.addEventListener("click", () => updateSortField(button.dataset.sortField));
});

const trackerRowsBody = document.getElementById("trackerRows");
trackerRowsBody.addEventListener("click", (event) => {
  const offering = event.target.closest("[data-offering-id]");
  if (offering) {
    const record = state.data.records.find(item => item.id === offering.dataset.offeringId);
    state.offeringQuery = currentOfferingNotice(record)?.stockCode || "";
    closeDetail();
    switchView("paused");
    return;
  }
  const row = event.target.closest("[data-record-id]");
  if (row) selectRecord(row.dataset.recordId, row);
});
trackerRowsBody.addEventListener("keydown", (event) => {
  if (event.target.closest("[data-offering-id]")) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  const row = event.target.closest("[data-record-id]");
  if (!row) return;
  event.preventDefault();
  selectRecord(row.dataset.recordId, row);
});

document.getElementById("trackerExcludeBar")?.addEventListener("click", (event) => {
  const clearBtn = event.target.closest("[data-exclude-clear]");
  if (clearBtn) {
    updateTracker({ excludeTypes: "" });
    return;
  }
  const chip = event.target.closest("[data-exclude-toggle]");
  if (!chip?.dataset?.excludeToggle) return;
  const key = chip.dataset.excludeToggle;
  const current = parseTrackerExcludes();
  const next = current.includes(key) ? current.filter((k) => k !== key) : [...current, key];
  updateTracker({ excludeTypes: next.join(",") });
});

document.getElementById("metricsGrid").addEventListener("click", (event) => {
  if (event.target.closest("[data-exclude-clear]")) {
    updateTracker({ excludeTypes: "" });
    return;
  }
  const paceStatusBtn = event.target.closest("[data-pace-filter-status]");
  if (paceStatusBtn?.dataset?.paceFilterStatus) {
    const s = paceStatusBtn.dataset.paceFilterStatus;
    updateTracker({ hkexStage: "applying", status: s === "all" ? "all" : (state.hkexStage === "applying" && publicStatusKey(state.status) === s ? "all" : s) });
    return;
  }
  const stageBtn = event.target.closest("[data-hkex-stage]");
  if (stageBtn) {
    updateTracker({ hkexStage: stageBtn.dataset.hkexStage });
    return;
  }
  const status = event.target.closest("[data-count-status]")?.dataset.countStatus;
  if (status) {
    updateTracker({status: publicStatusKey(state.status) === status ? "all" : status});
    return;
  }
  const button = event.target.closest("[data-record-id][data-sort-field]");
  if (!button) return;
  focusRecordInTable(button.dataset.recordId, button.dataset.sortField, button.dataset.sortDir, true, button);
});

document.getElementById("detailBackdrop").addEventListener("click", closeDetail);
document.getElementById("detailClose").addEventListener("click", closeDetail);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDetail();
  trapModalFocus(event);
});

document.getElementById("clearFilters").addEventListener("click", () => {
  p0Reset('tracker');
});

document.getElementById("refreshButton").addEventListener("click", loadData);

document.getElementById("offeringSearch").addEventListener("input", event => {
  state.offeringQuery = event.target.value;
  renderOfferings();
  syncUrl();
});
document.getElementById("clearOfferingSearch").addEventListener("click", () => {
  state.offeringQuery = "";
  renderOfferings();
  syncUrl();
  document.getElementById("offeringSearch").focus();
});
document.getElementById("returnToTracker")?.addEventListener("click", () => switchView("tracker"));
document.getElementById("offeringCards").addEventListener("click", event => {
  const button = event.target.closest("[data-offering-detail]");
  if (button) openDetail(button.dataset.offeringDetail);
});

document.getElementById("feeSearch").addEventListener("input", event => {
  state.feeQuery = event.target.value;
  state.feePage = 1;
  renderFeeComparison();
  syncUrl();
});
document.getElementById("clearFeeSearch").addEventListener("click", () => {
  state.feeQuery = "";
  state.feePage = 1;
  renderFeeComparison();
  syncUrl();
  document.getElementById("feeSearch").focus();
});
document.getElementById("feesView").addEventListener("click", handleFeeRosterClick);
document.getElementById("feesView").addEventListener("change", handleFeeRosterChange);
document.getElementById("feesView").addEventListener("mouseover", event => {
  const dot = event.target?.closest?.("[data-fee-dot-round]");
  if (dot) showFeeDotPopover(dot, false);
});
document.getElementById("feesView").addEventListener("mouseout", event => {
  const dot = event.target?.closest?.("[data-fee-dot-round]");
  if (dot && !dot.contains?.(event.relatedTarget)) hideFeeDotPopover(false);
});
document.getElementById("feesView").addEventListener("focusin", event => {
  const dot = event.target?.closest?.("[data-fee-dot-round]");
  if (dot) showFeeDotPopover(dot, false);
});
document.getElementById("feesView").addEventListener("focusout", event => {
  const dot = event.target?.closest?.("[data-fee-dot-round]");
  if (dot) hideFeeDotPopover(false);
});
document.getElementById("feesView").addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const dot = event.target.closest("[data-fee-dot-round]");
  if (dot?.dataset?.feeDotRound) { event.preventDefault(); openOfferingDossier(dot.dataset.feeDotRound); return; }
  const roleRow = event.target.closest("[data-fee-role]");
  if (roleRow?.dataset?.feeRole && roleRow.tagName !== "BUTTON") {
    event.preventDefault();
    const r = roleRow.dataset.feeRole;
    state.feeSponsorRole = r === "all" ? "all" : (state.feeSponsorRole === r ? "all" : r);
    state.feePage = 1;
    renderFeeComparison();
    syncUrl();
    return;
  }
  if (event.target.closest("button,a,input,select,summary")) return;
  const card = event.target.closest("tr[data-fee-round],article[data-fee-compare-round]");
  const roundId = card?.dataset?.feeRound || card?.dataset?.feeCompareRound;
  if (!roundId) return;
  event.preventDefault();
  const link = card.querySelector?.("[data-round-id]");
  link?.focus?.({ preventScroll: true });
  openOfferingDossier(roundId);
});

document.getElementById("dossierSearch").addEventListener("input", event => {
  state.dossierQuery = event.target.value;
  renderDossiers();
  syncUrl();
});
document.getElementById("clearDossierSearch").addEventListener("click", () => {
  state.dossierQuery = "";
  renderDossiers();
  syncUrl();
});
document.getElementById("dossierCards").addEventListener("click", event => {
  if (event.target.closest("[data-dossier-fee-comparison]")) {
    state.feePhase = "listed";
    state.feeRoundId = state.dossierId || eligibleOfferingDossiers()[0]?.roundId || "";
    switchView("fees");
  }
});

let p0LastTrigger='';
let p0FeeCompareExpanded=null;
function p0FeeCompareRows(all=eligibleFeeRoster()) {
 const eligible=new Map(all.filter(r=>r.route==='listed_offering').map(r=>[r.id,r]));
 return [...new Set(String(state.feeCompare||'').split(',').map(id=>id.trim()))].map(id=>eligible.get(id)).filter(Boolean).slice(0,4);
}
function p0FeeCompareButton(r) {
 if(state.feePhase!=='listed'||r.route!=='listed_offering')return '';
 const selected=p0FeeCompareRows(),active=selected.some(row=>row.id===r.id),limit=selected.length>=4&&!active;
 return `<button type="button" class="fee-compare-toggle" data-fee-compare-toggle="${escapeHtml(r.id)}" aria-pressed="${active}" aria-label="${active?'取消对比':'加入对比'} ${escapeHtml(r.name)} ${r.code}"${limit?' disabled':''}>${active?'已选':'＋对比'}</button>`;
}
function p0EffectiveSponsorFee(r) {
 if(r.sponsorFee)return {...r.sponsorFee,fallback:false};
 const rec=state.data?.records?.find(x=>x.id===r.issuerId);
 const ft=rec?.listingFeeTerms;
 const fb=ft?.fee||ft?.feeApprox;
 if(!fb||fb.value==null||!Number.isFinite(Number(fb.value))||!ft?.url||!(r.sources||[]).includes(ft.url)||r.route==='listed_offering'&&r.id!==`offering:${r.code}:${rec?.hkexProspectusDate}`)return null;
 const page=Array.isArray(fb.pages)&&fb.pages[0]?fb.pages[0]:null;
 const source=ft?.url?(page?`${ft.url}#page=${page}`:ft.url):'';
 const scopeLabel=r.institutions?.length===1?'独家':'招股书披露';
 return {
  currency:fb.currency,
  value:fb.value,
  approximate:Boolean(ft?.feeApprox&&!ft?.fee),
  scope:r.institutions?.length===1?'sole_sponsor':'disclosed',
  scopeLabel,
  source,
  fallback:true
 };
}
function p0SponsorFeeHtml(r, asLink = false) {
 const sp=p0EffectiveSponsorFee(r),scope={sole_sponsor:'独家',engagement:'整单',per_sponsor:'每家',joint_aggregate:'联席合计',disclosed:'招股书披露'};
 if(!sp)return p0Missing(r.feeStates?.sponsor);
 const rawM=`${sp.approximate?'约 ':''}${sp.currency} ${feeRosterMillion(sp.value)}m`;
 const cn=formatChineseUnitAmount(sp.value,sp.currency,Boolean(sp.approximate));
 const title=`${sp.approximate?'约 ':''}${sp.currency} ${offeringNumber(Number(sp.value))} · ${rawM}`;
 const srcAttr=sp.source?` data-source="${escapeHtml(sp.source)}"`:'';
 const inner=asLink&&sp.source?feeRosterSource(sp.source,cn):escapeHtml(cn);
 return `<span class="sponsor-fee-val" title="${escapeHtml(title)}"${srcAttr}>${inner}</span><small>${escapeHtml(sp.scopeLabel||scope[sp.scope]||'')}</small>`;
}
function p0RenderFeeCompareSelection(all) {
 const root=document.getElementById('feeSelection');if(!root)return;
 const previous=root.querySelector('details[data-fee-compare-details]');
 if(previous?.tagName==='DETAILS')p0FeeCompareExpanded=previous.open;
 const selected=p0FeeCompareRows(all);
 if(state.feeRosterData?.schemaVersion===3&&Array.isArray(state.data?.records))state.feeCompare=selected.map(r=>r.id).join(',');
 if(state.feePhase!=='listed'||!selected.length){root.innerHTML='';return;}
 const count=selected.length,basis=state.shoeBasis==='actual'?'绿鞋后实际额':'绿鞋前最终额';
 const open=p0FeeCompareExpanded??!window.matchMedia?.('(max-width:767px)').matches;
 const columns=selected.map(r=>{
  const amount=p0FeeAmount(r,state.shoeBasis),gross=feeRosterGross(r),source=r[state.shoeBasis]?.gross?.sources?.[0];
  const grossLink=source?.url?source.url+(source.page?'#page='+source.page:''):'';
  const sp=p0EffectiveSponsorFee(r);
  const linkMap=new Map();
  const addLink=(url,label)=>{if(!url)return;linkMap.set(url,linkMap.has(url)?linkMap.get(url)+'/'+label:label);};
  addLink(grossLink,'规模');
  addLink(r.commissionSource,'佣金');
  addLink(r.discretionarySource,'酌情');
  addLink(sp?.source,'保荐费');
  const sources=[...linkMap].map(([url,label])=>feeRosterSource(url,feeRosterSourceLabel(url,label))).join(' · ');
  return `<article class="fee-compare-column" data-fee-compare-round="${escapeHtml(r.id)}" tabindex="0" role="button"><header><a href="${escapeHtml(p0DossierUrl(r.id))}" data-round-id="${escapeHtml(r.id)}"><strong>${escapeHtml(r.name)}</strong><span>${r.code} · ${r.listingDate}</span></a></header><dl><div><dt>规模 (HKD 百万)</dt><dd class="col-num"${amount===null?'':` title="HKD ${offeringNumber(amount,2)}"`}>${escapeHtml(gross)}</dd></div><div><dt>固定佣金</dt><dd class="col-num">${p0FeeRate(r,'fixed')}</dd></div><div><dt>酌情上限</dt><dd class="col-num">${p0FeeRate(r,'extra')}</dd></div><div><dt>保荐费 (原币)</dt><dd class="col-num">${p0SponsorFeeHtml(r,false)}</dd></div></dl><footer>${sources}</footer></article>`;
 }).join('');
 root.innerHTML=`<section class="fee-compare" aria-label="发售费用对比"><div class="fee-compare-bar"><span role="status" aria-live="polite">已选 ${count}/4${count===1?' · 再选 1 宗开始对比':count===4?' · 已达上限':''}</span><div class="fee-compare-picks">${selected.map(r=>`<button type="button" data-fee-compare-remove="${escapeHtml(r.id)}" aria-label="移除 ${escapeHtml(r.name)} ${r.code}" title="${escapeHtml(r.name)}">${escapeHtml(r.name)} (${r.code}) ×</button>`).join('')}</div><button type="button" class="fee-compare-clear" data-fee-compare-clear>清空</button></div>${count>=2?`<details data-fee-compare-details${open?' open':''}><summary>并排对比条款 <span>${basis}</span></summary><div class="fee-compare-grid" style="--fee-compare-columns:${count}">${columns}</div></details>`:''}</section>`;
}
function p0HandleFeeCompareClick(el) {
 const toggle=el.dataset.feeCompareToggle,remove=el.dataset.feeCompareRemove,clear=el.hasAttribute('data-fee-compare-clear');
 if(!toggle&&!remove&&!clear)return false;
 if(state.feePhase!=='listed')return true;
 const selected=p0FeeCompareRows(),id=toggle||remove;
 if(clear){state.feeCompare='';p0FeeCompareExpanded=null;}
 else if(remove)state.feeCompare=selected.filter(r=>r.id!==remove).map(r=>r.id).join(',');
 else {
  const row=eligibleFeeRoster().find(r=>r.id===toggle&&r.route==='listed_offering');if(!row)return true;
  const active=selected.some(r=>r.id===toggle);if(!active&&selected.length>=4)return true;
  state.feeCompare=(active?selected.filter(r=>r.id!==toggle):[...selected,row]).map(r=>r.id).join(',');
 }
 renderFeeComparison();syncUrl();
 const focus=clear?document.getElementById('feeSearch'):document.querySelector(`#feeComparison [data-fee-compare-toggle="${CSS.escape(id)}"]`)||document.querySelector('#feeSelection [data-fee-compare-remove]')||document.getElementById('feeSearch');
 focus?.focus({preventScroll:true});return true;
}

function p0CanonicalLocationView(){const v=new URLSearchParams(location.search).get('view')||'directory';return({ap:'directory',directory:'directory',pace:'tracker',paused:'pausedOfferings',cornerstones:'cornerstones',sponsors:'sponsorLeaderboard',dossier:'dossiers',offerings:'pausedOfferings',transactions:'precedents'})[v]||v;}
function p0SaveLocation(el=document.activeElement){p0LastTrigger=el?.dataset?.txOpen?('#'+(el.dataset.txOrigin==='comparison'?'transactionComparison':'transactionCards')+' [data-tx-open="'+CSS.escape(el.dataset.txOpen)+'"]'):el?.dataset?.compareTransaction?('#transactionCards [data-compare-transaction="'+CSS.escape(el.dataset.compareTransaction)+'"]'):el?.dataset?.dirRecordId?`#directoryRows [data-dir-record-id="${CSS.escape(el.dataset.dirRecordId)}"]`:el?.dataset?.csId?`#cornerstoneListWrap [data-cs-id="${CSS.escape(el.dataset.csId)}"]`:el?.dataset?.recordId&&el.closest?.('#trackerRows')?`#trackerRows [data-record-id="${CSS.escape(el.dataset.recordId)}"]`:el?.dataset?.roundId?`${el.closest?.('#feeSelection')?'#feeSelection ':el.closest?.('#feeComparison')?'#feeComparison ':''}[data-round-id="${CSS.escape(el.dataset.roundId)}"]`:el?.id?`#${CSS.escape(el.id)}`:el?.dataset?.recordId?`[data-record-id="${CSS.escape(el.dataset.recordId)}"]`:'';history.replaceState({...history.state,scrollY:window.scrollY,triggerSelector:p0LastTrigger},'',location.href);}
function p0DossierUrl(roundId){const p=new URLSearchParams(location.search);for(const k of trackedStateKeys){p.delete(k);const v=state[k];if(v!==defaults[k]&&v!==''&&v!==null&&v!==undefined)p.set(k,String(v));}for(const k of ['group','focus','compare','from','to'])p.delete(k);p.set('view','dossier');p.set('roundId',roundId);p.delete('dossierId');return location.pathname+'?'+p;}
function p0FeeAmount(row,basis='offered'){if(row.route==='paused_offer'||row.route==='bookbuilding')return null;const v=row[basis]?.gross?.value;return v==null?null:Number(v);}
function p0SizeRange(c){if(c.min!==''&&c.min!=null||c.max!==''&&c.max!=null)return[c.min===''||c.min==null?null:Number(c.min)*1e6,c.max===''||c.max==null?null:Number(c.max)*1e6];return({'600_900':[600e6,900e6],under500:[null,500e6],over2000:[2000e6,null]})[c.sizeBand]||[null,null];}
function p0ActualLabel(r){return r.actualStatus==='stabilising'?'稳定期中':'尚未核实';}
function p0ShoeLabel(r){return({full_exercised:'绿鞋全额行使',partially_exercised:'绿鞋部分行使',not_exercised:'绿鞋未行使',no_option:'无绿鞋权',full:'绿鞋全额行使',partial:'绿鞋部分行使',exercised:'绿鞋已行使'})[r.shoe?.value]||(r.actualStatus==='stabilising'?'稳定期中':'');}
function p0Missing(status){return `<span class="data-missing">${status==='undisclosed'?'未披露':status==='conditional'?'条件费率*':'待核实'}</span>`;}
function p0FeeRate(r,key){const value=r[{fixed:'fixedBps',extra:'maximumExtraBps',upper:'upperBps'}[key]];if(value==null)return p0Missing(r.feeStates?.[key]);return key==='extra'&&value===0?'无 (0.00%)':feePercent(value);}
function p0Quantile(values,p){if(!values.length)return null;const a=[...values].sort((a,b)=>a-b),i=(a.length-1)*p,l=Math.floor(i);return a[l]+(a[Math.ceil(i)]-a[l])*(i-l);}
function p0FeeSummary(rows){
 const basis=state.shoeBasis||'offered';
 const st=p0EffectiveCommissionStats(rows,basis);
 if(state.feePhase==='bookbuilding'){
  const lowSum=rows.reduce((s,r)=>s+Number(r.gross?.lowHkd||0),0);
  const highSum=rows.reduce((s,r)=>s+Number(r.gross?.highHkd||0),0);
  return `<span class="summary-kicker">招股中与待挂牌</span><span class="summary-stat">拟募区间合计 <b>HKD ${offeringNumber(lowSum/1e8,2)}–${offeringNumber(highSum/1e8,2)}亿</b><small>n=${rows.length}</small></span><span class="summary-stat">有效固定佣金 <b>${st.effectiveFixedBps!==null?feePercent(st.effectiveFixedBps):'—'}</b><small>按上限加权</small></span><span class="summary-stat">有效合计上限 <b>${st.effectiveUpperBps!==null?feePercent(st.effectiveUpperBps):'—'}</b></span>`;
 }
 if(state.feePhase==='paused'){
  return `<span class="summary-kicker">搁置样本有效费率</span><span class="summary-stat" title="按拟募上限总额加权">有效固定佣金 <b>${st.effectiveFixedBps!==null?feePercent(st.effectiveFixedBps):'—'}</b><small>n=${st.fixedN}</small></span><span class="summary-stat" title="按拟募上限总额加权">有效酌情上限 <b>${st.effectiveExtraBps!==null?feePercent(st.effectiveExtraBps):'—'}</b><small>n=${st.extraN}</small></span><span class="summary-stat" title="按拟募上限总额加权">有效合计上限 <b>${st.effectiveUpperBps!==null?feePercent(st.effectiveUpperBps):'—'}</b><small>n=${st.upperN}</small></span>`;
 }
 return `<span class="summary-kicker">合计与有效佣金率</span><span class="summary-stat" title="当前筛选样本总发行规模">总发行规模 <b>${st.grossN?escapeHtml(formatChineseUnitAmount(st.totalGross,'HKD')):'—'}</b><small>n=${st.grossN}</small></span><span class="summary-stat" title="当前筛选样本预估固定承销佣金总和">总固定佣金 <b>${st.fixedN?escapeHtml(formatChineseUnitAmount(st.fixedComm,'HKD')):'—'}</b><small>n=${st.fixedN}</small></span><span class="summary-stat" title="有效固定佣金率 = 所有项目固定佣金总和 ÷ 对应发行规模总和">有效固定佣金率 <b>${st.effectiveFixedBps!==null?feePercent(st.effectiveFixedBps):'—'}</b><small>Σ佣金/Σ规模</small></span><span class="summary-stat" title="有效合计上限费率 = 所有项目最高总佣金总和 ÷ 对应发行规模总和">有效合计上限 <b>${st.effectiveUpperBps!==null?feePercent(st.effectiveUpperBps):'—'}</b>${st.effectiveExtraBps!==null?`<small>含酌情 ${feePercent(st.effectiveExtraBps)}</small>`:`<small>n=${st.upperN}</small>`}</span>`;
}
function p0EmptyFilterChipText(key, val) {
 if (key === 'feeSponsorRole') return feeSponsorRoleLabel(val);
 if (key === 'feeInstitution') return feeInstitutionLabel(val) || val;
 if (key === 'excludeTypes') return '排除：' + parseTrackerExcludes(val).map(k => TRACKER_EXCLUDE_OPTIONS.find(o => o.key === k)?.label || k).join(' / ');
 return val;
}
function p0EmptyState(view,count){const fields=view==='fees'?['feeQuery','feeIndustry','feeInstitution','feeSponsorRole','feeCurrency','feeMin','feeMax','sizeBand','feeType','feeDateFrom','feeDateTo']:['query','structure','excludeTypes','industry','sponsor','status','dateFrom','dateTo','cohort'];const chips=fields.filter(k=>state[k]!==defaults[k]&&state[k]!==''&&state[k]!=null).map(k=>`<button type="button" data-clear-filter="${k}" data-filter-view="${view}">${escapeHtml(p0EmptyFilterChipText(k,state[k]))} ×</button>`).join('');return `<div class="empty-state-row"><p>未找到匹配当前筛选条件的项目</p><div>${chips}</div><button type="button" data-reset-view="${view}">清除全部筛选，恢复全量${count?` (${count})`:''}</button></div>`;}
function p0Reset(view){
 const keys=view==='fees'?['feeQuery','feeIndustry','feeInstitution','feeSponsorRole','feeEconMetric','feeEconSplit','feeCurrency','feeMin','feeMax','sizeBand','feeType','feeDateFrom','feeDateTo','feeSort','feeSortDir','feePage']:view==='directory'?['dirQuery','dirStage','dirType','dirIndustry','dirSponsor','dirDocStatus','dirSort','dirSortDir','dirPage']:['query','structure','excludeTypes','industry','sponsor','status','dateFrom','dateTo','dateField','marketCapMin','marketCapMax','cohort','page','sortField','sortDir','daySortField'];
 for(const key of keys)state[key]=defaults[key];
 if(view==='fees')renderFeeComparison();
 else if(view==='directory')renderDirectory();
 else{syncControls();renderRows();}
 syncUrl();
 document.getElementById(view==='fees'?'feeSearch':view==='directory'?'dirSearch':'issuerSearch')?.focus();
}
function p0FromUrlInfo(){
 const raw=history.state?.fromUrl;if(!raw)return null;
 try{
  const u=new URL(raw,location.href),p=u.searchParams,rawView=p.get('view')||'directory';
  const view=({ap:'directory',directory:'directory',pace:'tracker',paused:'pausedOfferings',cornerstones:'cornerstones',sponsors:'sponsorLeaderboard',dossier:'dossiers',offerings:'pausedOfferings',transactions:'precedents'})[rawView]||rawView;
  return {raw,params:p,view};
 }catch{return null;}
}
function p0Return(){
 const info=p0FromUrlInfo();
 if(info&&info.view!=='dossiers'){history.back();return;}
 const round=state.roundId||state.dossierId,row=findAnyOfferingRound(round);
 state.roundId='';state.dossierId='';
 if(row?.route==='bookbuilding'){state.feePhase='bookbuilding';switchView('fees');return;}
 switchView(row?.route==='paused_offer'?'pausedOfferings':'fees');
}
function restoreFromUrl(){
 closeDetail(false);
 applyStateFromUrl();
 if(state.data)syncControls();
 switchView(state.view,false);
 if(state.peek)openDetail(state.peek,false);
 const y=history.state?.scrollY||0,selector=history.state?.triggerSelector;
 window.scrollTo(0,y);
 requestAnimationFrame(()=>{
  window.scrollTo(0,y);
  if(selector)document.querySelector(selector)?.focus({preventScroll:true});
 });
}
function initP0(){
 window.addEventListener('popstate',restoreFromUrl);
 document.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.dataset.resetView)p0Reset(el.dataset.resetView);
  if(el.dataset.clearFilter){
   state[el.dataset.clearFilter]=defaults[el.dataset.clearFilter];
   if(el.dataset.clearFilter==='feeInstitution'&&['joint_lead','joint_co'].includes(state.feeSponsorRole))state.feeSponsorRole='all';
   if(el.dataset.filterView==='fees'){state.feePage=1;renderFeeComparison();}
   else if(el.dataset.filterView==='directory')renderDirectory();
   else{syncControls();renderRows();}
   syncUrl();
  }
  if(el.hasAttribute('data-return-context'))p0Return();
 });
 initVisitCounter();
}
function p0RegulatoryTimeline(issuerOrId, options = {}) {
 const r = issuerOrId && typeof issuerOrId === "object"
  ? issuerOrId
  : state.data?.records?.find(x => x.id === issuerOrId);
 if (!r) return "";
 const notice = currentOfferingNotice(r);
 const firstRec = r.csrcFirstReceivedDate || r.csrcReceivedDate;
 const rawItems = [
  ["首轮 A1", r.a1Date, "a1"],
  ["证监会接收", firstRec, "received"],
  ["当前 A1", r.currentA1Date && r.currentA1Date !== r.a1Date ? r.currentA1Date : null, "a1_renew"],
  ["当前接收", r.csrcCurrentReceivedDate && r.csrcCurrentReceivedDate !== firstRec ? r.csrcCurrentReceivedDate : null, "received"],
  ["备案通知", r.noticeDate, "notice"],
  ...(notice
   ? [
      ["招股章程", notice.research?.date || null, "prospectus"],
      [offeringNoticeLabels(notice)[0] || "发售搁置", notice.date || null, "paused"],
      ...(RELAUNCH_COMPARISONS[notice.stockCode] ? [["重启招股", RELAUNCH_COMPARISONS[notice.stockCode].round2.prospectusDate, "prospectus"]] : [])
     ]
   : [
      ...(liveBookbuildingOffers().filter(b => b.issuerId === r.id).map(b => ["刊发招股书", b.prospectusDate, "prospectus"])),
      ...(r.specialListingRoute === "rto" && r.transactionCompletionDate ? [["RTO 交割完成", r.transactionCompletionDate, "listed"]] : [["挂牌", r.hkexListingDate, "listed"]])
     ])
 ]
  .filter(([, d]) => d && /^\d{4}-\d{2}-\d{2}$/.test(String(d)))
  .map(([name, date, kind]) => ({ name, date: String(date), kind, proposed: false }))
  .sort((a, b) => a.date.localeCompare(b.date));

 const merged = [];
 for (const item of rawItems) {
  const prev = merged.at(-1);
  if (prev && prev.date === item.date) {
   if (!prev.name.includes(item.name)) prev.name += ` / ${item.name}`;
   prev.kind = item.kind;
  } else {
   merged.push({ ...item });
  }
 }

 const asOf = state.data?.meta?.generatedAt?.slice(0, 10) || P0_WAITING.asOf;
 if (
  options.includeLiveTail &&
  merged.length >= 1 &&
  hkexListingStage(r) === "applying" &&
  r.hkexApplicationStatusGroup === "active" &&
  !notice &&
  asOf &&
  /^\d{4}-\d{2}-\d{2}$/.test(asOf) &&
  asOf > merged.at(-1).date
 ) {
  merged.push({ name: "在审至今", date: asOf, kind: "live_wait", proposed: true });
 }

 if (!merged.length) return "";
 if (merged.length === 1) {
  const m = merged[0];
  return `<div class="prop-timeline is-single"><div class="prop-timeline-head"><span class="prop-timeline-title">关键节点</span><span class="prop-timeline-span col-num"><strong>${escapeHtml(m.name)}</strong> · ${m.date}</span></div></div>`;
 }

 const parseUtc = iso => Date.parse(`${iso}T00:00:00Z`);
 const t0 = parseUtc(merged[0].date);
 const tEnd = parseUtc(merged.at(-1).date);
 const totalDays = Math.max(1, Math.round((tEnd - t0) / 864e5));

 const W = 860, H = 132, padL = 64, padR = 64, trackY = 66, trackW = W - padL - padR;
 const nodes = merged.map((m, i) => {
  const ms = parseUtc(m.date);
  const daysFromStart = Math.round((ms - t0) / 864e5);
  const deltaDays = i === 0 ? 0 : Math.round((ms - parseUtc(merged[i - 1].date)) / 864e5);
  const dotX = padL + (daysFromStart / totalDays) * trackW;
  const lane = i % 2 === 0 ? "top" : "bottom";
  return { ...m, i, daysFromStart, deltaDays, dotX, labelX: dotX, lane };
 });

 // Relax labelX within each lane separately so close dates never collide while dots stay 100% proportionate
 const minGap = 132, minX = 56, maxX = W - 56;
 for (const laneName of ["top", "bottom"]) {
  const ln = nodes.filter(n => n.lane === laneName);
  if (!ln.length) continue;
  for (const n of ln) n.labelX = Math.min(maxX, Math.max(minX, n.dotX));
  for (let j = 1; j < ln.length; j++) {
   if (ln[j].labelX - ln[j - 1].labelX < minGap) ln[j].labelX = ln[j - 1].labelX + minGap;
  }
  if (ln.at(-1).labelX > maxX) ln.at(-1).labelX = maxX;
  for (let j = ln.length - 2; j >= 0; j--) {
   if (ln[j + 1].labelX - ln[j].labelX < minGap) ln[j].labelX = ln[j + 1].labelX - minGap;
  }
  for (const n of ln) n.labelX = Math.min(maxX, Math.max(minX, n.labelX));
 }

 const segsSvg = [];
 const inlineBadgesSvg = [];
 for (let i = 1; i < nodes.length; i++) {
  const prev = nodes[i - 1], curr = nodes[i];
  const segW = curr.dotX - prev.dotX;
  const segCls = curr.proposed
   ? "is-wait"
   : curr.kind === "paused"
    ? "is-paused"
    : curr.kind === "listed"
     ? "is-listed"
     : curr.kind === "a1_renew"
      ? "is-renew"
      : "is-core";
  segsSvg.push(`<line class="ptl-seg ${segCls}" x1="${prev.dotX.toFixed(1)}" y1="${trackY}" x2="${curr.dotX.toFixed(1)}" y2="${trackY}" />`);
  if (segW >= 54) {
   curr.hasInlineDelta = true;
   const midX = (prev.dotX + curr.dotX) / 2;
   const txt = `+${curr.deltaDays}d`;
   const pillW = Math.max(36, txt.length * 6.8 + 10);
   inlineBadgesSvg.push(`<g class="ptl-delta-pill ${segCls}"><rect x="${(midX - pillW / 2).toFixed(1)}" y="${(trackY - 8.5).toFixed(1)}" width="${pillW.toFixed(1)}" height="17" rx="8.5" /><text x="${midX.toFixed(1)}" y="${(trackY + 3.5).toFixed(1)}" text-anchor="middle">${txt}</text></g>`);
  } else {
   curr.hasInlineDelta = false;
  }
 }

 const nodesSvg = nodes.map(n => {
  const isTop = n.lane === "top";
  const stemY1 = isTop ? trackY - 7 : trackY + 7;
  const kneeY = isTop ? trackY - 15 : trackY + 15;
  const stemY2 = isTop ? trackY - 24 : trackY + 24;
  const titleY = isTop ? 22 : 103;
  const dateY = isTop ? 37 : 118;
  const shortDelta = n.i > 0 && !n.hasInlineDelta ? ` (+${n.deltaDays}d)` : "";
  const tip = `${n.name}：${n.date}${n.i > 0 ? `（距上一节点 ${n.deltaDays} 天，距起点 ${n.daysFromStart} 天）` : "（起点）"}`;
  return `<g class="ptl-node is-${n.kind}">
   <title>${escapeHtml(tip)}</title>
   <polyline class="ptl-stem" points="${n.dotX.toFixed(1)},${stemY1} ${n.dotX.toFixed(1)},${kneeY} ${n.labelX.toFixed(1)},${stemY2}" fill="none" />
   ${n.kind === "listed" || n.kind === "paused" ? `<circle class="ptl-halo is-${n.kind}" cx="${n.dotX.toFixed(1)}" cy="${trackY}" r="9" />` : ""}
   <circle class="ptl-dot is-${n.kind}" cx="${n.dotX.toFixed(1)}" cy="${trackY}" r="5.5" />
   <text class="ptl-title" x="${n.labelX.toFixed(1)}" y="${titleY}" text-anchor="middle">${escapeHtml(n.name)}${shortDelta ? `<tspan class="ptl-inline-delta">${escapeHtml(shortDelta)}</tspan>` : ""}</text>
   <text class="ptl-date" x="${n.labelX.toFixed(1)}" y="${dateY}" text-anchor="middle">${n.date}</text>
  </g>`;
 }).join("");

 const maxDelta = Math.max(1, ...nodes.slice(1).map(n => n.deltaDays));
 const mobileItemsHtml = nodes.map((n, i) => {
  const segH = i === 0 ? 0 : Math.round(18 + (n.deltaDays / maxDelta) * 52);
  const segCls = n.proposed ? "is-wait" : n.kind === "paused" ? "is-paused" : n.kind === "listed" ? "is-listed" : n.kind === "a1_renew" ? "is-renew" : "is-core";
  return `<li class="ptl-m-step is-${n.kind}">
   ${i > 0 ? `<div class="ptl-m-connector ${segCls}" style="height:${segH}px"><span>+${n.deltaDays}d</span></div>` : ""}
   <div class="ptl-m-row"><i class="ptl-m-dot is-${n.kind}" aria-hidden="true"></i><b>${escapeHtml(n.name)}</b><time>${n.date}</time>${i > 0 ? `<em class="col-num">累计 ${n.daysFromStart}d</em>` : `<em class="col-num">起点</em>`}</div>
  </li>`;
 }).join("");

 const endLabel = merged.at(-1).proposed ? "在审累计" : `${merged[0].name} → ${merged.at(-1).name}`;
 return `<div class="prop-timeline${options.compactHeader ? " is-modal-banner" : ""}" role="group" aria-label="监管申报与挂牌时间线">
  <div class="prop-timeline-head">
   <span class="prop-timeline-title">${options.compactHeader ? "申报与挂牌里程碑" : `${nodes.length} 个披露节点`}</span>
   <span class="prop-timeline-span col-num">${escapeHtml(endLabel)} · <strong>${totalDays} 天</strong> <small>（${merged[0].date} → ${merged.at(-1).date}）</small></span>
  </div>
  <svg class="prop-timeline-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(nodes.map(n => `${n.name} ${n.date}`).join(" → "))}">
   <line class="ptl-rail-bg" x1="${padL}" y1="${trackY}" x2="${W - padR}" y2="${trackY}" />
   ${segsSvg.join("")}
   ${inlineBadgesSvg.join("")}
   ${nodesSvg}
  </svg>
  <ol class="deal-timeline prop-timeline-mobile">${mobileItemsHtml}</ol>
 </div>`;
}
function p0PausedWindowBar(f){
 const m=f?.market;if(!m)return '';
 const chg=Number(m.changePercent),chgStr=`${chg>0?'+':''}${offeringNumber(chg,2)}%`;
 return `<div class="paused-window-bar" aria-label="发行窗口与认购披露">
  <div><span>公告日恒指 (${escapeHtml(m.date)})</span><strong class="col-num">${offeringNumber(m.hsiClose,0)} <em class="${chg>0?'is-up':chg<0?'is-down':''}">${chgStr}</em></strong></div>
  <div><span>港股主板成交</span><strong class="col-num">HKD ${offeringNumber(m.turnoverHkd/1e8,0)}亿</strong></div>
  <div><span>前 7 日新挂牌</span><strong class="col-num">${m.listedLast7Days} 宗</strong></div>
  <div><span>${f.publicSubscription?'公开发售认购披露':'公告措辞'}</span><strong>${f.publicSubscription?`<span class="paused-sub-pill">${escapeHtml(f.publicSubscription)}</span>`:escapeHtml(f.announcementWording||'现时市况')}</strong></div>
 </div>`;
}
function p0DossierDisclosures(d){
 const o=d.offer,fl=d.float,states=d.disclosureStates;
 const fact=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`;
 const shares=n=>n==null?'—':`${offeringNumber(n)} 股`;
 const count=n=>n==null?'—':`${offeringNumber(n,2)} 倍`;
 const money=n=>n==null?'—':`HKD ${feeRosterMillion(n)} 百万`;
 const csState=states.cornerstones.state;
 const csHtml=csState==='confirmed_zero'?'<p>无基石投资者</p>':csState==='unknown'?'<p>基石资料待核</p>':`<div class="deal-allocation-list">${d.cornerstones.map((c,i)=>`<div><button type="button" class="cs-inline-jump" data-open-cornerstone="cs:${d.code}-cs-${i}">${escapeHtml(c.name)} <small>画像 →</small></button><strong class="col-num">${shares(c.shares)}</strong>${feeRosterSource(c.source,'原件 ↗')}</div>`).join('')}</div>`;
 const allocations=fl.deductions.filter(x=>x.kind!=='cornerstone');
 const details=allocations.length?`<details class="deal-light-detail"><summary>${fl.accounts.length && fl.accounts.every(a=>a.investmentRole==="international_placing") ? "国际配售 · 获同意承配人" : "其他已披露获配"} · ${allocations.length}</summary>${allocations.map(x=>`<p>${escapeHtml(x.name)} · ${shares(x.shares)} ${feeRosterSource(x.source,'原件 ↗')}</p>`).join('')}${fl.accounts.map(a=>`<article><h4>${escapeHtml(a.displayName)} · ${escapeHtml(a.structure||'')}</h4><p>法律获配：${escapeHtml(a.legalHolder)}${a.manager?' · 管理人：'+escapeHtml(a.manager):''}</p>${a.fund||a.economicParty?`<p>${a.fund?'账户：'+escapeHtml(a.fund):''}${a.fund&&a.economicParty?' · ':''}${a.economicParty?'经济敞口：'+escapeHtml(a.economicParty):''}</p>`:''}${[a.ownershipFact,a.fundingFact,a.rightsFact].filter(Boolean).map(t=>`<p>${escapeHtml(t)}</p>`).join('')}${feeRosterSource(a.source,'账户原件 ↗')}${a.structureSource?feeRosterSource(a.structureSource,'结构原件 ↗'):''}</article>`).join('')}</details>`:'';
 const execution=d.execution.length?`<section class="deal-section" id="execution"><details class="deal-light-detail"><summary>执行参考 · ${d.execution.length} 项</summary>${d.execution.map(x=>`<article class="deal-execution"><div class="deal-exec-head"><h4>${escapeHtml(x.title)}</h4><button type="button" class="exec-ref-search-btn" data-exec-search="${escapeHtml(x.title)}">检索执行先例 ⌕</button></div><p>${escapeHtml(x.fact)}</p>${x.action?`<p class="deal-execution-action">${escapeHtml(x.action)}</p>`:''}<div class="consolidated-page-links">${x.pages.map(p=>feeRosterSource(`${x.sourceUrl}#page=${p}`,`原件 p.${p} ↗`)).join('')}</div></article>`).join('')}</details></section>`:'';
 return `<section class="deal-section" id="allocation"><header><h3>配售与上市时流通结构</h3></header><div class="deal-columns"><div><dl class="deal-facts">${fact('招股区间',`HKD ${offeringNumber(o.low,2)}–${offeringNumber(o.high,2)}`)}${fact('香港公开发售（最终分配）',`${shares(o.publicShares)} · ${offeringNumber(o.publicShares/o.shares*100,2)}%`)}${fact('公开发售认购',count(o.publicSubscription))}${fact('国际配售认购',count(o.internationalSubscription))}${fact('估计所得净额',o.netReportedMillions==null?'—':`HKD ${offeringNumber(o.netReportedMillions,2)} 百万`)}</dl><h4>基石获配${csState==='unknown'?'':` · ${shares(o.cornerstoneShares)}`}</h4>${csHtml}</div><div><dl class="deal-facts">${fact('港交所公众持股',`${shares(fl.officialPublicShares)}${fl.officialPublicRatio==null?'':` · ${offeringNumber(fl.officialPublicRatio,2)}%`}`)}${fact('官披自由流通市值',money(fl.officialFreeFloatHkd))}${fact('官披上市时无禁售股数',shares(fl.unlockedShares))}${states.adjustedShares.state==='unknown'?'':fact('发售调整余量',shares(fl.adjustedShares))}</dl>${details}</div></div></section>${execution}`;
}

function p0StandardDossier(row){
 const record=state.data.records.find(r=>r.id===row.issuerId),notice=row.route==='paused_offer'?currentOfferingNotice(record):null;
 const dossier=eligibleOfferingDossiers().find(d=>d.roundId===row.id&&d.disclosureStates);
 const spEff=p0EffectiveSponsorFee(row);
 const desktopOpen=!window.matchMedia?.('(max-width: 767px)').matches;
 const sponsorLinks=(row.institutions||[]).map(i=>renderSponsorJumpChip(i.legalName,i.sponsorId,i.displayName)).join(' · ');
 const stat=(k,v)=>`<div><dt>${k}</dt><dd>${v}</dd></div>`;

 if(row.route==='bookbuilding'){
  const srcLinks=(row.sources||[]).map((u,i)=>feeRosterSource(u,i===0?'招股章程 ↗':'正式通告 ↗')).join('');
  const mcapTxt=Number.isFinite(row.plannedMcapLowBn)&&Number.isFinite(row.plannedMcapHighBn)?`HKD ${(row.plannedMcapLowBn*10).toFixed(2)}–${(row.plannedMcapHighBn*10).toFixed(2)}亿${row.plannedMcapFloorBn?`<small>下调底价对应 ${(row.plannedMcapFloorBn*10).toFixed(2)}亿</small>`:''}`:'—';
  const bookHeading=`<header class="deal-header"><div><p><span class="deal-status-pill is-bookbuilding">${escapeHtml(row.statusLabel)}</span> · ${row.code}.HK · 招股书 ${row.prospectusDate} · 预计挂牌 ${row.expectedListingDate||'—'}</p><h2>${escapeHtml(row.name)}</h2></div><div class="deal-header-meta"><div class="deal-sponsors-line">${sponsorLinks}</div></div></header>`;
  const capProfile=resolveIpoStructureProfile(row.id,{row,record});
  const capRingHtml=renderIpoCapTableRingModule(capProfile);
  const shoeRetHtml=renderIpoShoeAndReturnsModule(capProfile,{row,record});
  const valLadderHtml=renderIpoValuationLadderModule(capProfile,{defaultOpen:desktopOpen});
  const execHtml=renderIpoExecutionModule(capProfile);
  const bookAnchors=`<nav class="deal-anchors">${capRingHtml?'<a href="#captable-float">股东构成与流通</a>':''}${shoeRetHtml?'<a href="#shoe-returns">绿鞋与回报测算</a>':''}${valLadderHtml?'<a href="#ipo-valuation-ladder">历轮估值阶梯</a>':''}<a href="#book-terms">招股日程与费用</a>${execHtml?'<a href="#execution">合规披露</a>':''}<a href="#book-timeline">监管时间线</a></nav>`;
  return `<article class="deal-sheet is-bookbuilding-sheet" data-dossier-round="${escapeHtml(row.id)}">${bookHeading}<dl class="deal-kpis">${stat('计划发售总额（绿鞋前 · HKD 百万）',`${feeRosterGross(row)}${row.gross?.floorHkd?`<small>下调后拟募 ${feeRosterMillion(row.gross.floorHkd)}</small>`:''}`)}${stat('招股价区间（HKD／股）',`${escapeHtml(row.priceRangeText||'—')}<small>${row.downwardFloorPrice?`可下调至 HK$${row.downwardFloorPrice} · `:''}每手${row.lotShares||100}股 HK$${offeringNumber(row.entryFeeHkd||0,2)}</small>`)}${stat('拟上市总市值',mcapTxt)}${stat('承销合计上限',`${p0FeeRate(row,'upper')}<small>固定 ${p0FeeRate(row,'fixed')} · 酌情 ${p0FeeRate(row,'extra')}</small>`)}</dl>${RELAUNCH_COMPARISONS[row.code]?renderRelaunchComparisonPanel(row.code):''}${bookAnchors}${capRingHtml}${shoeRetHtml}${valLadderHtml}<section class="deal-section" id="book-terms"><header><h3>招股日程、分配机制与费用合同</h3><button type="button" class="action-link-btn" data-open-regulatory="${escapeHtml(row.issuerId)}">监管与申报档案 →</button></header><dl class="deal-facts">${stat('公开招股窗口',escapeHtml(row.bookWindow||'—'))}${stat('预计定价 / 挂牌',`${escapeHtml(row.pricingDate||'—')} 定价 · ${escapeHtml(row.expectedListingDate||'—')} 挂牌`)}${stat('发售股数与机制',`${offeringNumber(row.offerShares||0)} 股${row.postShares>0?`（占发行后 ${offeringNumber((row.offerShares||0)/row.postShares*100,2)}%）`:''} · ${escapeHtml(row.mechanism||'—')}`)}</dl>${p0RoundFeeTerms(row)}</section>${execHtml}<section class="deal-section" id="book-timeline"><header><h3>监管申报时间线</h3></header>${p0RegulatoryTimeline(row.issuerId)}</section><details class="deal-sources-fold" id="sources"><summary><span>公告与招股章程原件</span><small>展开备查链接</small></summary><div class="deal-sources-fold-body"><div class="consolidated-page-links">${srcLinks}</div></div></details></article>`;
 }

 if(notice){
  const labels=offeringNoticeLabels(notice),f=notice.research,feeObj=eligibleOfferingFees().find(x=>x.roundId===f.roundId);
  const rlInfo=RELAUNCH_COMPARISONS[row.code];
  const rlHeadBtn=rlInfo?`<button type="button" class="relaunch-jump-pill" data-jump-relaunch="${escapeHtml(rlInfo.liveRoundId)}">已于 11-23 调价重启招股 ↗</button>`:'';
  const pausedHeading=`<header class="deal-header"><div><p><span class="deal-status-pill is-paused">${escapeHtml(labels[0])} · ${notice.date}</span> ${rlHeadBtn} · ${row.code}.HK · 招股书 ${f.date}${f.announcementWording?` · ${escapeHtml(f.announcementWording)}`:''}</p><h2>${escapeHtml(row.name)}</h2></div><div class="deal-header-meta"><button type="button" class="action-link-btn" data-open-regulatory="${escapeHtml(row.issuerId)}">监管与申报档案 →</button></div></header>`;
  const capProfile=resolveIpoStructureProfile(f.roundId,{row,facts:f,record});
  const capRingHtml=renderIpoCapTableRingModule(capProfile);
  const shoeRetHtml=renderIpoShoeAndReturnsModule(capProfile,{row,facts:f,record});
  const valLadderHtml=renderIpoValuationLadderModule(capProfile,{defaultOpen:desktopOpen,sectionId:'paused-valuation'});
  const execHtml=renderIpoExecutionModule(capProfile);
  const anchors=`<nav class="deal-anchors">${capRingHtml?'<a href="#captable-float">股东构成与流通</a>':''}${shoeRetHtml?'<a href="#shoe-returns">绿鞋与回报</a>':''}<a href="#paused-structure">发售结构</a><a href="#paused-cornerstones">认购与基石</a>${f.preIpo?'<a href="#paused-preipo">上市前投资</a>':''}${valLadderHtml?'<a href="#paused-valuation">历轮估值阶梯</a>':''}<a href="#paused-fees">发行费用</a>${execHtml?'<a href="#execution">合规披露</a>':''}<a href="#paused-timeline">监管时间线</a></nav>`;
  return `<article class="deal-sheet is-paused-sheet" data-dossier-round="${escapeHtml(row.id)}">${pausedHeading}${p0PausedOverview(f)}${p0PausedWindowBar(f)}${rlInfo?renderRelaunchComparisonPanel(row.code,{context:'paused'}):''}${anchors}${capRingHtml}${shoeRetHtml}${renderOfferingResearch(f,notice,{openPrimary:desktopOpen})}${valLadderHtml}${execHtml}<section class="deal-section" id="paused-timeline"><header><h3>监管申报时间线</h3><button type="button" class="action-link-btn" data-open-regulatory="${escapeHtml(row.issuerId)}">完整监管档案 →</button></header>${p0RegulatoryTimeline(row.issuerId)}</section>${renderOfferingSources(f,notice,feeObj)}</article>`;
 }

 const mcapBn=dossier?dossier.offer.postShares*dossier.offer.final/1e9:Number.isFinite(Number(row.marketCapHkdBn))?Number(row.marketCapHkdBn):(record?.listingMarketCapSampleEligible&&Number.isFinite(Number(record.listingMarketCapHkdBn))?Number(record.listingMarketCapHkdBn):null);
 const closeQ=listingDebutClose(record,row),offerPrice=Number(row.offered?.price?.value);
 let debutHtml='';
 if(closeQ&&Number.isFinite(Number(closeQ.price))&&Number.isFinite(offerPrice)&&offerPrice>0){
  const rawChg=(Number(closeQ.price)/offerPrice-1)*100,chg=Math.abs(rawChg)<0.05?0:rawChg;
  debutHtml=`<small class="debut-chg ${chg>0?'is-up':chg<0?'is-down':''}">首日收 HK$${escapeHtml(closeQ.price)} (${chg>0?'+':''}${offeringNumber(chg,1)}%)</small>`;
 }
 const srcItems=[];const seenSrc=new Set();
 const addSrc=(url,label)=>{if(!url||seenSrc.has(url))return;seenSrc.add(url);srcItems.push(feeRosterSource(url,feeRosterSourceLabel(url,label)+' ↗'));};
 const grossSrc=row.offered?.gross?.sources?.[0];
 if(grossSrc?.url)addSrc(grossSrc.url+(grossSrc.page?'#page='+grossSrc.page:''),'基础规模');
 const actSrc=row.actual?.gross?.sources?.[0];
 if(actSrc?.url)addSrc(actSrc.url+(actSrc.page?'#page='+actSrc.page:''),'鞋后实际额');
 addSrc(row.commissionSource,'承销佣金条款');
 addSrc(row.discretionarySource,'酌情费用条款');
 addSrc(spEff?.source,'保荐费条款');
 if(closeQ?.sourceUrl)addSrc(closeQ.sourceUrl,'首日收市行情');
 (row.sources||[]).forEach((u,i)=>addSrc(u,`公告原件 ${i+1}`));

 const capProfile=resolveIpoStructureProfile(row.id,{row,dossier,record});
 const capRingHtml=renderIpoCapTableRingModule(capProfile);
 const shoeRetHtml=renderIpoShoeAndReturnsModule(capProfile,{row,dossier,record});
 const valLadderHtml=renderIpoValuationLadderModule(capProfile,{defaultOpen:desktopOpen});
 const pilotExecHtml=(!dossier||!dossier.execution?.length)?renderIpoExecutionModule(capProfile):'';
 const listedAnchors=(capRingHtml||shoeRetHtml||valLadderHtml)?`<nav class="deal-anchors">${capRingHtml?'<a href="#captable-float">股东构成与流通</a>':''}${shoeRetHtml?'<a href="#shoe-returns">绿鞋与回报</a>':''}${valLadderHtml?'<a href="#ipo-valuation-ladder">历轮估值阶梯</a>':''}<a href="#fees">费用合同</a>${dossier?'<a href="#allocation">配售与流通</a>':'<a href="#cornerstone-allocation">基石获配</a>'}${(dossier?.execution?.length||pilotExecHtml)?'<a href="#execution">合规披露</a>':''}<a href="#listed-timeline">监管时间线</a></nav>`:'';
 const heading=`<header class="deal-header"><div><p><span class="deal-status-pill is-listed">已上市 ${row.listingDate||row.date}</span> · ${row.code}.HK${p0ShoeLabel(row)?' · '+p0ShoeLabel(row):''}</p><h2>${escapeHtml(row.name)}</h2></div><div class="deal-header-meta"><div class="deal-sponsors-line">${sponsorLinks}</div></div></header>`;
 return `<article class="deal-sheet" data-dossier-round="${escapeHtml(row.id)}">${heading}<dl class="deal-kpis">${stat('发行规模（绿鞋前 · HKD 百万）',row.offered?.gross?.value?feeRosterMillion(row.offered.gross.value):'—')}${stat('最终发售价（HKD／股）',`${row.offered?.price?.value?offeringNumber(row.offered.price.value,2):'—'}${debutHtml}`)}${stat(dossier?'发行价总市值':'上市日总市值',mcapBn!==null?`HKD ${rmbYiFormatter.format(mcapBn*10)}亿`:'—')}${stat('承销合计上限',`${p0FeeRate(row,'upper')}<small>固定 ${p0FeeRate(row,'fixed')} · 酌情 ${p0FeeRate(row,'extra')}</small>`)}</dl>${RELAUNCH_COMPARISONS[row.code]?renderRelaunchComparisonPanel(row.code):''}${listedAnchors}${capRingHtml}${shoeRetHtml}${valLadderHtml}<section class="deal-section" id="fees"><header><h3>费用合同与保荐机构</h3><button type="button" class="action-link-btn" data-open-regulatory="${escapeHtml(row.issuerId)}">监管与申报档案 →</button></header><p class="deal-sponsors-line">${sponsorLinks}</p>${p0RoundFeeTerms(row)}</section>${dossier?p0DossierDisclosures(dossier):p0CornerstoneCoverageSection(row)}${p0IssuerInternationalPlacing(row.id)}${pilotExecHtml}<section class="deal-section" id="listed-timeline"><header><h3>监管时间线</h3></header>${p0RegulatoryTimeline(row.issuerId)}</section><details class="deal-sources-fold" id="sources"><summary><span>公告与招股章程原件</span><small>展开备查链接</small></summary><div class="deal-sources-fold-body"><div class="consolidated-page-links">${srcItems.join('')}</div></div></details></article>`;
}
let globalSearchVersion = 0;
function p0GlobalSearch(){
 const rawQ=document.getElementById('globalSearchInput').value,q=normalizeSearchText(rawQ),root=document.getElementById('globalSearchResults');if(!q){root.innerHTML='';return;}
 const myVer=++globalSearchVersion;
 if(!state.data||!state.feeRosterData||!state.dossierData||!state.transactionData){
  ensureAllCoreDataLoaded().then(()=>{if(myVer===globalSearchVersion&&document.getElementById('globalSearchInput')?.value===rawQ)p0GlobalSearch();});
 }
 const txs=(state.transactionData?.cases||[]).filter(t=>transactionMatches(t,{...defaults,transactionQuery:rawQ})).slice(0,5);
 const liveHits=liveBookbuildingOffers().filter(r=>feeRosterSearchText(r).includes(q));
 const rounds=[...liveHits,...eligibleFeeRoster().filter(r=>feeRosterSearchText(r).includes(q))].slice(0,6),docs=eligibleOfferingDossiers().filter(d=>normalizeSearchText(['执行参考',...d.execution.flatMap(x=>[x.title,x.fact,x.action]),...d.float.accounts.flatMap(a=>[a.displayName,a.structure,a.legalHolder,a.economicParty])].join(' ')).includes(q));
 const pilotExecHits=Object.values(IPO_PILOT_PROFILES).flatMap(p=>(p.executionItems||[]).filter(x=>normalizeSearchText(`执行参考 ${x.title} ${x.fact} ${x.action} ${p.issuer} ${p.code}`).includes(q)).map(x=>({d:{roundId:p.roundId,issuer:p.issuer,code:p.code},x})));
 const execHits=[...eligibleOfferingDossiers().flatMap(d=>d.execution.filter(x=>normalizeSearchText(`执行参考 ${x.title} ${x.fact} ${x.action} ${d.issuer} ${d.code}`).includes(q)).map(x=>({d,x}))),...pilotExecHits].slice(0,6);
 const seen=new Set(rounds.map(r=>r.id));for(const d of docs)if(!seen.has(d.roundId)){const r=eligibleFeeRoster().find(r=>r.id===d.roundId);if(r)rounds.push(r);}
 const csMatches=buildCornerstoneProfiles().filter(p=>normalizeSearchText([p.name,p.roleLabel,p.profile,...(p.searchNames||[]),...p.signatories.map(s=>s.name),...(p.allocations||[]).map(a=>a.label),...(p.relationships||[]).map(r=>`${r.role} ${r.name}`)].join(' ')).includes(q)).slice(0,4);
 const issuers=(state.data?.records||[]).filter(r=>recordMatchesSearchQuery(r,rawQ)&&!rounds.some(o=>o.issuerId===r.id)).slice(0,6);
 const firms=[...new Map(eligibleFeeRoster().flatMap(r=>r.institutions).filter(i=>i.sponsorId&&normalizeSearchText(i.displayName+' '+i.legalName).includes(q)).map(i=>[i.sponsorId,i])).values()].slice(0,4);
 const txStatusMap={active:'进行中',approved:'股东批准',closed:'已完成',implemented:'已实施',terminated:'已终止'};
 const gsRow=(kindHtml,titleText,codeText,metaText,subText='')=>`<span class="gs-row-top"><span class="gs-title-wrap">${kindHtml}<span class="gs-title">${escapeHtml(titleText)}</span>${codeText?`<span class="gs-code">${escapeHtml(codeText)}</span>`:''}</span>${metaText?`<span class="gs-meta">${escapeHtml(metaText)}</span>`:''}</span>${subText?`<small>${escapeHtml(subText)}</small>`:''}`;
 root.innerHTML=execHits.map(({d,x})=>`<a href="${escapeHtml(p0DossierUrl(d.roundId))}#execution" data-global-round="${escapeHtml(d.roundId)}">${gsRow('<span class="exec-ref-tag">执行参考</span>',`${x.title} · ${d.issuer}`,d.code,'新股执行档案',x.fact)}</a>`).join('')
  +txs.map(t=>{const st=[txStatusMap[t.stage?.status]||t.stage?.label||'',t.progressDate||t.stage?.date||''].filter(Boolean).join(' · ');return `<a href="${escapeHtml(transactionUrl(t.id))}" data-global-tx="${escapeHtml(t.id)}">${gsRow('<span class="gs-kind is-tx">交易</span>',t.name,t.code,st,t.mechanism||'')}</a>`;}).join('')
  +rounds.map(r=>{const kindLbl=r.route==='bookbuilding'?'招股':r.route==='paused_offer'?'搁置':'新股';const metaLbl=r.route==='bookbuilding'?r.statusLabel+' · '+r.date:r.route==='paused_offer'?r.statusLabel:'已上市 · '+(r.listingDate||r.date);return `<a href="${escapeHtml(p0DossierUrl(r.id))}" data-global-round="${escapeHtml(r.id)}">${gsRow(`<span class="gs-kind is-ipo">${kindLbl}</span>`,r.name,r.code,metaLbl)}</a>`;}).join('')
  +csMatches.map(p=>`<button type="button" data-open-cornerstone="${escapeHtml(p.id)}">${gsRow('<span class="gs-kind">基石</span>',p.name,'',`${p.archetypeLabel}${p.deals?.length?' · '+p.deals.length+'宗':''}`,p.deals?.length?'参投：'+p.deals.slice(0,4).map(d=>d.issuer).join('、'):'')}</button>`).join('')
  +issuers.map(r=>{const regLbl=recordRegimeMeta(r).badges.map(b=>b.label).join(' · ');return `<button type="button" data-global-issuer="${escapeHtml(r.id)}">${gsRow('<span class="gs-kind">项目</span>',nameParts(r).primary,r.hkexListingStockCode||'',[regLbl,statusLabel(r.status)].filter(Boolean).join(' · '))}</button>`;}).join('')
  +firms.map(i=>`<button type="button" data-global-firm="${escapeHtml(i.sponsorId)}">${gsRow('<span class="gs-kind">保荐人</span>',i.displayName,'','保荐人龙虎榜 →')}</button>`).join('')
  ||'<p class="search-empty-msg">未找到匹配的已收录资料</p>';
}
function p0CohortEntry(r,metric=state.cohortMetric){
 if(isSpecialTimingRoute(r))return null;
 const completed=durationValueForStats(r,{metric}),stage=hkexListingStage(r);let start,end;
 if(metric==='a1ToReceived'){start=r.a1ReceiptTiming?.a1Date||(stage!=='listed'&&r.calendarDaysA1ToReceived>180?r.currentA1Date:r.a1Date);end=r.a1ReceiptTiming?.receivedDate||r.csrcReceivedDate;}
 else if(metric==='a1ToNotice'){start=r.a1Date;end=r.noticeDate;}
 else if(metric==='receivedToNotice'){start=r.csrcReceivedDate;end=r.noticeDate;}else{start=r.a1Date;end=r.hkexListingDate;}
 if(typeof completed==='number'&&start){
  const delta=(a,b)=>a&&b?(Date.parse(b)-Date.parse(a))/86400000:NaN;
  if(metric==='a1ToNotice'&&!r.noticeSupersededByCurrentFiling&&delta(start,r.noticeDate)!==r.calendarDaysA1ToNotice){
   const a=r.regulatoryTimelineAnchorDate||r.statsAnchorDate;
   if(delta(a,r.noticeDate)===r.calendarDaysA1ToNotice)start=a;
  }
  if(metric==='a1ToReceived'&&!r.a1ReceiptTiming){
   if(stage!=='listed'&&r.calendarDaysA1ToReceived>180){
    end=r.csrcCurrentReceivedDate;
   }else if(delta(start,end)!==r.calendarDaysA1ToReceived){
    const a=r.regulatoryTimelineAnchorDate||r.statsAnchorDate;
    if(delta(a,end)===r.calendarDaysA1ToReceived)start=a;
   }
  }
  return{month:start.slice(0,7),days:completed,pending:false};
 }
 if(stage!=='applying'||r.hkexApplicationStatusGroup!=='active'||end||r.hkexConfidentialFilingDate||(r.timelineFlags||[]).includes('confidential_route_suspected')||metric!=='a1ToListing'&&(r.csrcFilingRequired!==true||r.noticeSupersededByCurrentFiling)||metric==='a1ToReceived'&&(r.status!=='waiting_received'||r.csrcCurrentReceivedDate||r.csrcFirstReceivedDate))return null;
 if(metric==='a1ToReceived')start=r.currentA1Date||r.a1Date;
 else if(metric==='a1ToNotice')start=r.a1Date||r.currentA1Date;
 const days=P0_WAITING.asOf===state.data.meta.generatedAt?.slice(0,10)&&P0_WAITING.dates[start]?P0_WAITING.dates[start][state.dayCountMode]:p0Elapsed(start,state.dayCountMode);if(!start||start<(state.data.meta.csrcRegimeEffectiveDate||'2023-03-31')||typeof days!=='number')return null;
 return{month:start.slice(0,7),days,pending:true};
}
function p0Cohorts(records){const groups=new Map();for(const r of records){const e=p0CohortEntry(r);if(!e)continue;if(!groups.has(e.month))groups.set(e.month,{month:e.month,complete:[],waiting:[]});groups.get(e.month)[e.pending?'waiting':'complete'].push(e.days);}return [...groups.values()].sort((a,b)=>b.month.localeCompare(a.month)).map(g=>({month:g.month,n:g.complete.length,N:g.complete.length+g.waiting.length,pending:g.waiting.length,pts:[...g.complete].sort((a,b)=>a-b),mid:p0Quantile(g.complete,.5),p25:p0Quantile(g.complete,.25),p75:p0Quantile(g.complete,.75),wait:p0Quantile(g.waiting,.5),waitMin:g.waiting.length?Math.min(...g.waiting):null}));}
function p0RecentCohortSummary(records,asOf) {
 const d=new Date(asOf+'T00:00:00Z');
 if(Number.isNaN(d.getTime()))return null;
 const end=asOf.slice(0,7);
 d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-2);
 const start=d.toISOString().slice(0,7);
 const groups={complete:[],waiting:[]};
 for(const r of records){const e=p0CohortEntry(r);
  if(e&&e.month>=start&&e.month<=end)groups[e.pending?'waiting':'complete'].push(e.days);
 }
 return {start,end,completeN:groups.complete.length,waitingN:groups.waiting.length,
  completeMedian:p0Quantile(groups.complete,.5),waitingMedian:p0Quantile(groups.waiting,.5)};
}
function p0FoldedCohort(records) {
 const v=p0RecentCohortSummary(records,state.data?.meta?.generatedAt?.slice(0,10)||P0_WAITING.asOf);
 if(!v)return '';
 const t=(n,count,min=1)=>min>1&&count<min?'样本未熟（'+count+' 宗）':count?formatDayValue(n)+' 天（'+count+' 宗）':'—';
 return `<p class="cohort-key cohort-summary" title="${v.start} 至 ${v.end} · ${state.dayCountMode==='business'?'工作日':'自然日'}"><span>近三个月 · ${escapeHtml(({a1ToReceived:'接收中位',a1ToNotice:'签发中位',receivedToNotice:'签发中位',a1ToListing:'挂牌中位'})[state.cohortMetric]||'中位用时')} ${t(v.completeMedian,v.completeN,5)}</span><span>在途中位已等待 ${t(v.waitingMedian,v.waitingN)}</span></p>`;
}
function p0BindInteractions(){
 const dialog=document.getElementById('globalSearchDialog'),input=document.getElementById('globalSearchInput');let searchTrigger=null;
 const openSearch=()=>{searchTrigger=document.activeElement;dialog.showModal();input.focus();};
 const closeSearch=()=>{if(dialog.open)dialog.close();searchTrigger?.focus({preventScroll:true});};
 document.getElementById('globalSearchOpen').addEventListener('click',openSearch);document.getElementById('globalSearchClose').addEventListener('click',closeSearch);dialog.addEventListener('close',()=>searchTrigger?.focus({preventScroll:true}));input.addEventListener('input',p0GlobalSearch);
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}else if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();document.getElementById(state.view==='directory'?'dirSearch':state.view==='fees'?'feeSearch':state.view==='pausedOfferings'?'offeringSearch':state.view==='cornerstones'?'csSearch':state.view==='precedents'?'transactionSearch':state.view==='sponsorLeaderboard'?'slSearchInput':'issuerSearch')?.focus();}});
 document.addEventListener('click',e=>{const el=e.target.closest('button,a');if(!el)return;
 if(el.dataset.globalTx){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();closeSearch();closeDetail(false);openTransaction(el.dataset.globalTx,searchTrigger||document.getElementById('globalSearchOpen'));}
 if(el.dataset.globalRound){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();closeSearch();openOfferingDossier(el.dataset.globalRound);}
 if(el.dataset.globalIssuer){closeSearch();if(state.view!=='directory'&&state.view!=='tracker')switchView('directory');openDetail(el.dataset.globalIssuer);}
 if(el.dataset.globalFirm){e.stopPropagation();closeSearch();closeDetail(false);state.firm=el.dataset.globalFirm;switchView('sponsorLeaderboard');}
 if(el.dataset.jumpSponsorFees){e.stopPropagation();closeSearch();closeDetail(false);state.feePhase='listed';p0Reset('fees');state.feeInstitution=el.dataset.jumpSponsorFees;state.feeSponsorRole=el.dataset.jumpSponsorRole||'all';state.feePage=1;renderFeeComparison();switchView('fees');}
 if(el.dataset.jumpRelaunch){e.stopPropagation();closeSearch();closeDetail(false);state.feePhase='bookbuilding';state.feePage=1;renderFeeComparison();switchView('fees');return;}
 if(el.dataset.jumpView){e.stopPropagation();switchView(el.dataset.jumpView);}
 if(el.dataset.execSearch){e.stopPropagation();openSearch();input.value=el.dataset.execSearch;p0GlobalSearch();return;}
 if(el.dataset.openCornerstone){e.stopPropagation();closeSearch();closeDetail(false);openCornerstoneProfile(el.dataset.openCornerstone,el);}
 if(el.dataset.sameSize){if(p0HasFeeOrigin()){history.back();return;}state.feePhase='listed';state.feeQuery='';state.feeIndustry='all';state.feeInstitution='all';state.feeSponsorRole='all';state.feeCurrency='all';state.feeType='all';state.feeDateFrom='';state.feeDateTo='';state.feeMin='';state.feeMax='';state.sizeBand='600_900';state.shoeBasis='offered';state.feeRoundId=el.dataset.sameSize;state.feePage=1;switchView('fees');}
 if(el.dataset.openRegulatory){switchView('tracker');openDetail(el.dataset.openRegulatory);}
 if(el.dataset.cohortMetric){state.cohortMetric=el.dataset.cohortMetric;state.cohort='';state.daySortField=dayMetricField(state.cohortMetric);state.sortField=state.daySortField;state.page=1;syncControls();renderRows();syncUrl();document.querySelector(`[data-cohort-metric="${state.cohortMetric}"]`)?.focus({preventScroll:true});}
 if(el.hasAttribute('data-cohort-month')){state.cohort=state.cohort===el.dataset.cohortMonth?'':el.dataset.cohortMonth;state.page=1;renderRows();syncUrl();document.querySelector('.tracker-table thead')?.focus({preventScroll:true});}
 if(el.hasAttribute('data-cohort-collapse')){state.cohortCollapsed=!state.cohortCollapsed;renderRows();syncUrl();const target=state.cohortCollapsed?document.querySelector('.tracker-table thead'):document.querySelector('[data-cohort-collapse]');target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest'});}
 if(el.dataset.sponsorWorkbench)switchView(el.dataset.sponsorWorkbench==='compare'?'sponsorPk':'sponsorLeaderboard');
 });
}

function p0PausedOverview(f){const stat=(label,value,exact="")=>`<div><dt>${label}</dt><dd${exact?` title="${escapeHtml(exact)}"`:""}>${value}</dd></div>`;return `<dl class="deal-kpis">${stat('计划发售总额（HKD 百万）',f.priceLow==null?'最高 '+feeRosterMillion(f.offerShares*f.priceHigh):feeRosterMillion(f.offerShares*f.priceLow)+'–'+feeRosterMillion(f.offerShares*f.priceHigh),f.priceLow==null?'最高 HKD '+offeringNumber(f.offerShares*f.priceHigh):'HKD '+offeringNumber(f.offerShares*f.priceLow)+'–'+offeringNumber(f.offerShares*f.priceHigh))}${stat('计划上市市值（HKD 百万）',feeRosterMillion(f.plannedMarketCap.amountHkd)+`<small>${escapeHtml(f.plannedMarketCap.priceBasis)}</small>`,'HKD '+offeringNumber(f.plannedMarketCap.amountHkd,2))}${stat('发售股份比例',offeringNumber(f.offerShares/f.postShares*100,2)+'%')}${stat('拟定招股价（HKD／股）',f.priceLow==null?'最高 '+offeringNumber(f.priceHigh,2):offeringNumber(f.priceLow,2)+'–'+offeringNumber(f.priceHigh,2))}</dl>`;}

function p0HasFeeOrigin(){try{return new URL(history.state?.fromUrl||"",location.href).searchParams.get("view")==="fees";}catch{return false;}}

const p0ElapsedCache=new Map();
function p0Elapsed(start,mode,asOf){const end=asOf||state.data?.meta?.generatedAt?.slice(0,10)||P0_WAITING.asOf;if(!start||start>end)return null;if(end===P0_WAITING.asOf&&P0_WAITING.dates[start])return P0_WAITING.dates[start][mode];const key=start+':'+end+':'+mode;if(p0ElapsedCache.has(key))return p0ElapsedCache.get(key);const from=Date.parse(start+'T00:00:00Z'),to=Date.parse(end+'T00:00:00Z');if(!Number.isFinite(from)||!Number.isFinite(to))return null;let n=0;if(mode==='calendar')n=(to-from)/864e5;else{const c=P0_WAITING.calendar,holidays=new Set(c.holidays),workdays=new Set(c.workdays);for(let y=Number(start.slice(0,4));y<=Number(end.slice(0,4));y++)if(!c.years.includes(y))return null;for(let t=from+864e5;t<=to;t+=864e5){const d=new Date(t),iso=d.toISOString().slice(0,10);if(!holidays.has(iso)&&(workdays.has(iso)||![0,6].includes(d.getUTCDay())))n++;}}p0ElapsedCache.set(key,n);return n;}

const POST_PROSPECTUS_FEE_SUPPLEMENTS = {
  "offering:06802:2026-09-22": {
    note: "配发结果公告披露：上市时向中金香港另付特别奖金 HK$600万（于招股章程原有固定佣金及酌情奖励之外，于 2026-09-23 首次提出）。",
    sourceUrl: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0929/2026092901927.pdf#page=18",
    sourceLabel: "配发公告 p.18 ↗",
  },
};

function p0RoundFeeTerms(r){
  const field=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`,sp=p0EffectiveSponsorFee(r),spRaw=sp?`${sp.approximate?'约 ':''}${sp.currency} ${feeRosterMillion(sp.value)}m`:'';
  const settled=r?.actualSettledCommission;
  const settledField=settled&&Number.isFinite(Number(settled.amountHkd))?field('财报核实实付佣金',`${formatChineseUnitAmount(Number(settled.amountHkd),'HKD')}${settled.effectiveBps?`（${feePercent(settled.effectiveBps)}）`:''}${settled.source?` ${feeRosterSource(settled.source,'审计财报 ↗')}`:''}`):'';
  const supp=r?.postFeeSupplement||POST_PROSPECTUS_FEE_SUPPLEMENTS[r?.id];
  const suppNote=supp?`<p class="fee-post-supp-note">${escapeHtml(supp.note)} ${supp.sourceUrl?feeRosterSource(supp.sourceUrl,supp.sourceLabel||'公告原件 ↗'):''}</p>`:'';
  return `<dl class="deal-facts">${field('固定承销佣金',p0FeeRate(r,'fixed'))}${field('额外酌情上限',p0FeeRate(r,'extra'))}${field('承销合计上限',p0FeeRate(r,'upper'))}${field(sp?.scope==='joint_aggregate'?'联席保荐费 · 合计':sp?.scopeLabel?`约定保荐费 · ${sp.scopeLabel}`:'约定保荐费',sp?`<span title="${escapeHtml(spRaw)}">${escapeHtml(formatChineseUnitAmount(sp.value,sp.currency,Boolean(sp.approximate)))}</span>`:p0Missing(r.feeStates?.sponsor))}${settledField}</dl>${suppNote}`;
}

// Hydrate deep-link intent once, before yielding to any user input or fetch.
bindDirectoryControls();
bindCornerstoneControls();
bindPausedOfferingControls();
bindTransactionControls();
applyStateFromUrl();

loadData();

initP0();p0BindInteractions();

// Zero-jank two-stage sponsor pre-warming:
// 1) Instant pre-warm on hover/touch/focus of any sponsor tab or link (~200ms head start before click).
// 2) Quiet idle-time background fetch -> off-thread CacheStorage + JSON parse -> idle DOM pre-render.
if (typeof window !== "undefined" && typeof document !== "undefined") {
  let sponsorWarmQueued = false;
  const triggerFastSponsorWarm = () => {
    if (sponsorWarmQueued) return;
    sponsorWarmQueued = true;
    if (typeof window.__yingsightPrewarmSponsors === "function") window.__yingsightPrewarmSponsors();
    else if (typeof window.__yingsightLoadSponsorPayload === "function") window.__yingsightLoadSponsorPayload().catch(() => {});
  };
  document.addEventListener("pointerover", (e) => {
    if (e.target.closest?.('.nav-item[data-view="sponsorLeaderboard"], .nav-item[data-view="sponsorPk"], [data-global-firm]')) {
      triggerFastSponsorWarm();
    }
  }, { passive: true });
  document.addEventListener("focusin", (e) => {
    if (e.target.closest?.('.nav-item[data-view="sponsorLeaderboard"], .nav-item[data-view="sponsorPk"], [data-global-firm]')) {
      triggerFastSponsorWarm();
    }
  }, { passive: true });
  if (!navigator.connection?.saveData && !["sponsorLeaderboard", "sponsorPk"].includes(state.view)) {
    const runIdleWarm = () => {
      if (sponsorWarmQueued || typeof window.__yingsightLoadSponsorPayload !== "function") return;
      window.__yingsightLoadSponsorPayload().then(() => {
        const finalizeDom = () => {
          if (!sponsorWarmQueued && typeof window.__yingsightPrewarmSponsors === "function") {
            sponsorWarmQueued = true;
            window.__yingsightPrewarmSponsors();
          }
        };
        if (typeof requestIdleCallback === "function") requestIdleCallback(finalizeDom, { timeout: 6000 });
        else setTimeout(finalizeDom, 900);
      }).catch(() => {});
    };
    setTimeout(() => {
      if (typeof requestIdleCallback === "function") requestIdleCallback(runIdleWarm, { timeout: 7000 });
      else runIdleWarm();
    }, 2200);
  }
}
