function App() {
  return (
    <div className="min-h-svh lg:min-h-screen flex items-center justify-center bg-light-grayish-blue p-5">
      <div className="bg-white shadow-xl rounded-xl overflow-hidden">
        <img src="/images/drawers.jpg" alt="drawers" />

        <div className="p-8 flex flex-col gap-5">
          <h1 className="text-[1.4em] text-very-dark-grayish-blue font-bold">
            Shift the overall look and feel by adding these wonderful touches to
            furniture in your home
          </h1>

          <p className="text-desaturated-dark-blue">
            Ever been in a room and felt like something was missing? Perhaps it
            felt slightly bare and uninviting. I’ve got some simple tips to help
            you make any room feel complete.
          </p>

          <div className="flex justify-between items-center">
            <div className="flex justify-between items-center gap-5">
              <img src="/images/avatar-michelle.jpg" alt="michelle" className="rounded-full w-12 h-12" />

              <div>
                <p className="text-very-dark-grayish-blue font-bold">Michelle Appleton</p>

                <p className="text-desaturated-dark-blue">28 Jun 2020</p>
              </div>
            </div>

            <div className="bg-light-grayish-blue p-2 rounded-full">
              <img src="/images/icon-share.svg" alt="share" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
