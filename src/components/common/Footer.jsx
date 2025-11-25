const Footer = () => {
  return (
    <footer className="bg-gray-900 bg-opacity-60 backdrop-blur-md text-gray-300 py-4 border-t border-gray-700">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
        
        <p className="text-sm">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

        <p className="text-sm mt-2 sm:mt-0">
          Developed by <span className="text-white font-semibold">Priyanshu Singh</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
