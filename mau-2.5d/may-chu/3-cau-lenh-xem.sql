-- Dán TỪNG câu vào tab Console của cơ sở dữ liệu rồi bấm Execute.

-- Bao nhiêu quán đã lên bảng
SELECT COUNT(*) AS so_quan FROM quan2;

-- Bao nhiêu quán có gửi điểm trong 7 ngày qua
SELECT COUNT(*) AS choi_7_ngay FROM quan2 WHERE sua > (unixepoch() - 7*86400) * 1000;

-- Mỗi ngày có thêm bao nhiêu quán (giờ Việt Nam)
SELECT date(tao/1000 + 7*3600, 'unixepoch') AS ngay, COUNT(*) AS quan_moi FROM quan2 GROUP BY ngay ORDER BY ngay DESC LIMIT 30;

-- 20 quán mạnh nhất
SELECT substr(id,1,4) AS ma, ten, luc, tt, tang, lai, an FROM quan2 ORDER BY luc DESC LIMIT 20;

-- Top 10 các tháng đã chốt
SELECT thang, loai, hang, ten, diem, datetime(luc_dat/1000 + 7*3600, 'unixepoch') AS luc_dat FROM chot ORDER BY thang DESC, loai, hang;

-- Ẩn một quán đặt tên bậy: thay a1b2 bằng mã 4 ký tự của quán đó, viết chữ thường
UPDATE quan2 SET an = 1 WHERE id LIKE 'a1b2%';

-- Cho quán đó hiện lại
UPDATE quan2 SET an = 0 WHERE id LIKE 'a1b2%';
