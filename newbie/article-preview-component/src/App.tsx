import { useState } from "react";

function App() {
  const [clicked, setClicked] = useState<boolean>(false);
  return (
    <div className="min-h-svh lg:min-h-screen flex items-center justify-center bg-light-grayish-blue p-5">
      <div className="bg-white shadow-xl rounded-xl flex flex-col lg:flex-row lg:max-w-5/10 lg:max-h-[528px]">
        <img
          src="/images/drawers.jpg"
          alt="drawers"
          className="lg:w-4/10 object-cover rounded-tr-xl lg:rounded-tr-none lg:rounded-bl-xl rounded-tl-xl"
        />

        <div className="flex flex-col gap-5 lg:flex-1 lg:w-full">
          <div className="p-8 pb-0">
            <h1 className="text-[1.4em] text-very-dark-grayish-blue font-bold mb-5">
              Shift the overall look and feel by adding these wonderful touches
              to furniture in your home
            </h1>

            <p className="text-desaturated-dark-blue">
              Ever been in a room and felt like something was missing? Perhaps
              it felt slightly bare and uninviting. I’ve got some simple tips to
              help you make any room feel complete.
            </p>
          </div>

          <div className="flex justify-between items-center p-8 py-5 relative">
            <div className="flex justify-between items-center gap-4">
              <img
                src="/images/avatar-michelle.jpg"
                alt="michelle"
                className="rounded-full w-12 h-12"
              />

              <div>
                <p className="text-very-dark-grayish-blue font-bold">
                  Michelle Appleton
                </p>

                <p className="text-desaturated-dark-blue">28 Jun 2020</p>
              </div>
            </div>

            <div className="lg:relative">
              <div
                onClick={() => setClicked((prev) => !prev)}
                className={`cursor-pointer transition-all ${clicked ? "bg-desaturated-dark-blue" : "bg-light-grayish-blue"} p-2 rounded-full relative z-10`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15">
                  <path
                    className={`${clicked ? "fill-light-grayish-blue" : "fill-desaturated-dark-blue"}`}
                    fill="#6E8098"
                    d="M15 6.495L8.766.014V3.88H7.441C3.33 3.88 0 7.039 0 10.936v2.049l.589-.612C2.59 10.294 5.422 9.11 8.39 9.11h.375v3.867L15 6.495z"
                  />
                </svg>
              </div>

              {clicked && (
                <div
                  className="flex items-center gap-4 absolute z-2 bottom-0 left-0 h-full w-full
                bg-very-dark-grayish-blue p-8 lg:-left-30 lg:w-60 lg:bottom-full lg:mb-5 lg:rounded-lg transition-all
                rounded-bl-xl rounded-br-xl"
                >
                  <div className="flex items-center gap-4 relative">
                    <p className="tracking-[6px] text-grayish-blue">SHARE</p>
                    <img
                      src="/images/icon-facebook.svg"
                      alt="facebook"
                      className="cursor-pointer"
                    />
                    <img
                      src="/images/icon-twitter.svg"
                      alt="twitter"
                      className="cursor-pointer"
                    />
                    <img
                      src="/images/icon-pinterest.svg"
                      alt="pinterest"
                      className="cursor-pointer"
                    />

                    <div
                      className="w-5 h-5 absolute -bottom-10 left-22.5
                      border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent 
                      border-t-[15px] border-t-very-dark-grayish-blue"
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
