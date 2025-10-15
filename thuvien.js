// Tạo đối tượng thư viện ban đầu
let thuVien = {
    danhSachSach: [],

    // Phương thức thêm sách
    themSach: function(tieuDe, tacGia, namXuatBan) {

        // Tạo đối tượng sách mới
        let sach = {
            tieuDe: tieuDe,
            tacGia: tacGia,
            namXuatBan: namXuatBan,
            daMuon: false
        };

        // Thêm sách vào danh sách sách
        this.danhSachSach.push(sach);
        console.log(`Đã thêm sách vào thư viện: ${tieuDe}, của tác giả ${tacGia}`);
    },

    // Phương thức tìm sách timSach(tieuDe)
    timSach: function(tieuDe) {
        for (let sach of this.danhSachSach){                            // Duyệt qua từng sách trong danh sách
            if (sach.tieuDe.toLowerCase() === tieuDe.toLowerCase()) {    // So sánh tiêu đề sách (không phân biệt chữ hoa chữ thường)
                return sach;
            }
        }

        return null; // Trả về null nếu không tìm thấy sách
    },

    // Phương thức mượn sách muonSach(tieuDe)
    muonSach: function(tieuDe) {
        let sachCanTim = this.timSach(tieuDe);
        if (sachCanTim) {
            if (!sachCanTim.daMuon) {                                   // Kiểm tra sách được mượn hay chưa
                sachCanTim.daMuon = true;
                console.log(`Bạn đã mượn thành công sách: "${sachCanTim.tieuDe}".`);   
            } else {
                console.log(`Sách "${sachCanTim.tieuDe}" đã được mượn rồi.`);
            }
        } else {
            console.log(`Không tìm thấy sách có tiêu đề: "${tieuDe}".`);
        }
    }
}

// Ví dụ sử dụng đối tượng thuVien
console.log("===== Thêm sách vào thư viện =====");
thuVien.themSach("Toán học cơ bản", "Nguyễn Văn A", 2020);
thuVien.themSach("Lập trình JavaScript", "Trần Thị B", 2021);
thuVien.themSach("Cấu trúc dữ liệu và giải thuật", "Lê Văn C", 2019);

console.log("===== Tìm kiếm sách trong thư viện =====");
thuVien.muonSach("Lập trình JavaScript"); // Mượn sách thành công
thuVien.muonSach("Lập trình JavaScript"); // Sách đã được mượn rồi
thuVien.muonSach("Toán học nâng cao"); // Không tìm thấy sách