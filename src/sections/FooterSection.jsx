import { useMediaQuery } from "react-responsive";

const FooterSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5">
            #CHUGRESPONSIBLY
          </h1>
        </div>

        {isMobile ? (
          <img
            src="/images/footer-drink.png"
            className="absolute top-0 object-contain"
          />
        ) : (
          <video
            src="/videos/splash.mp4"
            autoPlay
            playsInline
            muted
            className="absolute top-0 object-contain mix-blend-lighten"
          />
        )}

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          <a
            href="https://github.com/xdeebx1"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            aria-label="Ahmed Deeb on GitHub"
          >
            GitHub
          </a>
          <a
            href="tel:+201283865399"
            className="social-btn"
            aria-label="WhatsApp: 01283865399"
          >
            واتساب
          </a>
        </div>

        <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
          <div className="flex items-center md:gap-16 gap-5">
            <div>
              <p>Ahmed Deeb</p>
            </div>
            <div>
              <p>Full-Stack Developer</p>
              <p>AI Engineer</p>
              <p>Deep Learn</p>
            </div>
            <div>
              <p>React / Next.js</p>
              <p>Python / FastAPI</p>
              <p>Kotlin / Supabase</p>
            </div>
          </div>

          <div className="md:max-w-lg">
            <p>
              Full-Stack Developer & AI Engineer — أبني منصات تعليمية وتطبيقات ويب وموبايل وأنظمة ذكاء اصطناعي.
            </p>
            <div className="flex justify-between items-center border-b border-[#D9D9D9] py-5 md:mt-10">
              {/* The input field and arrow icon for newsletter signup. */}{" "}
              {/* A
          border at the bottom for a clean, modern look. */}
              <input
                type="email"
                placeholder="البريد الإلكتروني غير محدد حالياً"
                className="w-full placeholder:font-sans placeholder:text-[#999999]"
              />
              <img src="/images/arrow.svg" alt="arrow" />
            </div>
          </div>
        </div>

        <div className="copyright-box">
          {/* The final row with copyright and legal links. */}
          <p>Copyright © 2026 Ahmed Deeb · Deep Learn — All Rights Reserved</p>
          <div className="flex items-center gap-7">
            <p>Privacy Policy</p>
            <p>Terms of Sеrvice</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;