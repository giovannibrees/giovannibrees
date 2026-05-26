
import ContactFormDialog from "./ContactFormDialog";

const Download = () => {
  return (
    <section className="py-24 sm:py-32 bg-background border-t border-hairline">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 text-center">
        <h2 className="font-sans text-[44px] sm:text-[64px] lg:text-[88px] font-extrabold text-ink leading-none tracking-[-0.045em] text-balance max-w-[1000px] mx-auto mb-7">
          Want a business that runs without you?
        </h2>
        <p className="text-[18px] sm:text-[19px] leading-[1.6] text-ink-soft max-w-[620px] mx-auto mb-11">
          Product strategy, AI systems, or just a conversation about what's possible - let's talk.
        </p>
        <ContactFormDialog
          trigger={
            <button className="group inline-flex items-center gap-2 hover:gap-3 transition-all bg-highlight hover:bg-[#ffc54d] text-background px-7 py-[14px] rounded-full text-[15.5px] font-semibold tracking-[-0.005em]">
              <span>Start the conversation</span>
              <span aria-hidden>→</span>
            </button>
          }
        />
      </div>
    </section>
  );
};

export default Download;
