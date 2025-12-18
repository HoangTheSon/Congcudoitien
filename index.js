let tyGia = {};
let danhSachTien = ['JPY', 'USD', 'KRW', 'CNY'];

// Bản đồ ảnh cờ
const coQuocGia = {
    JPY: 'https://flagcdn.com/jp.svg',
    USD: 'https://flagcdn.com/us.svg',
    KRW: 'https://flagcdn.com/kr.svg',
    CNY: 'https://flagcdn.com/cn.svg',
    VND: 'https://flagcdn.com/vn.svg'
};

// Cập nhật cờ cho <select>
function updateSelectFlag(selectId) {
    const select = document.getElementById(selectId);
    const selectedOption = select.options[select.selectedIndex];
    const flagUrl = selectedOption.getAttribute('data-flag');
    select.style.backgroundImage = `url(${flagUrl})`;
}

// Áp dụng cho tất cả select lúc load
document.querySelectorAll('select').forEach(sel => {
    sel.addEventListener('change', () => updateSelectFlag(sel.id));
    updateSelectFlag(sel.id);
});

// ================== LẤY TỶ GIÁ ==================
function capNhatTyGia() {
    fetch('https://open.er-api.com/v6/latest/USD')
        .then(res => res.json())
        .then(data => {
            tyGia = data.rates;
            hienThiBangTyGia();
            document.querySelector('#thoiGianCapNhat').innerText =
                new Date().toLocaleString('vi-VN');
        })
        .catch(() => {
            document.querySelector('#bangTyGia').innerHTML =
                `<tr><td colspan="2">❌ Không lấy được tỷ giá</td></tr>`;
        });
}

function hienThiBangTyGia() {
    let html = '';

    danhSachTien.forEach(tien => {
        let giaVND = tyGia['VND'] / tyGia[tien];
        html += `
            <tr>
                <td><img src="${coQuocGia[tien]}" class="flag" /> 1 ${tien}</td>
                <td>${giaVND.toLocaleString('vi-VN')} VND</td>
            </tr>
        `;
    });

    document.querySelector('#bangTyGia').innerHTML = html;
}

// ================== ĐỔI TIỀN ==================
document.querySelector('#doiTien').onclick = () => {
    let soTien = Number(document.querySelector('#soTien').value);
    let tuTien = document.querySelector('#tuTien').value;
    let sangTien = document.querySelector('#sangTien').value;

    if (!soTien || !tyGia[tuTien] || !tyGia[sangTien]) {
        document.querySelector('#ketQua').innerHTML =
            '❌ Vui lòng nhập số tiền hợp lệ';
        return;
    }

    let usd = soTien / tyGia[tuTien];
    let ketQua = usd * tyGia[sangTien];

    document.querySelector('#ketQua').innerHTML =
        `<img src="${coQuocGia[tuTien]}" class="flag" /> ${soTien.toLocaleString('vi-VN')} ${tuTien} = 
         <img src="${coQuocGia[sangTien]}" class="flag" /> ${ketQua.toLocaleString('vi-VN')} ${sangTien}`;
};

// Khởi tạo
capNhatTyGia();
setInterval(capNhatTyGia, 3600000); // Cập nhật mỗi 1 giờ
