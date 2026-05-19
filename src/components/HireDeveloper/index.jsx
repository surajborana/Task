import androidIcon from '../../assets/android-icon-1.jpg';
import iosIcon from '../../assets/ios-icon-1.jpg';
import fdIcon from '../../assets/f-d-icon.jpg';
import npIcon from '../../assets/n-p-icon.png';
import scIcon from '../../assets/s-c-icon.png';
import evaluateIcon from '../../assets/evaluate.png';
import deliverIcon from '../../assets/deliver.png';
import alignIcon from '../../assets/align.png';
import arrowIcon from '../../assets/arrow-1.png';

const HireDeveloper = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 py-4 mb-4">
        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 mb-14">
          {/* Start Left Side */}
          <div className="py-7.5">
            <h1 className="text-text text-center lg:text-left text-6xl font-bold leading-19.5 mb-2.5">
              Hire <span className="text-primary">React Native Developer</span>
            </h1>
            <h2 className="text-text text-text text-center lg:text-left  text-3xl font-semibold leading-11.5 mb-2.5">
              One codebase. One team. Two platforms — delivered faster.
            </h2>
            <div className="flex flex-wrap lg:flex-nowrap justify-center text-center lg:text-left items-center mb-8">
              <img src={androidIcon} alt="" />
              <span className="h-7 w-px bg-[var(--border-grey)] mx-3.5"></span>
              <img src={iosIcon} alt="" />

              <p className="mx-5 text-text font-medium text-xl leading-9">
                Ship to{' '}
                <span className="text-primary">
                  iOS and Android simultaneously
                </span>{' '}
                — without doubling your team or your timeline.
              </p>
            </div>
            <ul className="hidden lg:flex lg:grid lg:grid-cols-2 lg:gap-4 mb-8 overflow-x-scroll scrollbar-none">
              <li className="shrink-0 relative pl-12 pr-4 pb-5 text-text font-semibold text-xl leading-8 before:content-[''] before:absolute before:left-0 before:top-0 sm:before:top-3 md:before:top-0 lg:before:top-3  before:w-9 before:h-9 before:bg-[url('../src/assets/verify.jpg')] before:bg-contain before:bg-no-repeat text-text font-semibold text-xl leading-8 lg:after:absolute lg:after:bottom-0 lg:after:left-0 lg:after:right-5 lg:after:h-[1px] lg:after:bg-[var(--border-grey)] lg:odd:border-r-1 lg:border-[var(--border-grey)]">
                NDA Protected from Day One
              </li>
              <li className="shrink-0 relative pl-12 pr-4 pb-5 text-text font-semibold text-xl leading-8 before:content-[''] before:absolute before:left-0 before:top-0 sm:before:top-3 md:before:top-0 lg:before:top-3  before:w-9 before:h-9 before:bg-[url('../src/assets/verify.jpg')] before:bg-contain before:bg-no-repeat text-text font-semibold text-xl leading-8 odd:border-r-1 border-[var(--border-grey)] lg:after:absolute lg:after:bottom-0 lg:after:left-0 lg:after:right-5 lg:after:h-[1px] lg:after:bg-[var(--border-grey)] ">
                Onboarding in 48-72 Hours
              </li>
              <li className="shrink-0 relative pl-12 pr-4 pb-5 text-text font-semibold text-xl leading-8 before:content-[''] before:absolute before:left-0 before:top-0 sm:before:top-3 md:before:top-0 lg:before:top-3   before:w-9 before:h-9 before:bg-[url('../src/assets/verify.jpg')] before:bg-contain before:bg-no-repeat text-text font-semibold text-xl leading-8 lg:odd:border-r-1 lg:border-[var(--border-grey)]">
                Onboarding in 48-72 Hours
              </li>
              <li className="shrink-0 relative pl-12 pr-4 pb-5 text-text font-semibold text-xl leading-8 before:content-[''] before:absolute before:left-0 pr-6 before:top-0 sm:before:top-3 md:before:top-0 lg:before:top-3  before:w-9 before:h-9 before:bg-[url('../src/assets/verify.jpg')] before:bg-contain before:bg-no-repeat text-text font-semibold text-xl leading-8 odd:border-r-1 border-[var(--border-grey)]">
                Full IP Ownership Always
              </li>
            </ul>
            <div className="block lg:flex">
              <a
                href=""
                className="block lg:inline-block p-4 mb-3 lg:mb-0 text-white bg-[var(--color-primary)] text-base text-center font-bold min-w-100% lg:min-w-71 rounded-full border-1 border-[var(--color-primary)]"
                title="Hire Now"
              >
                Hire Now
              </a>
              <a
                href="tel:+918769723578"
                className="block lg:inline-block ms-0 lg:ms-5 p-4 text-secondary bg-[var(--color-white)] text-base text-center font-bold min-w-100% lg:min-w-71 rounded-full border-1 border-[var(--color-secondary)]"
                title="Schedule a Consultation"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>
          {/* End Left Side */}
          {/* Start Right Side */}
          <div className="">
            <div className="bg-[var(--color-light-cream)] rounded-[45px] lg:bg-[url('../src/assets/bg-1.png'),url('../src/assets/bg-mobile.png')] bg-no-repeat  bg-[position:top_53px_right_53px,bottom_0px_right_0px]  ps-8 pe-8 lg:pe-54 py-13">
              <h2 className="text-text text-4xl text-center lg:text-left font-bold leading-13.5 mb-11 ">
                React Native{' '}
                <span className="text-secondary">
                  Built Once, Runs everywhere.
                </span>
              </h2>
              <div className="flex flex-col lg:flex-row justify-center text-center lg:grid lg:grid-cols-1 lg:text-left gap-4">
                <div className="flex lg:block mb-4 items-center">
                  <div className="flex justify-center lg:justify-start">
                    <img src={fdIcon} alt="" className="rounded-2xl mb-2" />
                  </div>
                  <p className="ms-4 lg:ms-0 text-text font-semibold text-xl leading-9">
                    Faster Delivery
                  </p>
                </div>
                <div className="flex lg:block  mb-4 items-center">
                  <div className="flex justify-center lg:justify-start">
                    <img src={npIcon} alt="" className="rounded-2xl mb-2" />
                  </div>
                  <p className="ms-4 lg:ms-0  text-text font-semibold text-xl leading-9">
                    Native Performance
                  </p>
                </div>
                <div className="flex lg:block  mb-4 items-center">
                  <div className="flex justify-center lg:justify-start">
                    <img src={scIcon} alt="" className="rounded-2xl mb-2" />
                  </div>
                  <p className="ms-4 lg:ms-0 text-text font-semibold text-xl leading-9">
                    Shared Codebase
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* End Right Side */}
        </div>
        {/* Start Starting hours */}
        <div className="bg-[#F9FAFC] border-1 border-[var(--border-grey)] rounded-[25px] flex flex-col md:flex-row md:items-center py-7 px-7 mx-7 flex flex-col flex-col-reverse lg:flex-row lg:flex-row">
          <div className="flex-1 relative md:pr-10 ">
            <span className="absolute left-0 top-1 h-[88%] w-[4px] rounded-full bg-primary"></span>

            <p className="pl-5 text-xl leading-[1.7] text-text font-normal">
              Many teams end up maintaining two separate codebases for the same
              product. React Native eliminates that duplication. When you hire
              React Native engineers through NebulaTech, you get cross-platform
              mobile developers who build applications with native-grade
              performance — and you can start within 48 hours.
            </p>
          </div>

          <div className="mt-6 md:mt-0 md:pl-10 md:border-l md:border-zinc-300 text-center min-w-[180px]">
            <p className="text-primary  text-xl font-medium">Start within</p>

            <h4 className="text-7xl leading-none font-extrabold text-primary">
              48
            </h4>

            <p className="text-primary text-xl font-medium">hours</p>
          </div>
        </div>
        {/* End Starting hours */}
      </div>
      {/* --------- */}
      <div className="bg-[var(--color-secondary)] w-100% pb-4">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-1 gap-5 mb-14">
            <h3 className="text-white text-4xl text-center font-bold pt-7">
              A Structured process That Gets You Building Faster
            </h3>
          </div>
          <div className="block md:grid md:grid-cols-3 lg:grid-cols-5 ">
            <div className="flex flex-row md:block items-center md:justify-items-center">
              <div>
                <img src={evaluateIcon} alt="" className='max-w-[103px]' />
              </div>
              <div>
                <h4 className="text-white text-2xl font-semibold mb-0 md:mb-2 text-left md:text-center">
                  We Evaluate
                </h4>
                <p className="text-white text-base font-light text-left md:text-center">
                  We analyze your product requirements and success criteria.
                </p>
              </div>
            </div>
            <div className="hidden lg:flex self-center">
              <img src={arrowIcon} alt="" />
            </div>
            <div className="flex flex-row md:block items-center md:justify-items-center">
              <div>
                <img src={alignIcon} alt="" className='max-w-[103px]' />
              </div>
              <div>
                <h4 className="text-white text-2xl font-semibold mb-0 md:mb-2 text-left md:text-center">
                  We Align
                </h4>
                <p className="text-white text-base font-light text-left md:text-center">
                  We align the right engineer and engagement model to your
                  goals.
                </p>
              </div>
            </div>
            <div className="hidden lg:flex self-center">
              <img src={arrowIcon} alt="" />
            </div>
             <div className="flex flex-row md:block items-center md:justify-items-center">
              <div >
                <img src={deliverIcon} alt="" className='max-w-[103px]'/>
              </div>
              <div>
                <h4 className="text-white text-2xl font-semibold mb-0 md:mb-2 text-left md:text-center">
                  You Deliver
                </h4>
                <p className="text-white text-base font-light text-left md:text-center">
                  Clear Engagement structure. Defined Timelines. Just a process
                  that gets you building faster.
                </p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default HireDeveloper;
