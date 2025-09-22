const Footer = () => {
  return (
    <footer className="bg-trust-dark text-trust-foreground py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-prosperity rounded-full flex items-center justify-center">
              <span className="text-prosperity-foreground font-bold text-xs">MBG</span>
            </div>
            <span className="font-semibold text-lg">Sushirmala Mahila Bachat Gat</span>
          </div>
          <p className="text-trust-foreground/80 mb-2">
            Empowering women through community savings and financial literacy
          </p>
          <p className="text-trust-foreground/60 text-sm">
            © 2024 Sushirmala Mahila Bachat Gat Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;