
import React from 'react'
import './Footer.css'
import assets from '../../assets/assets'

const Footer = () => {
    const members = [
        'Nguyễn Thị Trúc My',
        'Nguyễn Trương Gia Ly',
        'Nguyễn Minh Hùng',
        'Trần Minh Công',
        'Trần Gia Linh',
        'Trần Diễm Kiều My',
        'Trần Phương Thảo',
        'Trương Thành Nhật',
        'Nguyễn Như Ngọc',
        'Nguyễn Anh Khôi',
        'Trần Thị Mai Ly'
    ]

    return (
        <footer className='footer' id='footer'>

            <div className="footer-content">

                {/* LEFT: LOGO AND SOCIAL */}
                <div className="footer-content-left">

                    <img
                        src={assets.logo1}
                        alt="Cook&Carry Logo"
                        className="footer-logo"
                    />

                    <p>
                        Cook&Carry - Mang đến những trải nghiệm ẩm thực
                        tiện lợi, nhanh chóng và chất lượng.
                    </p>

                    <div className="footer-social-icons">
                        <img
                            src={assets.facebook_icon}
                            alt="Facebook"
                            onClick={() => window.open(
                                "https://www.facebook.com/trmeo2506",
                                "_blank",
                                "noopener,noreferrer"
                            )}
                        />
                    </div>

                </div>

                {/* RIGHT: MEMBERS */}
                <div className="footer-content-right">

                    <h2>DANH SÁCH THÀNH VIÊN</h2>

                    <ul className="member-list">
                        {members.map((member, index) => (
                            <li key={index}>
                                <span>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                {member}
                            </li>
                        ))}
                    </ul>

                </div>

            </div>

            {/* FOOTER BOTTOM */}
            <div className="footer-bottom">

                <div className="footer-bottom-info">

                    <div className="footer-info-item">
                        <span>MÔN HỌC</span>
                        <p>Thương mại điện tử</p>
                    </div>

                    <div className="footer-info-item">
                        <span>GIẢNG VIÊN</span>
                        <p>TS. Vũ Thị Nữ</p>
                    </div>

                    <div className="footer-info-item">
                        <span>THÔNG TIN LIÊN HỆ</span>
                        <p>Email: trucmy2566@gmail.com</p>
                        <p>Điện thoại: 0964001479</p>
                    </div>

                </div>

                <div className="footer-copyright">
                    <p>© 2026 COOK&CARRY - NHÓM THỰC HIỆN DỰ ÁN</p>
                </div>

            </div>

        </footer>
    )
}

export default Footer
