// import { AnimationGeneratorType, motion, useAnimation } from 'framer-motion';
// import { NavBarActions, StyledButton } from '../builder/nav-bar/atoms';

// import { BsGithub } from 'react-icons/bs';
// import { Button } from '@mui/material';
// import FeatureSection from './components/Feature';
// import Image from 'next/image';
// import Link from 'next/link';
// import Person from './components/Person';

// const HomeLayout = () => {
//   const controls = useAnimation();
//   const animationEffectsHoverEnter = { scale: 1.05 };
//   const animationEffectsHoverLeave = { scale: 1 };
//   const animationEffectsFirstLoad = {
//     scale: [0.9, 1],
//     opacity: [0, 1],
//   };
//   const transitionEffects = {
//     type: 'spring' as AnimationGeneratorType,
//     stiffness: 400,
//     damping: 17,
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 1] }} className="scroll-smooth">
//       <nav className="sticky top-0 z-20 h-14 w-full bg-resume-800 flex py-2.5 px-4 xl:px-60 items-center shadow-level-8dp">
//         <Link href="/">
//           <Image src={'/icons/resume-icon.png'} alt="logo" height="36" width="36" />
//         </Link>
//         <div className="flex-auto flex justify-between items-center ml-5">
//           <NavBarActions>
//             <Link href="/builder" passHref={true}>
//               <StyledButton variant="text">Editor</StyledButton>
//             </Link>
//           </NavBarActions>
//           <NavBarActions>
//             <Link href="#contribute" passHref={true} className="max-md:hidden">
//               <StyledButton variant="text">Contribute</StyledButton>
//             </Link>
//             <Link href="#about-us" passHref={true}>
//               <StyledButton variant="text">About us</StyledButton>
//             </Link>
//             <a
//               href={'https://github.com/sadanandpai/resume-builder'}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <BsGithub className="h-6 w-6" fill="white" />
//             </a>
//           </NavBarActions>
//         </div>
//       </nav>
//       <div
//         style={{
//           background: 'linear-gradient(180deg, #E7EEFA 50%, #FFFFFF 100%)',
//           fontFamily: "'Roboto Slab', serif",
//         }}
//       >
//         <div className="mx-6 md:mx-40 xl:mx-60 mb-6">
//           <motion.div
//             className="grid grid-cols-12 pt-12 md:pt-24"
//             initial={{ opacity: 0 }}
//             animate={animationEffectsFirstLoad}
//             transition={transitionEffects}
//           >
//             <div className="col-span-12 sm:col-span-4">
//               <motion.img
//                 id="resume-3d"
//                 src="/resume.webp"
//                 alt="resume-3d"
//                 className="w-6/12 sm:w-9/12"
//                 onMouseEnter={() => {
//                   controls.start(animationEffectsHoverEnter, transitionEffects);
//                 }}
//                 onMouseLeave={() => {
//                   controls.start(animationEffectsHoverLeave, transitionEffects);
//                 }}
//                 animate={controls}
//               />
//             </div>
//             <div className="col-span-12 sm:col-span-8">
//               <h3 className="text-xl md:text-2xl mb-2 text-resume-400">SIMPLEST WAY TO BUILD A</h3>
//               <h1 className="text-5xl mb-12 text-resume-800">Professional Resume</h1>

//               <div className="flex mb-10">
//                 <div className="bg-resume-800 w-1 rounded-lg"></div>
//                 <p className="text-lg ml-3 text-resume-800">
//                   &ldquo;The secret to getting ahead is getting started&rdquo;
//                   <br />
//                   —Mark Twain
//                 </p>
//               </div>
//               <Link href="/builder" passHref={true}>
//                 <Button variant="contained" className="bg-resume-800 mb-2">
//                   BUILD YOUR RESUME
//                 </Button>
//               </Link>
//               <p
//                 className="xl:invisible text-resume-800"
//                 style={{ fontFamily: "'Roboto Slab', serif" }}
//               >
//                 Desktop screen recommended
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       <motion.div
//         className="mx-6 md:mx-40 xl:mx-60 my-32"
//         style={{ fontFamily: "'Roboto Slab', serif" }}
//         initial={{ opacity: 0 }}
//         animate={animationEffectsFirstLoad}
//         transition={transitionEffects}
//       >
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <FeatureSection />
//         </div>
//       </motion.div>

