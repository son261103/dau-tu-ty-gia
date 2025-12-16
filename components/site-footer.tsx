import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:gap-8 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2 pr-8">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-bold text-foreground tracking-tight">
                TaiSanDauTu<span className="text-primary">.com</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-sm">
              Cập nhật liên tục giá vàng, tỷ giá ngoại tệ, lãi suất ngân hàng và thị trường tiền ảo. 
              Thông tin chính xác, nhanh chóng và tin cậy cho nhà đầu tư Việt Nam.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold text-foreground uppercase tracking-wider">Giá vàng</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/gia-vang/sjc" className="hover:text-primary transition-colors">
                  Giá vàng SJC
                </Link>
              </li>
              <li>
                <Link href="/gia-vang/doji" className="hover:text-primary transition-colors">
                  Giá vàng DOJI
                </Link>
              </li>
              <li>
                <Link href="/gia-vang/pnj" className="hover:text-primary transition-colors">
                  Giá vàng PNJ
                </Link>
              </li>
              <li>
                <Link href="/gia-vang/the-gioi" className="hover:text-primary transition-colors">
                  Giá vàng thế giới
                </Link>
              </li>
              <li>
                <Link href="/gia-vang/bieu-do" className="hover:text-primary transition-colors">
                  Biểu đồ giá vàng
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold text-foreground uppercase tracking-wider">Tài chính</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/ty-gia/vietcombank" className="hover:text-primary transition-colors">
                  Tỷ giá ngân hàng
                </Link>
              </li>
              <li>
                <Link href="/lai-suat" className="hover:text-primary transition-colors">
                  Lãi suất tiết kiệm
                </Link>
              </li>
              <li>
                <Link href="/tien-ao" className="hover:text-primary transition-colors">
                  Thị trường tiền ảo
                </Link>
              </li>
              <li>
                <Link href="/hang-hoa" className="hover:text-primary transition-colors">
                  Giá xăng dầu
                </Link>
              </li>
              <li>
                <Link href="/bat-dong-san" className="hover:text-primary transition-colors">
                  Bất động sản
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold text-foreground uppercase tracking-wider">Công cụ</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/cong-cu/tinh-lai-suat" className="hover:text-primary transition-colors">
                  Tính lãi suất
                </Link>
              </li>
              <li>
                <Link href="/cong-cu/quy-doi-tien-te" className="hover:text-primary transition-colors">
                  Quy đổi tiền tệ
                </Link>
              </li>
              <li>
                <Link href="/cong-cu/tinh-lai-vay" className="hover:text-primary transition-colors">
                  Tính lãi vay
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-primary transition-colors">
                  Tin tức tài chính
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-primary transition-colors">
                  Liên hệ & Góp ý
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 md:mt-16 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">© 2025 TaiSanDauTu.com. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6 text-sm text-muted-foreground">
             <Link href="/dieu-khoan" className="hover:text-foreground">Điều khoản sử dụng</Link>
             <Link href="/chinh-sach" className="hover:text-foreground">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
