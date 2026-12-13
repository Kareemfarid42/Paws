import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <div className="logo" style={{ color: "white" }}>
              <span className="paw">ðŸ¾</span>
              <span style={{ color: "white" }}>
                PAWS BOSTON<small>THE PET PROS</small>
              </span>
            </div>
            <p>Professional pet care and adventures across Metro Boston.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/services">Services</Link>
            <br />
            <Link href="/about">About us</Link>
            <br />
            <Link href="/franchise">Franchise</Link>
            <br />
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="tel:+16176866805">(617) 686-6805</a>
            <br />
            <a href="mailto:hello@fantasticpros.com">hello@fantasticpros.com</a>
            <br />
            <span className="small">Metro Boston, MA</span>
          </div>
        </div>
        <div className="footbottom">Â© 2026 Paws Boston. All rights reserved.</div>
      </div>
    </footer>
  );
}