//       <div className="bg-resume-50 my-32">
//         <div
//           id="contribute"
//           className="mx-6 md:mx-40 xl:mx-60 py-12"
//           style={{ fontFamily: "'Roboto Slab', serif" }}
//         >
//           <div className="grid grid-cols-12 items-center text-center">
//             <div className="col-span-12 lg:col-span-4 mb-4 lg:mb-0 flex flex-col items-center gap-2">
//               <Image src={'/icons/palette.svg'} alt="logo" height="48" width="48" />
//               <p className="text-resume-800 text-xl mt-2">
//                 Do you want to make your own <strong>template?</strong>
//               </p>
//             </div>
//             <div className="col-span-12 lg:col-span-1 mb-4 lg:mb-0 text-resume-800 text-4xl">
//               <p>+</p>
//             </div>
//             <div className="col-span-12 lg:col-span-2 flex flex-col items-center gap-2">
//               <Image src={'/icons/terminal.svg'} alt="logo" height="48" width="48" />
//               <p className="text-resume-800 text-xl mt-2">
//                 Do you write <strong>React</strong> code?
//               </p>
//             </div>
//             <div className="invisible lg:visible lg:col-span-2 text-resume-800 text-4xl mx-6">
//               <p>=</p>
//             </div>
//             <div className="col-span-12 lg:col-span-3 mx-auto flex flex-col items-center gap-2">
//               <div className="mb-6">
//                 <Image src={'/icons/wave.svg'} alt="logo" height="48" width="48" />
//               </div>
//               <div>
//                 <a
//                   href="https://github.com/sadanandpai/resume-builder"
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   <Button variant="contained" className="bg-resume-800 mt-2 lg:mt-5 mb-3">
//                     CONTRIBUTE
//                   </Button>
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div
//         id="about-us"
//         className="mx-6 md:mx-40 xl:mx-60 my-32"
//         style={{ fontFamily: "'Roboto Slab', serif" }}
//       >
//         <h2 className="text-resume-800 text-3xl mb-2 text-center lg:text-left">About us</h2>
//         <p className="text-resume-400 mb-8 text-center lg:text-left">
//           A bunch of developers and designers — who love to build open source projects and learn
//           along!
//         </p>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           <Person />
//         </div>
//         <p className="text-resume-400 my-8 text-center lg:text-left">
//           Read our design story on&nbsp;
//           <a
//             href="https://medium.com/@yakshag/e-resume-build-a-professional-resume-design-case-study-3dc02a6359ea"
//             target="_blank"
//             rel="noreferrer"
//             className="underline"
//           >
//             Medium
//           </a>
//           ↗
//         </p>
//       </div>
//     </motion.div>
//   );
// };

// export default HomeLayout;

import { AnimationGeneratorType, motion, useAnimation } from 'framer-motion';
import { NavBarActions, StyledButton } from '../builder/nav-bar/atoms';
import { BsGithub, BsStar, BsArrowRight } from 'react-icons/bs';
import { MdCheckCircle, MdSecurity, MdPalette, MdCode } from 'react-icons/md';
import { FaUsers, FaRocket, FaHeart } from 'react-icons/fa';
import { Button } from '@mui/material';
import FeatureSection from './components/Feature';
import Image from 'next/image';
import Link from 'next/link';
import Person from './components/Person';
import { useState, useEffect } from 'react';

