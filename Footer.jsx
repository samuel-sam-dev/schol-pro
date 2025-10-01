function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-4  mt-12 right-0 left-0 bottom-0  fixed w-full">
      <div className=" px-8 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} For our class of level 5 sod A. All rights reserved.
        </p>
        <div className="mt-2 space-x-6">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Teams of level5 sodA students</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
