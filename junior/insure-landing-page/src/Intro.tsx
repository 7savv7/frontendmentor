const Header = () => {
  return (
    <div className="bg-blue-950">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/images/image-intro-desktop.jpg"
        />
        <img src="/images/image-intro-mobile.jpg" alt="intro" className="w-full" />
      </picture>

      <div className="text-white p-10 text-center">
        <h1>Humanizing your insurance.</h1>

        <p>
          Get your life insurance coverage easier and faster. We blend our
          expertise and technology to help you find the plan that’s right for
          you. Ensure you and your loved ones are protected.
        </p>

        <button>View plans</button>
      </div>
    </div>
  );
};

export default Header;