const HomeLayout = () => {
  const controls = useAnimation();
  const [stats, setStats] = useState({ users: 0, resumes: 0, templates: 0 });

  // Animation configurations
  const animationEffectsHoverEnter = { scale: 1.05, y: -5 };
  const animationEffectsHoverLeave = { scale: 1, y: 0 };
  const animationEffectsFirstLoad = {
    scale: [0.95, 1],
    opacity: [0, 1],
    y: [20, 0],
  };

  const transitionEffects = {
    type: 'spring' as AnimationGeneratorType,
    stiffness: 400,
    damping: 20,
  };

  // Simulate loading stats
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        users: 12500,
        resumes: 38500,
        templates: 24,
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <MdPalette className="text-3xl" />,
      title: 'Beautiful Templates',
      description: 'Choose from professionally designed templates that impress recruiters',
    },
    {
      icon: <MdCode className="text-3xl" />,
      title: 'Real-time Editor',
      description: 'See changes instantly with our live preview editor',
    },
    {
      icon: <MdSecurity className="text-3xl" />,
      title: 'Privacy First',
      description: 'Your data stays on your device. No registration required',
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: 'ATS Friendly',
      description: 'Optimized for Applicant Tracking Systems used by companies',
    },
  ];

  const steps = [
    { number: '01', title: 'Choose Template', description: 'Select from our professional designs' },
    { number: '02', title: 'Fill Details', description: 'Add your experience, education & skills' },
    { number: '03', title: 'Customize', description: 'Adjust colors, fonts, and layouts' },
    { number: '04', title: 'Download', description: 'Export as PDF or share online' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="scroll-smooth bg-white"
    >
      {/* Enhanced Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 py-4 px-4 xl:px-60 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative h-10 w-10">
              <Image
                src={'/icons/resume-icon.png'}
                alt="ResumeBuilder Pro"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ResumeBuilder
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/builder"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Editor
            </Link>
            <Link
              href="#features"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Features
            </Link>
            <Link
              href="#templates"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Templates
            </Link>
            <Link
              href="#contribute"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Contribute
            </Link>
            <Link
              href="#about-us"
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              About
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={'https://github.com/sadanandpai/resume-builder'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <BsGithub className="h-5 w-5 text-gray-700" />
            </a>
            <Link href="/builder">
              <Button
                variant="contained"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
                endIcon={<BsArrowRight />}
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold mb-6">
                <BsStar className="mr-2" /> Trusted by 12,500+ professionals
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Build a Resume That
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {' '}
                  Gets Interviews
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Create, customize, and download professional resumes in minutes. No design skills
                needed. Free forever.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/builder" className="flex-1 sm:flex-none">
                  <Button
                    variant="contained"
                    size="large"
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg font-semibold"
                    endIcon={<BsArrowRight />}
                  >
                    Create My Resume
                  </Button>
                </Link>
                <a href="#templates" className="flex-1 sm:flex-none">
                  <Button
                    variant="outlined"
                    size="large"
                    className="w-full sm:w-auto border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 py-3 px-8 rounded-xl transition-all duration-300 text-lg font-semibold"
                  >
                    View Templates
                  </Button>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-md">
                {[
                  { value: stats.users.toLocaleString(), label: 'Active Users' },
                  { value: stats.resumes.toLocaleString(), label: 'Resumes Created' },
                  { value: stats.templates, label: 'Templates' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}+</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative max-w-lg mx-auto">
                <div className="absolute -top-6 -right-6 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200"
                >
                  <div className="p-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">John Doe</h3>
                        <p className="text-blue-600 font-medium">Senior Product Designer</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">
                          Template: <span className="font-semibold">Modern</span>
                        </div>
                        <div className="flex items-center text-yellow-500">
                          <BsStar />
                          <BsStar />
                          <BsStar />
                          <BsStar />
                          <BsStar />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {['Experience', 'Education', 'Skills', 'Projects'].map((section, i) => (
                        <div key={i} className="flex items-center">
                          <MdCheckCircle className="text-green-500 mr-3" />
                          <span className="text-gray-700">{section}</span>
                          <div className="ml-auto h-2 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full w-24"></div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Last updated: Just now</span>
                        <Button
                          variant="contained"
                          size="small"
                          className="bg-gradient-to-r from-blue-500 to-purple-500"
                        >
                          Download PDF
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {' '}
                Dream Job
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide all the tools you need to create a resume that stands out
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Create Your Perfect Resume in
              <span className="text-blue-600"> 4 Easy Steps</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow our simple process and get interview-ready in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 -z-10"></div>

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div className="relative">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    {step.number}
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                    <FaRocket className="text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/builder">
              <Button
                variant="contained"
                size="large"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg font-semibold"
                endIcon={<BsArrowRight />}
              >
                Start Building Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section id="templates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Professional Templates for Every
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {' '}
                Industry
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our collection of ATS-friendly, modern resume templates
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {['Modern', 'Classic', 'Creative', 'Minimal', 'Executive', 'Technical'].map(
              (template, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className="group cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden border border-gray-200 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                    <div className="h-48 bg-gradient-to-r from-blue-100 to-purple-100 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-gray-800 mb-2">{template}</div>
                          <div className="text-sm text-gray-600">Resume Template</div>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                        Popular
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">{template} Style</h3>
                        <div className="flex items-center text-yellow-500">
                          <BsStar />
                          <BsStar />
                          <BsStar />
                          <BsStar />
                          <BsStar />
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">
                        Perfect for{' '}
                        {template === 'Technical'
                          ? 'developers'
                          : template === 'Executive'
                            ? 'managers'
                            : 'all professionals'}
                      </p>
                      <Button
                        variant="outlined"
                        fullWidth
                        className="border-blue-500 text-blue-600 hover:bg-blue-50 group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-500 group-hover:text-white transition-all duration-300"
                      >
                        Preview Template
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contribute Section */}
      <section id="contribute" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Love Our Project?
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {' '}
                Contribute!
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our open-source community and help make resume building better for everyone
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <FaHeart className="text-red-500 text-3xl mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Why Contribute?</h3>
                </div>

                <div className="space-y-4">
                  {[
                    'Improve your React & TypeScript skills',
                    'Build your open-source portfolio',
                    'Help thousands of job seekers',
                    'Work with experienced developers',
                    'Get featured in our contributors page',
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <MdCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <a
                    href="https://github.com/sadanandpai/resume-builder"
                    target="_blank"
                    rel="noreferrer"
                    className="block"
                  >
                    <Button
                      variant="contained"
                      fullWidth
                      size="large"
                      className="bg-gradient-to-r from-gray-900 to-gray-700 hover:from-black hover:to-gray-800 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold"
                      startIcon={<BsGithub />}
                    >
                      Star on GitHub
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: '🎨', title: 'Design Templates', desc: 'Create beautiful resume designs' },
                { icon: '💻', title: 'Write Code', desc: 'Improve features and fix bugs' },
                { icon: '📝', title: 'Write Docs', desc: 'Help improve documentation' },
                { icon: '🐛', title: 'Report Bugs', desc: 'Help us squash those bugs' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Meet Our
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {' '}
                  Amazing Team
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Passionate developers and designers building open-source tools to help job seekers
                worldwide
              </p>
            </div>

            <Person />

            <div className="mt-16 text-center">
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                We believe everyone deserves a beautiful, professional resume without the hassle.
                That's why we built this tool - free, open-source, and packed with features.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="https://medium.com/@yakshag/e-resume-build-a-professional-resume-design-case-study-3dc02a6359ea"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button
                    variant="outlined"
                    className="border-blue-500 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl"
                  >
                    Read Our Design Story
                  </Button>
                </a>
                <Link href="/builder">
                  <Button
                    variant="contained"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Start Building Free
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Image src={'/icons/resume-icon.png'} alt="ResumeBuilder" width={40} height={40} />
                <span className="text-xl font-bold">ResumeBuilder</span>
              </div>
              <p className="text-gray-400">
                Build professional resumes for free. Open-source and privacy-focused.
              </p>
            </div>

            {[
              {
                title: 'Product',
                links: ['Editor', 'Templates', 'Features', 'Pricing'],
              },
              {
                title: 'Company',
                links: ['About Us', 'Blog', 'Careers', 'Contact'],
              },
              {
                title: 'Legal',
                links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'License'],
              },
            ].map((column, index) => (
              <div key={index}>
                <h4 className="text-lg font-semibold mb-6">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© {new Date().getFullYear()} ResumeBuilder. All rights reserved.</p>
            <p className="mt-2">Made with ❤️ by open-source contributors worldwide</p>
          </div>
        </div>
      </footer>
    </motion.div>
  );
};

export default HomeLayout;
