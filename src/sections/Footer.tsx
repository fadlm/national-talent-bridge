const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-rwanda-blue font-bold text-xl">Talent</span>
            <span className="text-white font-bold text-xl">Bridge</span>
          </div>
          <p className="text-slate-400 text-sm text-center">
            © {currentYear} National Talent Bridge Initiative. Proposal to the Government of Rwanda.
          </p>
          <div className="text-slate-400 text-sm">
            <a href="mailto:fmm1909@outlook.com" className="hover:text-white transition-colors">
              fmm1909@outlook.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
